/**
 * Chrome's own PDF reader, in a frame. Chrome uses it for any PDF a page embeds, so showing an edited
 * PDF is a matter of loading it into a frame. The reader is closed to us: we can't see what was typed
 * or drawn in it, nor where it is scrolled to.
 */
import { safeFileName } from "./fileName"
import type { Pages } from "./pageEdits"

/** The PDFs on screen, for public/reader-sw.js to serve to the reader. */
const documents = new Map<string, Blob>()

const WORKER_TIMEOUT = 3000
/** The reader reports it has loaded slightly before it has drawn the page. */
const DRAW_DELAY = 200
/** How many earlier versions with the user's drawings stay open for Undo. */
const MAX_KEPT = 5

/** Whether the service worker that gives PDFs their file name is running. */
async function startDocumentWorker(): Promise<boolean> {
  const { serviceWorker } = navigator
  serviceWorker.addEventListener("message", ({ data, ports }) => {
    const pdf = documents.get(data?.id)
    if (pdf) ports[0].postMessage(pdf)
  })
  serviceWorker.startMessages()
  const started = async () => {
    const registration = await serviceWorker.register("/reader-sw.js", { scope: "/document/" })
    const worker = registration.active ?? registration.waiting ?? registration.installing
    if (!worker) return false
    if (worker.state === "activated") return true
    return new Promise<boolean>((resolve) =>
      worker.addEventListener("statechange", () => {
        if (worker.state === "activated") resolve(true)
        if (worker.state === "redundant") resolve(false)
      })
    )
  }
  const timeout = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), WORKER_TIMEOUT))
  return Promise.race([started(), timeout]).catch(() => false)
}

/**
 * Makes the Download button in Chrome's reader work. It asks for the PDF's address again, and downloads
 * don't go through service workers, so that fails. We replace that download with the same PDF.
 */
function serveDownloads(name: string) {
  chrome.downloads.onCreated.addListener(async ({ id, url }) => {
    if (!url.startsWith(`${location.origin}/document/`)) return
    const [, , documentId, fileName] = new URL(url).pathname.split("/")
    const pdf = documents.get(documentId)
    if (!pdf) return
    const copy = URL.createObjectURL(pdf)
    try {
      // It may have failed by itself already; either way it shouldn't stay in the list.
      await chrome.downloads.cancel(id).catch(() => {})
      await chrome.downloads.erase({ id })
      await chrome.downloads.download({ url: copy, filename: safeFileName(fileName ? decodeURIComponent(fileName) : name) })
    } finally {
      setTimeout(() => URL.revokeObjectURL(copy), 60_000)
    }
  })
}

interface View {
  id: string
  frame: HTMLIFrameElement
  /** The version of the document it shows; undefined until the panel is first opened. */
  version?: Pages
  /** The user clicked into the reader, so it may hold something they typed or drew. */
  touched: boolean
}

export class Reader {
  readonly host: HTMLElement
  readonly name: string
  private readonly named = startDocumentWorker()
  private current?: View
  private loading?: View
  private preview?: View
  private kept: View[] = []

  constructor(host: HTMLElement, name: string) {
    this.host = host
    this.name = name
    serveDownloads(name)
    // Clicking into a frame moves the focus there, which is all a page can tell about it.
    window.addEventListener("blur", () => {
      if (this.current && document.activeElement === this.current.frame) this.current.touched = true
    })
  }

  get touched() {
    return this.current?.touched ?? false
  }

  async showPreview(bytes: Uint8Array, page: number, name: string, signal: AbortSignal) {
    const named = await this.named
    if (signal.aborted) return
    this.closePreview()
    const view = this.createView(name)
    view.frame.classList.add("z-10", "bg-background")
    this.setSource(view, bytes, name, `page=${page}`, named)
    this.preview = view
    if (this.current) this.current.frame.inert = true
    this.host.append(view.frame)
  }

  closePreview() {
    if (!this.preview) return
    this.discard(this.preview)
    this.preview = undefined
    if (this.current) this.current.frame.inert = false
  }

  /** Names the version on screen, so that {@link restore} can find it. */
  label(version: Pages) {
    if (this.current) this.current.version = version
  }

  /** Shows a PDF. `fragment` is what follows # in a PDF's address, such as "page=3". */
  async show(bytes: Uint8Array, fragment: string, version?: Pages) {
    const view = this.createView(this.name, version)
    const { frame } = view
    this.discard(this.loading)
    this.loading = view

    const named = await this.named
    if (this.loading !== view) return
    this.setSource(view, bytes, this.name, fragment, named)
    if (!this.current) {
      this.loading = undefined
      this.current = view
      this.host.append(frame)
      return
    }

    // The new version loads underneath and takes over once drawn, so the reader doesn't flash.
    this.host.prepend(frame)
    await new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }))
    await new Promise((resolve) => setTimeout(resolve, DRAW_DELAY))
    if (this.loading !== view) return
    this.loading = undefined
    this.replaceCurrent(view)
  }

  /**
   * Returns to a version that is still open, with whatever was typed or drawn in it. False when it has
   * to be shown again.
   */
  restore(version: Pages): boolean {
    if (this.current?.version === version) {
      this.discard(this.loading)
      this.loading = undefined
      return true
    }
    const view = this.kept.find((kept) => kept.version === version)
    if (!view) return false
    this.discard(this.loading)
    this.loading = undefined
    this.kept = this.kept.filter((kept) => kept !== view)
    view.frame.style.visibility = ""
    this.replaceCurrent(view)
    return true
  }

  private replaceCurrent(view: View) {
    const previous = this.current!
    this.current = view
    view.frame.inert = Boolean(this.preview)
    if (previous.touched) {
      previous.frame.style.visibility = "hidden"
      this.kept.push(previous)
      if (this.kept.length > MAX_KEPT) this.discard(this.kept.shift())
    } else this.discard(previous)
  }

  private createView(name: string, version?: Pages): View {
    const frame = document.createElement("iframe")
    frame.title = name
    frame.className = "absolute inset-0 size-full border-0"
    return { id: crypto.randomUUID(), frame, version, touched: false }
  }

  private setSource({ id, frame }: View, bytes: Uint8Array, name: string, fragment: string, named: boolean) {
    const pdf = new Blob([bytes as BlobPart], { type: "application/pdf" })
    documents.set(id, pdf)
    const url = named ? `/document/${id}/${encodeURIComponent(name)}` : URL.createObjectURL(pdf)
    frame.src = fragment ? `${url}#${fragment}` : url
  }

  private discard(view: View | undefined) {
    if (!view) return
    if (view.frame.src.startsWith("blob:")) URL.revokeObjectURL(view.frame.src.split("#")[0])
    view.frame.remove()
    documents.delete(view.id)
  }
}
