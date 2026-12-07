import type { ArrangeRequest, ArrangeResponse } from "./arrange.worker"
import { PdfError } from "./load"
import type { ArrangedPage } from "./pages"

export interface PageArranger {
  /** Rejects with a {@link PdfError} when the PDF's pages can't be changed, such as when it's protected. */
  ready: Promise<unknown>
  arrange: (pages: readonly ArrangedPage[]) => Promise<Uint8Array>
}

/** Arranges the pages of one PDF in a worker that keeps the original, so each edit only sends the page list. */
export function createPageArranger(original: Uint8Array): PageArranger {
  const worker = new Worker(new URL("./arrange.worker.ts", import.meta.url), { type: "module" })
  const waiting = new Map<number, { resolve: (bytes?: Uint8Array) => void; reject: (error: Error) => void }>()
  let failure: Error | undefined
  let lastId = 0

  worker.onmessage = ({ data }: MessageEvent<ArrangeResponse>) => {
    const request = waiting.get(data.id)
    waiting.delete(data.id)
    if ("error" in data) request?.reject(data.code ? new PdfError(data.code) : new Error(data.error))
    else request?.resolve(data.bytes)
  }
  worker.onerror = () => {
    failure = new Error("Could not run the page editor.")
    waiting.forEach(({ reject }) => reject(failure!))
    waiting.clear()
  }

  const ask = (request: { bytes: Uint8Array } | { pages: ArrangedPage[] }) =>
    new Promise<Uint8Array | undefined>((resolve, reject) => {
      if (failure) return reject(failure)
      const id = ++lastId
      waiting.set(id, { resolve, reject })
      worker.postMessage({ id, ...request } satisfies ArrangeRequest)
    })

  return {
    ready: ask({ bytes: original }),
    arrange: async (pages) => (await ask({ pages: [...pages] }))!,
  }
}
