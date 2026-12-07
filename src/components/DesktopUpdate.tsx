import { useEffect, useState } from "react"
import { Channel, invoke } from "@tauri-apps/api/core"
import { UpdateNotice } from "@/components/UpdateNotice"

const CHECK_EVERY_MS = 6 * 60 * 60 * 1000

/**
 * The desktop app's version of PwaUpdate, which it replaces in the desktop build (see
 * vite.config.ts). The other side is src-tauri/src/updates.rs.
 */
export function PwaUpdate() {
  const [available, setAvailable] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [progress, setProgress] = useState<number>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // `pnpm desktop` runs unreleased code; there is nothing to update it to.
    if (import.meta.env.DEV) return
    const check = async () => {
      // Offline, or the server can't be reached: try again next time.
      const found = await invoke<boolean>("check_for_update").catch(() => false)
      if (!found) return
      // Stop checking once there is something to offer, so "Later" lasts until the next start.
      window.clearInterval(timer)
      setAvailable(true)
    }
    const timer = window.setInterval(() => void check(), CHECK_EVERY_MS)
    void check()
    return () => window.clearInterval(timer)
  }, [])

  async function update() {
    setUpdating(true)
    setFailed(false)
    setProgress(undefined)
    try {
      // Ends with the app restarting, so there is nothing to do on success.
      await invoke("install_update", { onProgress: new Channel<number>(setProgress) })
    } catch {
      setFailed(true)
      setUpdating(false)
    }
  }

  if (!available) return null
  return (
    <UpdateNotice
      updating={updating}
      progress={progress}
      failed={failed}
      onUpdate={() => void update()}
      onLater={() => setAvailable(false)}
    />
  )
}
