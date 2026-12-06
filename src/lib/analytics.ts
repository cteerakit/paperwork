/**
 * Sends usage counts to Paperwork's own Worker (see src/lib/events.ts for what an event holds).
 * Sending is fire-and-forget: a blocked or failed request is ignored and never affects the tool.
 * The iOS and Android apps send nothing.
 */
import i18n from "i18next"
import { EVENT_ENDPOINT, type EventName, type EventPayload } from "./events"
import { isInstalledApp, noteTaskCompleted } from "./installPrompt"

let currentTool: string | undefined

/** The tool on screen, so events from shared code (downloads, the dropzone) say where they happened. */
export function setCurrentTool(tool: string | undefined) {
  currentTool = tool
}

export function track(event: EventName, extra: Pick<EventPayload, "tool" | "source" | "count"> = {}) {
  if (__NATIVE_APP__ || typeof window === "undefined") return
  const payload: EventPayload = {
    event,
    tool: currentTool,
    language: i18n.resolvedLanguage ?? i18n.language ?? "en",
    platform: isInstalledApp() ? "installed" : "browser",
    ...extra,
  }
  try {
    const body = JSON.stringify(payload)
    // sendBeacon survives the page closing right after a download; fetch is the fallback.
    if (navigator.sendBeacon?.(EVENT_ENDPOINT, new Blob([body], { type: "application/json" }))) return
    void fetch(EVENT_ENDPOINT, {
      method: "POST",
      body,
      keepalive: true,
      headers: { "Content-Type": "application/json" },
    }).catch(() => {})
  } catch {
    // Counting is best-effort.
  }
}

/** A tool produced its result. Also counts towards offering to install the app. */
export function trackTaskCompleted() {
  track("task_completed")
  noteTaskCompleted()
}

/** Counts installs from the browser's own menu as well as from our install offer. */
export function listenForInstalls() {
  if (__NATIVE_APP__ || typeof window === "undefined") return
  window.addEventListener("appinstalled", () => track("app_installed", { tool: undefined }))
}
