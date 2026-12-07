import { loadPdf, PdfError, type PdfErrorCode } from "./load"
import { arrangePages, type ArrangedPage } from "./pages"

export type ArrangeRequest =
  /** Sent once, first: the original PDF. Answered when it's known whether its pages can be changed. */
  { id: number; bytes: Uint8Array } | { id: number; pages: ArrangedPage[] }

export type ArrangeResponse = { id: number; bytes?: Uint8Array } | { id: number; error: string; code?: PdfErrorCode }

let original: Uint8Array

self.onmessage = async ({ data }: MessageEvent<ArrangeRequest>) => {
  const { id } = data
  try {
    if ("bytes" in data) {
      original = data.bytes
      await loadPdf(original)
      self.postMessage({ id } satisfies ArrangeResponse)
    } else {
      const bytes = await arrangePages(original, data.pages)
      self.postMessage({ id, bytes } satisfies ArrangeResponse, { transfer: [bytes.buffer] })
    }
  } catch (error) {
    self.postMessage({
      id,
      error: error instanceof Error ? error.message : "Could not change the pages.",
      code: error instanceof PdfError ? error.code : undefined,
    } satisfies ArrangeResponse)
  }
}
