# Windows and Mac app

The desktop app is the same React app as the website, run by [Tauri](https://v2.tauri.app/) in the
system's web view: WebView2 (Chromium) on Windows, WKWebView (Safari's engine) on Mac. The iOS and
Android apps use Capacitor instead (see [mobile.md](mobile.md)), which has no official desktop
version.

App ID: `tools.paperwork.desktop`

## Day to day

Needs [Rust and Tauri's prerequisites](https://v2.tauri.app/start/prerequisites/). Each system builds
its own app; there is no cross-building.

```sh
pnpm desktop         # run the app with live reload
pnpm build:desktop   # installer in src-tauri/target/release/bundle/
cd src-tauri && cargo test
```

Regenerate icons with `pnpm tauri icon public/favicon.svg -o src-tauri/icons`, then delete the
`android`, `ios`, `Square*`, `StoreLogo` and `64x64` files it adds.

## How it fits together

`vite build --mode desktop` builds the page into `dist-desktop/`. It is an app build like the mobile
one (`__NATIVE_APP__` is true), except that `vite.config.ts` swaps the modules that talk to the
system: `nativeFiles.ts` → `desktopFiles.ts` and `nativeShell.ts` → `desktopShell.ts` in
`src/lib/platform/`, and `PwaUpdate.tsx` → `DesktopUpdate.tsx` in `src/components/`. Each pair must
export the same names.

- **Saving** opens the system's Save dialog.
- **"Open with Paperwork"** lands on `/open`. A second launch passes its files to the open window.
- **File access:** the page never names a path. It can read only PDFs the system opened with the app,
  and write only where the user pointed the Save dialog (`src-tauri/src/files.rs`). Keep it that way:
  the page also loads the feedback widget's script from shipped.tools, so don't add Tauri's `fs`
  plugin or wider permissions to `src-tauri/capabilities/main.json`.
- **Content-Security-Policy** is in `src-tauri/tauri.conf.json`. Keep it in step with `public/_headers`.
- **Default PDF app:** the Windows installer only adds Paperwork to "Open with"
  (`src-tauri/installer-hooks.nsh`).

## First run on a Mac

Not built or tested on a Mac yet. `pnpm install`, `pnpm build:desktop`, then check:

1. Finder → right-click a PDF → Open With → Paperwork, with the app closed and with it open.
2. Compress, Redact, Sign, PDF to images and Protect. They rely most on the web engine (WebAssembly,
   workers, OffscreenCanvas).
3. Saving, dropping files onto a tool, and links in the footer.

Then set `bundle.macOS.minimumSystemVersion` to the oldest macOS that works.

## Updates

The app checks for a new version when it starts and every 6 hours, and offers it in the same notice
the website uses. "Update now" downloads it, checks its signature, installs it and restarts.

It asks `https://paperwork.tools/desktop/latest.json`, which `public/_redirects` points at the latest
GitHub release, and falls back to GitHub directly. Installed copies keep these addresses, so:

- Keep the redirect working, and point it elsewhere if the downloads ever move.
- Don't publish other kinds of releases in this repository as "latest"; they have no `latest.json`.
  Mark them as pre-releases.

**Signing key.** Updates are signed with `~/.tauri/paperwork.key` (no password), and the app only
accepts updates that match the public key in `tauri.conf.json`. It is backed up in Infisical as
`TAURI_SIGNING_PRIVATE_KEY` (project **Paperwork**, environment `prod`, linked by `.infisical.json`).
Never commit it. If it's lost, installed copies can't be updated; if it leaks,
someone else could sign an update. This is separate from Windows and Apple code signing.

## Releasing

GitHub has the signing key as an Actions secret. To set it again:

```sh
gh secret set TAURI_SIGNING_PRIVATE_KEY < ~/.tauri/paperwork.key
```

On a machine without the file, after `infisical login`:

```sh
infisical secrets get TAURI_SIGNING_PRIVATE_KEY --env=prod --plain --silent | gh secret set TAURI_SIGNING_PRIVATE_KEY
```

For each release:

1. Raise `version` in `src-tauri/Cargo.toml`, run `cargo check` in `src-tauri` to update `Cargo.lock`,
   and commit.
2. `git tag desktop-v0.1.0 && git push origin desktop-v0.1.0` (with that version). The workflow
   `.github/workflows/desktop-release.yml` builds both apps into a draft release.
3. Try the installers from the draft, then publish it as the latest release. Installed copies start
   offering the update.

Before the first public release:

- **Website:** deploy it, so the update address exists and the privacy page covers the desktop app.
- **Code signing:** Windows shows a SmartScreen warning for unsigned installers, and macOS blocks apps
  that aren't signed and notarized (Apple Developer account). The Mac app is only ad-hoc signed for now
  (`signingIdentity` in `tauri.conf.json`).
- **Copy:** some guides and FAQs still say "in your browser", as in the mobile apps.
