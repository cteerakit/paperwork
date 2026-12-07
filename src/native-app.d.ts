/**
 * True in the app builds: this web app built with `--mode native` and run by Capacitor on iOS and
 * Android, or with `--mode desktop` and run by Tauri on Windows and Mac (see vite.config.ts). A build-time constant written into the code in place, so
 * native-only code behind it, including dynamic imports of src/lib/platform, is left out of the
 * website's bundle.
 */
declare const __NATIVE_APP__: boolean
