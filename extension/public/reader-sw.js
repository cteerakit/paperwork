// Gives Chrome's PDF reader an address with a real file name, such as
// /document/<id>/Invoice.pdf, so its toolbar and its Download button show that name. The PDF itself
// stays in the memory of the Paperwork page that opened it (src/extension/reader.ts), which answers
// with it here; nothing is cached.
//
// Registered for /document/ only. It must not control viewer.html: requests from a controlled page
// go through its service worker, and Chrome's one-time PDF stream can't be read that way.

const ANSWER_TIMEOUT = 10_000

self.addEventListener("install", () => self.skipWaiting())

self.addEventListener("fetch", (event) => {
  const [, folder, id] = new URL(event.request.url).pathname.split("/")
  if (folder === "document" && id) event.respondWith(readDocument(id))
})

async function readDocument(id) {
  const pages = await self.clients.matchAll({ includeUncontrolled: true, type: "all" })
  // Every open Paperwork page is asked; only the one that holds this PDF answers.
  const pdf = await new Promise((resolve) => {
    for (const page of pages) {
      const { port1, port2 } = new MessageChannel()
      port1.onmessage = ({ data }) => resolve(data)
      page.postMessage({ id }, [port2])
    }
    setTimeout(resolve, ANSWER_TIMEOUT)
  })
  return pdf
    ? new Response(pdf, { headers: { "content-type": "application/pdf" } })
    : new Response(null, { status: 404 })
}
