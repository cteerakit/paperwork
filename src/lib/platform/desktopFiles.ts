/**
 * The desktop app's version of nativeFiles.ts, which it replaces in the desktop build (see
 * vite.config.ts). The other side is src-tauri/src/files.rs.
 */
import { invoke } from "@tauri-apps/api/core"
import { listen } from "@tauri-apps/api/event"
import type { HandoffFile } from "@/lib/handoff"

/** Opening several selected PDFs in Windows starts the app once per file; wait for them all. */
const SETTLE_MS = 300

async function readOpened(): Promise<HandoffFile[]> {
  const files = await invoke<{ id: number; name: string }[]>("take_opened_files")
  const received: HandoffFile[] = []
  for (const { id, name } of files) {
    try {
      received.push({ name, bytes: new Uint8Array(await invoke<ArrayBuffer>("read_opened_file", { id })) })
    } catch {
      // A file that can't be read is skipped.
    }
  }
  return received
}

/** Calls `onFiles` with PDFs opened with the app, including the ones it launched with. */
export function listenForIncomingFiles(onFiles: (files: HandoffFile[]) => void) {
  let active = true
  let timer: ReturnType<typeof setTimeout> | undefined
  const check = async () => {
    if (!active) return
    const files = await readOpened().catch(() => [])
    if (active && files.length) onFiles(files)
  }
  const listener = listen("files-opened", () => {
    clearTimeout(timer)
    timer = setTimeout(() => void check(), SETTLE_MS)
  })
  // Once listening, so a file that arrives in between isn't missed.
  void listener.then(check)
  return () => {
    active = false
    clearTimeout(timer)
    void listener.then((stop) => stop())
  }
}

/** Asks where to save the result with the system's Save dialog. Cancelling is not an error. */
export async function saveFile(blob: Blob, filename: string) {
  await invoke("save_file", new Uint8Array(await blob.arrayBuffer()), {
    headers: { "file-name": encodeURIComponent(filename) },
  })
}
