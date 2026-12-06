import type { CapacitorConfig } from "@capacitor/cli"

// The iOS and Android apps. `pnpm build:native` builds the web part into dist-native/ and copies it
// into both native projects. See docs/mobile.md.
const config: CapacitorConfig = {
  appId: "tools.paperwork.app",
  appName: "Paperwork",
  webDir: "dist-native",
  ios: {
    // Pages lay themselves out around the notch and home indicator with env(safe-area-inset-*).
    contentInset: "never",
    // The long-press link preview reads as a website.
    allowsLinkPreview: false,
  },
  plugins: {
    SystemBars: {
      // Edge to edge on Android too, with --safe-area-inset-* set even on older WebViews.
      insetsHandling: "css",
      initialViewportFitValueHint: "cover",
    },
    SplashScreen: {
      // Hidden by the page once it has drawn (src/lib/platform/nativeShell.ts).
      launchAutoHide: false,
          showSpinner: false,
    },
  },
}

export default config
