import UIKit
import UniformTypeIdentifiers

/// "Paperwork" in the share sheet. Copies the shared PDFs into the App Group container, then opens
/// the app with paperwork://shared, where IncomingInbox (App/DeviceFilesPlugin.swift) picks them up.
/// If the app can't be opened from here, it still collects them the next time it becomes active.
class ShareViewController: UIViewController {
    private let appGroupID = "group.tools.paperwork.app"
    private let sharedFilesURL = URL(string: "paperwork://shared")!

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor.systemBackground.withAlphaComponent(0.6)
        let spinner = UIActivityIndicatorView(style: .large)
        spinner.translatesAutoresizingMaskIntoConstraints = false
        spinner.startAnimating()
        view.addSubview(spinner)
        NSLayoutConstraint.activate([
            spinner.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            spinner.centerYAnchor.constraint(equalTo: view.centerYAnchor),
        ])
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        Task { await handOver() }
    }

    private func handOver() async {
        guard let container = FileManager.default
            .containerURL(forSecurityApplicationGroupIdentifier: appGroupID)?
            .appendingPathComponent("Shared", isDirectory: true)
        else { return finish() }
        let batch = container.appendingPathComponent(UUID().uuidString, isDirectory: true)
        let providers = (extensionContext?.inputItems as? [NSExtensionItem] ?? [])
            .flatMap { $0.attachments ?? [] }
            .filter { $0.hasItemConformingToTypeIdentifier(UTType.pdf.identifier) }

        var copied = 0
        for (index, provider) in providers.enumerated() {
            if await copy(provider, into: batch, order: index) { copied += 1 }
        }
        if copied > 0 { openApp() }
        finish()
    }

    /// Copies one shared PDF into batch/<order>/<original name>, so the app keeps the user's order
    /// without renaming files.
    private func copy(_ provider: NSItemProvider, into batch: URL, order: Int) async -> Bool {
        await withCheckedContinuation { continuation in
            _ = provider.loadFileRepresentation(forTypeIdentifier: UTType.pdf.identifier) { url, _ in
                guard let url else { return continuation.resume(returning: false) }
                let folder = batch.appendingPathComponent(String(format: "%04d", order), isDirectory: true)
                var name = provider.suggestedName ?? url.deletingPathExtension().lastPathComponent
                if !name.lowercased().hasSuffix(".pdf") { name += ".pdf" }
                do {
                    try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
                    try FileManager.default.copyItem(at: url, to: folder.appendingPathComponent(name))
                    continuation.resume(returning: true)
                } catch {
                    continuation.resume(returning: false)
                }
            }
        }
    }

    /// Share extensions have no public API to open their app. Find UIApplication in the responder
    /// chain and call open(_:options:completionHandler:) through the Objective-C runtime.
    private func openApp() {
        let selector = NSSelectorFromString("openURL:options:completionHandler:")
        var responder: UIResponder? = self
        while let current = responder {
            if current is UIApplication, current.responds(to: selector) {
                typealias OpenURL = @convention(c) (AnyObject, Selector, NSURL, NSDictionary, AnyObject?) -> Void
                let open = unsafeBitCast(current.method(for: selector), to: OpenURL.self)
                open(current, selector, sharedFilesURL as NSURL, NSDictionary(), nil)
                return
            }
            responder = current.next
        }
    }

    private func finish() {
        extensionContext?.completeRequest(returningItems: nil)
    }
}
