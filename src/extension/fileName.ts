const decode = (text: string) => {
  try {
    return decodeURIComponent(text)
  } catch {
    return text
  }
}

/** Header names keep the server's spelling, so they're matched without case. */
const header = (headers: Record<string, string>, name: string) =>
  Object.entries(headers).find(([key]) => key.toLowerCase() === name)?.[1]

/** The name Chrome would save a PDF under: the server's choice, or the last part of its address. */
export function pdfFileName(url: string, headers: Record<string, string> = {}): string {
  const disposition = header(headers, "content-disposition") ?? ""
  const encoded = /filename\*\s*=\s*[\w-]+'[^']*'([^;]+)/i.exec(disposition)?.[1]
  const plain = /filename\s*=\s*(?:"([^"]+)"|([^;]+))/i.exec(disposition)
  const fromUrl = URL.canParse(url) ? new URL(url).pathname.split("/").at(-1) : ""
  const name = decode((encoded ?? plain?.[1] ?? plain?.[2] ?? fromUrl ?? "").trim())
    .split(/[\\/]/)
    .at(-1)!
    .trim()
  if (!name) return "document.pdf"
  return /\.pdf$/i.test(name) ? name : `${name}.pdf`
}

/** Chrome refuses to save names with characters some systems don't allow, or that start with a dot. */
export const safeFileName = (name: string) =>
  name.replace(/[\p{Cc}<>:"/\\|?*~]/gu, "_").replace(/^\.+/, "_")
