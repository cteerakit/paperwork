/**
 * Chrome opens this page in place of its PDF reader, under the PDF's own address. It puts Chrome's
 * reader straight back on screen and adds Paperwork's panel beside it. If anything goes wrong before
 * the PDF shows, Chrome takes over as if the extension weren't there.
 */
import { pdfFileName } from "./fileName"
import { Reader } from "./reader"

const { mimeHandler } = chrome

async function open() {
  const { originalUrl, streamUrl, responseHeaders } = await mimeHandler.getStreamInfo()
  const response = await fetch(streamUrl)
  const bytes = new Uint8Array(await response.arrayBuffer())
  const name = pdfFileName(originalUrl, responseHeaders)
  document.title = name
  const reader = new Reader(document.getElementById("reader")!, name)
  await reader.show(bytes, new URL(originalUrl).hash.slice(1))
  return { reader, bytes }
}

let opened: Awaited<ReturnType<typeof open>> | undefined
try {
  opened = await open()
} catch (error) {
  console.error(error)
  await mimeHandler.abortAndFallbackToNativeHandler()
}

// Loaded once the PDF is on its way to the screen, so the panel never delays reading.
if (opened) {
  const { mountPanel } = await import("./Panel")
  await mountPanel(document.getElementById("panel")!, opened.reader, opened.bytes)
}
