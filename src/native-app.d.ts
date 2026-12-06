/**
 * True in the iOS and Android app build: this web app built with `--mode native` (see
 * vite.config.ts) and run by Capacitor. A build-time constant written into the code in place, so
 * native-only code behind it, including dynamic imports of src/lib/platform, is left out of the
 * website's bundle.
 */
declare const __NATIVE_APP__: boolean
