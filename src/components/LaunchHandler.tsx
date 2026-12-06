import { useEffect, useRef } from "react"
import { useNavigate } from "@/lib/routing"
import { track } from "@/lib/analytics"
import { MAX_COUNT } from "@/lib/events"
import { setHandoff, type HandoffFile } from "@/lib/handoff"

/** The File Handling API: PDFs the operating system opened with the installed app. */
interface LaunchParams {
  files: { getFile(): Promise<File> }[]
}
declare global {
  interface Window {
    launchQueue?: { setConsumer(consumer: (params: LaunchParams) => void): void }
  }
}

/**
 * Listens for PDFs opened with the installed app ("Open with Paperwork") and sends them to the page
 * that asks what to do with them. It lives at the top of the app because a window that is already
 * open receives them without being navigated.
 */
export function LaunchHandler() {
  const navigate = useNavigate()
  // navigate changes with every route; the native listener should be set up once.
  const navigateRef = useRef(navigate)
  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])
  useEffect(() => {
    // The iOS and Android apps receive files from the system's "Open with" and share sheet instead.
    if (!__NATIVE_APP__) return
    let stop: (() => void) | undefined
    let cancelled = false
    void import("@/lib/platform/nativeFiles").then(({ listenForIncomingFiles }) => {
      if (cancelled) return
      stop = listenForIncomingFiles((received) => {
        setHandoff(received)
        void navigateRef.current("/open")
      })
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])
  useEffect(() => {
    if (__NATIVE_APP__) return
    window.launchQueue?.setConsumer(async ({ files }) => {
      const received: HandoffFile[] = []
      for (const handle of files) {
        try {
          const file = await handle.getFile()
          received.push({ name: file.name, bytes: new Uint8Array(await file.arrayBuffer()) })
        } catch {
          // A file that can't be read is skipped.
        }
      }
      if (!received.length) return
      track("app_launched", { source: "open_with", count: Math.min(received.length, MAX_COUNT) })
      setHandoff(received)
      void navigate("/open")
    })
  }, [navigate])
  return null
}
