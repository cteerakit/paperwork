import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            CapacitorView()
                .ignoresSafeArea()
                .onOpenURL { url in
                    // PDFs opened with Paperwork, and the Share Extension's paperwork://shared.
                    if !IncomingInbox.shared.handle(url: url) {
                        SceneDelegateProxy.shared.handle(openURL: url)
                    }
                }
                .onReceive(NotificationCenter.default.publisher(for: UIApplication.didBecomeActiveNotification)) { _ in
                    // Files the Share Extension parked without managing to open the app.
                    IncomingInbox.shared.collectShared()
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
