/**
 * Recommending the Microsoft Store app on Windows 10 and 11 and offering browser installation
 * where supported on other platforms.
 *
 * Chromium browsers (Chrome, Edge, Samsung Internet) fire `beforeinstallprompt` only when the app can
 * be installed and isn't already, so that event is both the signal to offer installing and the way to
 * do it. Safari has no such event and can't tell a page whether the app is on the Home Screen or in
 * the Dock, so there we explain the steps until the visitor dismisses them.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

declare global {
  interface Navigator {
    /** iOS Safari: true when running from the Home Screen. */
    standalone?: boolean
  }
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent
  }
}

/** How this browser installs the app, or null when we have nothing to offer. */
export type InstallMethod = "microsoftStore" | "prompt" | "ios" | "macSafari"

const STORAGE_KEY = "paperwork:install-prompt"

let deferred: BeforeInstallPromptEvent | undefined
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function remember(value: "dismissed" | "installed") {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage is unavailable; the prompt may show again next visit.
  }
}

/** True once the visitor dismissed the offer or installed the app from this browser. */
export function isSettled() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

/** Running as the installed app rather than in a browser tab. */
export function isInstalledApp() {
  if (navigator.standalone) return true
  return ["standalone", "fullscreen", "minimal-ui", "window-controls-overlay"].some(
    (mode) => window.matchMedia(`(display-mode: ${mode})`).matches
  )
}

/** Safari on iPhone and iPad (iPadOS reports itself as a Mac with a touch screen). */
export function isIos(ua: string, maxTouchPoints: number) {
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && maxTouchPoints > 1)
}

/** Safari 17 or later on a Mac, which can add websites to the Dock. */
export function isMacSafari(ua: string, maxTouchPoints: number) {
  if (!/Macintosh/.test(ua) || maxTouchPoints > 1) return false
  if (/Chrome|Chromium|CriOS|Edg|Firefox|FxiOS|OPR/.test(ua)) return false
  const version = /Version\/(\d+)/.exec(ua)
  return /Safari/.test(ua) && version !== null && Number(version[1]) >= 17
}

function supportsMicrosoftStoreApp() {
  // Windows 11 still reports Windows NT 10.0. The UA doesn't expose the Windows build number.
  return /\bWindows NT 10\.0\b/.test(navigator.userAgent)
}

/** Starts listening as soon as the app loads, since the browser may fire the event before React renders. */
export function listenForInstallPrompt() {
  if (__NATIVE_APP__ || typeof window === "undefined") return
  window.addEventListener("beforeinstallprompt", (event) => {
    // Hold the browser's own banner so it doesn't compete with ours; ours shows it on Install.
    event.preventDefault()
    if (supportsMicrosoftStoreApp()) return
    deferred = event
    notify()
  })
  window.addEventListener("appinstalled", () => {
    deferred = undefined
    remember("installed")
    notify()
  })
  if (isInstalledApp()) remember("installed")
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/**
 * The offer waits until the visitor has finished this many tasks, so it comes once Paperwork has
 * proved useful rather than on arrival. Only whether the threshold was reached is kept, in this browser.
 */
export const TASKS_BEFORE_OFFER = 2
const TASKS_KEY = "paperwork:tasks-completed"
// Fallback when storage is unavailable, so the offer can still come later in the same visit.
let tasksThisVisit = 0

export function tasksCompleted() {
  try {
    return Math.max(tasksThisVisit, Number(localStorage.getItem(TASKS_KEY)) || 0)
  } catch {
    return tasksThisVisit
  }
}

export function noteTaskCompleted() {
  const done = tasksCompleted()
  if (done >= TASKS_BEFORE_OFFER) return
  tasksThisVisit = done + 1
  try {
    localStorage.setItem(TASKS_KEY, String(tasksThisVisit))
  } catch {
    // Kept for this visit only.
  }
  notify()
}

/** The install offer this browser supports right now, or null. */
export function getInstallMethod(): InstallMethod | null {
  if (__NATIVE_APP__ || isSettled() || isInstalledApp()) return null
  if (tasksCompleted() < TASKS_BEFORE_OFFER) return null
  if (supportsMicrosoftStoreApp()) return "microsoftStore"
  if (deferred) return "prompt"
  const { userAgent, maxTouchPoints } = navigator
  if (isIos(userAgent, maxTouchPoints)) return "ios"
  if (isMacSafari(userAgent, maxTouchPoints)) return "macSafari"
  return null
}

/** Shows the browser's install dialog. Must be called from a click. */
export async function install() {
  const event = deferred
  if (!event) return
  // The event works only once; a new one fires if installing becomes possible again.
  deferred = undefined
  await event.prompt()
  const { outcome } = await event.userChoice
  remember(outcome === "accepted" ? "installed" : "dismissed")
  notify()
}

/** Never offer again in this browser. */
export function dismiss() {
  remember("dismissed")
  notify()
}
