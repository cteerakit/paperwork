import Capacitor
import Foundation

/// The App Group shared with the Share Extension. Must match both targets' entitlements.
let appGroupID = "group.tools.paperwork.app"
/// The URL the Share Extension opens to bring the app forward after it has parked files.
let sharedFilesURL = URL(string: "paperwork://shared")!

/// PDFs that reach the app from outside: "Open in Paperwork" and the Share Extension.
///
/// Every file is copied into the app's own temporary folder, because a URL handed over by the system
/// may stop being readable. The page reads the copies with fetch() (src/lib/platform/nativeFiles.ts)
/// and then asks for them to be deleted. The inbox exists before the web view does, so files that
/// launch the app wait here until the page asks for them.
final class IncomingInbox {
    static let shared = IncomingInbox()
    static let didReceive = Notification.Name("PaperworkIncomingFiles")

    private let queue = DispatchQueue(label: "tools.paperwork.incoming")
    private var pending: [[String: String]] = []
    private let folder = FileManager.default.temporaryDirectory.appendingPathComponent("incoming", isDirectory: true)

    /// Handles a URL the app was opened with. Returns false for URLs that aren't about files.
    @discardableResult
    func handle(url: URL) -> Bool {
        if url.isFileURL {
            queue.async { self.receive([url]) }
            return true
        }
        if url.scheme == sharedFilesURL.scheme, url.host == sharedFilesURL.host {
            collectShared()
            return true
        }
        return false
    }

    /// Moves files the Share Extension parked in the App Group container into the inbox. Runs on the
    /// inbox's queue, so overlapping calls (launch, paperwork://shared, becoming active) can't take
    /// the same files twice.
    func collectShared() {
        queue.async {
            guard let container = FileManager.default
                .containerURL(forSecurityApplicationGroupIdentifier: appGroupID)?
                .appendingPathComponent("Shared", isDirectory: true),
                let batches = try? FileManager.default.contentsOfDirectory(at: container, includingPropertiesForKeys: nil),
                !batches.isEmpty
            else { return }
            // Each batch holds <order>/<original name>.pdf (ShareExtension/ShareViewController.swift).
            var files: [URL] = []
            for batch in batches {
                let found = FileManager.default.enumerator(at: batch, includingPropertiesForKeys: [.isRegularFileKey])?
                    .compactMap { $0 as? URL }
                    .filter { (try? $0.resourceValues(forKeys: [.isRegularFileKey]).isRegularFile) == true } ?? []
                files.append(contentsOf: found.sorted { $0.path < $1.path })
            }
            self.receive(files)
            for batch in batches { try? FileManager.default.removeItem(at: batch) }
        }
    }

    /// Copies PDFs into a new batch folder and tells the page. Call on `queue`.
    private func receive(_ urls: [URL]) {
        let batch = folder.appendingPathComponent(UUID().uuidString, isDirectory: true)
        var received: [[String: String]] = []
        for (index, url) in urls.enumerated() where url.pathExtension.lowercased() == "pdf" {
            let scoped = url.startAccessingSecurityScopedResource()
            defer { if scoped { url.stopAccessingSecurityScopedResource() } }
            // One folder per file keeps the original name even when two shared files share it.
            let target = batch.appendingPathComponent("\(index)", isDirectory: true).appendingPathComponent(url.lastPathComponent)
            do {
                try FileManager.default.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
                try FileManager.default.copyItem(at: url, to: target)
                received.append(["name": url.lastPathComponent, "path": target.path])
            } catch {
                CAPLog.print("DeviceFiles: couldn't read \(url): \(error)")
            }
            // Files iOS copied into Documents/Inbox for us are ours to delete.
            if url.path.contains("/Documents/Inbox/") { try? FileManager.default.removeItem(at: url) }
        }
        guard !received.isEmpty else { return }
        pending.append(contentsOf: received)
        DispatchQueue.main.async {
            NotificationCenter.default.post(name: IncomingInbox.didReceive, object: nil)
        }
    }

    func take() -> [[String: String]] {
        queue.sync {
            let files = pending
            pending.removeAll()
            return files
        }
    }

    /// Deletes copies that have been taken, keeping any still waiting.
    func clear() {
        queue.async {
            let waiting = Set(self.pending.compactMap { $0["path"] }.map { URL(fileURLWithPath: $0).deletingLastPathComponent().deletingLastPathComponent().path })
            let batches = (try? FileManager.default.contentsOfDirectory(at: self.folder, includingPropertiesForKeys: nil)) ?? []
            for batch in batches where !waiting.contains(batch.path) {
                try? FileManager.default.removeItem(at: batch)
            }
        }
    }
}

/// The page's view of IncomingInbox. Saving goes through the share sheet on iOS (@capacitor/share),
/// so saveAs() exists only on Android.
@objc(DeviceFilesPlugin)
public class DeviceFilesPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "DeviceFilesPlugin"
    public let jsName = "DeviceFiles"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "take", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clear", returnType: CAPPluginReturnPromise)
    ]

    private var observer: NSObjectProtocol?

    override public func load() {
        observer = NotificationCenter.default.addObserver(
            forName: IncomingInbox.didReceive, object: nil, queue: .main
        ) { [weak self] _ in
            self?.notifyListeners("received", data: [:], retainUntilConsumed: true)
        }
        // The Share Extension may have parked files while the app wasn't running.
        IncomingInbox.shared.collectShared()
    }

    deinit {
        if let observer { NotificationCenter.default.removeObserver(observer) }
    }

    @objc func take(_ call: CAPPluginCall) {
        call.resolve(["files": IncomingInbox.shared.take()])
    }

    @objc func clear(_ call: CAPPluginCall) {
        IncomingInbox.shared.clear()
        call.resolve()
    }
}
