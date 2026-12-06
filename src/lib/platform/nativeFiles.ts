/**
 * File transfer between the page and the iOS and Android apps. Loaded only in the native build.
 *
 * File contents never cross the Capacitor bridge as one big message: incoming files are copied to the
 * app's cache by native code and read here with `fetch`, and results are written in chunks.
 */
import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core"
import { Directory, Filesystem } from "@capacitor/filesystem"
import { Share } from "@capacitor/share"
import type { HandoffFile } from "@/lib/handoff"

/** A file another app opened with or shared to Paperwork, copied into the app's cache. */
interface IncomingFile {
  name: string
  /** Absolute path in the app's cache. */
  path: string
}

/** The app's own plugin (android/.../DeviceFilesPlugin.java, ios/App/App/DeviceFilesPlugin.swift). */
interface DeviceFilesPlugin {
  /** Returns the files received since the last call. */
  take(): Promise<{ files: IncomingFile[] }>
  /** Deletes the cached copies of files already taken. */
  clear(): Promise<void>
  /** Android: the system "Save as" screen for a file in the app's cache. */
  saveAs(options: { path: string; name: string; mimeType: string }): Promise<{ saved: boolean }>
  addListener(eventName: "received", listener: () => void): Promise<PluginListenerHandle>
}

const DeviceFiles = registerPlugin<DeviceFilesPlugin>("DeviceFiles")

async function readIncoming(): Promise<HandoffFile[]> {
  const { files } = await DeviceFiles.take()
  const received: HandoffFile[] = []
  for (const file of files) {
    try {
      const response = await fetch(Capacitor.convertFileSrc(file.path))
      if (!response.ok) continue
      received.push({ name: file.name, bytes: new Uint8Array(await response.arrayBuffer()) })
    } catch {
      // A file that can't be read is skipped.
    }
  }
  if (files.length) await DeviceFiles.clear().catch(() => {})
  return received
}

/** Calls `onFiles` with files opened with or shared to the app, including the ones it launched with. */
export function listenForIncomingFiles(onFiles: (files: HandoffFile[]) => void) {
  let active = true
  const check = async () => {
    const files = await readIncoming().catch(() => [])
    if (active && files.length) onFiles(files)
  }
  const listener = DeviceFiles.addListener("received", () => void check())
  void check()
  return () => {
    active = false
    void listener.then((handle) => handle.remove())
  }
}

/** Base64 of a blob, without building a giant string by hand. */
function base64(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ""))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

const CHUNK = 4 * 1024 * 1024
const EXPORTS = "exports"

/** Writes a result into the app's cache, replacing the previous one. Returns its file:// URI. */
async function writeExport(blob: Blob, filename: string) {
  await Filesystem.rmdir({ path: EXPORTS, directory: Directory.Cache, recursive: true }).catch(() => {})
  const path = `${EXPORTS}/${Date.now()}/${filename.replace(/[\\/]/g, "_")}`
  for (let offset = 0; offset < blob.size || offset === 0; offset += CHUNK) {
    const data = await base64(blob.slice(offset, offset + CHUNK))
    if (offset === 0) await Filesystem.writeFile({ path, data, directory: Directory.Cache, recursive: true })
    else await Filesystem.appendFile({ path, data, directory: Directory.Cache })
  }
  const { uri } = await Filesystem.getUri({ path, directory: Directory.Cache })
  return uri
}

/**
 * Saves a result. Android opens the system "Save as" screen; iOS opens the share sheet, whose
 * "Save to Files" is how iPhone apps save, next to AirDrop, Mail and the rest.
 */
export async function saveFile(blob: Blob, filename: string) {
  const uri = await writeExport(blob, filename)
  if (Capacitor.getPlatform() === "android") {
    await DeviceFiles.saveAs({
      path: decodeURIComponent(new URL(uri).pathname),
      name: filename,
      mimeType: blob.type || "application/octet-stream",
    })
    return
  }
  try {
    await Share.share({ files: [uri], title: filename })
  } catch (error) {
    // Closing the share sheet without choosing anything is not an error.
    if (!/cancel/i.test(String((error as Error)?.message ?? error))) throw error
  }
}
