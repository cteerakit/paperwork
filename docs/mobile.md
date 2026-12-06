# iOS and Android apps

The apps are the same React app as the website, run by [Capacitor](https://capacitorjs.com/) inside
the system web view. `vite build --mode native` builds a plain single-page app into `dist-native/`
(no Cloudflare worker, prerendered pages or service worker), and `cap sync` copies it into
`android/` and `ios/`. Everything stays on the device, as on the website.

App ID: `tools.paperwork.app` · App Group (iOS): `group.tools.paperwork.app` · URL scheme: `paperwork://`

## Day to day

```sh
pnpm build:native   # web build into dist-native/, then cap sync to both platforms
pnpm android        # open Android Studio (or: cd android && ./gradlew assembleDebug)
pnpm ios            # open Xcode (macOS)
pnpm icons:native   # regenerate icons and splash screens from assets/logo.svg
```

Code that differs in the apps checks `__NATIVE_APP__`, a build-time constant (`src/native-app.d.ts`).
Native-only modules live in `src/lib/platform/` and are only reached through dynamic `import()`
behind that constant, so none of it ships with the website.

| Website | Apps |
| --- | --- |
| Download link (`src/lib/download.ts`) | Android: system "Save as" screen. iOS: share sheet, which includes Save to Files |
| File Handling API (`LaunchHandler`) | "Open with Paperwork" for PDFs on both platforms |
| Web Share Target (service worker) | Android share sheet; iOS Share Extension |
| Service worker, update prompt | None: updates come from the stores (`src/lib/platform/pwaRegisterStub.ts`) |
| Pricing link, sponsor link | Hidden (store payment rules) |

Files from other apps are copied into the app's cache by the native `DeviceFiles` plugin
(`android/app/src/main/java/tools/paperwork/app/DeviceFilesPlugin.java`,
`ios/App/App/DeviceFilesPlugin.swift`), read by the page with `fetch()`, and deleted. They land on
`/open`, like files opened in the installed PWA.

## Debugging

- Android: `chrome://inspect` in desktop Chrome shows the app's web view (debug builds).
- iOS: Safari → Develop → your device or simulator → Paperwork.

## First-time iOS setup (on the Mac)

1. `pnpm install`, `pnpm build:native`, then `pnpm ios`.
2. **Signing.** Select the **App** target → Signing & Capabilities → choose your team.
3. **App Group.** Still on the App target: **+ Capability** → **App Groups** → add
   `group.tools.paperwork.app`.
4. **Share Extension target.** File → New → Target → **Share Extension**. Name it
   `ShareExtension`, language Swift, and don't activate the scheme when asked. Then:
   - Delete the `ShareViewController.swift`, `MainInterface.storyboard` and `Info.plist` that Xcode
     generated in the new group, and add the files from `ios/App/ShareExtension/` instead
     (right-click the group → Add Files, target **ShareExtension** only).
   - ShareExtension target → Build Settings → **Info.plist File** = `ShareExtension/Info.plist`.
   - ShareExtension target → General → **Minimum Deployments** = iOS 16.0 (the app's minimum).
   - ShareExtension target → Signing & Capabilities: same team, then **+ Capability** →
     **App Groups** → tick `group.tools.paperwork.app`.
   - Its bundle ID must be `tools.paperwork.app.ShareExtension` (Xcode suggests this).
5. Run on a device or simulator. Check both entry points:
   - Files app → long-press a PDF → Share → **Paperwork**: the app opens on "Open with Paperwork".
   - Files app → a PDF → Share → scroll the app row → **Paperwork** (that's the extension), or
     Mail/Safari → PDF → Open in → Paperwork.

Commit the `project.pbxproj` changes Xcode makes.

## Releasing

Android (works on Windows):

1. Create an upload key (`keytool -genkey -v -keystore paperwork-upload.jks -alias upload ...`) and
   keep it outside the repo. Add a `signingConfigs.release` to `android/app/build.gradle` that reads
   it from `~/.gradle/gradle.properties`.
2. Bump `versionCode` / `versionName` in `android/app/build.gradle`.
3. `pnpm build:native && cd android && ./gradlew bundleRelease`. Upload
   `app/build/outputs/bundle/release/app-release.aab` to Play Console.
4. New personal developer accounts must run a closed test (12 testers, 14 days) before production.

iOS:

1. Bump Version / Build on the App target **and** the ShareExtension target (they must match).
2. `pnpm build:native`, then in Xcode: Product → Archive → Distribute → App Store Connect.
3. Test through TestFlight, then submit.

Store checklist:

- **Privacy:** no document data leaves the device. The feedback form (shipped.tools) sends what the
  user types, so declare that in the App Store privacy label and the Play data safety form.
- **Export compliance (iOS):** the Unlock & Protect tool encrypts PDFs. Answer App Store Connect's
  encryption questions for that (it typically qualifies for the exemption for encryption of the
  user's own data) and then set `ITSAppUsesNonExemptEncryption` in `ios/App/App/Info.plist` so the
  question isn't asked on every build.
- **Listing:** reuse each locale's `meta` strings for titles and descriptions; screenshots from the
  simulators and emulators.
- **Copy:** several tool guides and FAQs still say "in your browser" (see `src/i18n/locales`). The
  home title has an app variant (`home.titleApp`); give the rest one before submitting.
