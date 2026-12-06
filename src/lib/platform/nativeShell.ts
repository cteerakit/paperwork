/** Native app chrome: the splash screen and the color of the status and navigation bars. */
import { SystemBars, SystemBarsStyle } from "@capacitor/core"
import { SplashScreen } from "@capacitor/splash-screen"

export function startNativeShell() {
  // The theme provider puts "dark" or "light" on <html>; match the bar icons to it.
  const root = document.documentElement
  const syncBars = () =>
    void SystemBars.setStyle({
      style: root.classList.contains("dark")
        ? SystemBarsStyle.Dark
        : SystemBarsStyle.Light,
    }).catch(() => {})
  syncBars()
  new MutationObserver(syncBars).observe(root, {
    attributes: true,
    attributeFilter: ["class"],
  })

  // Wait a frame so the first screen is on display before the splash fades.
  requestAnimationFrame(
    () => void SplashScreen.hide({ fadeOutDuration: 200 }).catch(() => {})
  )
}
