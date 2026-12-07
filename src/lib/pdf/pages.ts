import { PDFArray, PDFDict, PDFDocument, PDFName, type PDFPage, type PDFRef } from "pdf-lib"
import { rotatePage } from "./geometry"
import { loadPdf, savePdf, type PdfBytes } from "./load"
import { readOutline, writeOutline, type OutlineNode } from "./outline"

export type PageSpec =
  | {
      /** 0-based index of the page in its source document. */
      index: number
      /** Which document the page comes from: 0 is the main file, 1+ are the extra files. */
      source?: number
      /** Extra clockwise rotation in degrees (multiple of 90). */
      rotate?: number
    }
  | { blank: { width: number; height: number } }

/**
 * Builds a new PDF from the given pages, in the given order. This one operation
 * covers reorder, rotate, delete, extract, duplicate and inserting blank pages
 * or pages from other files (`extra`).
 */
export async function buildFromPages(bytes: PdfBytes, specs: PageSpec[], extra: PdfBytes[] = []): Promise<Uint8Array> {
  const sources = [await loadPdf(bytes)]
  for (const file of extra) sources.push(await loadPdf(file))

  // Pages are copied together per source so shared fonts and images are stored once. A page used
  // twice needs a separate copy of its own, so repeats go into later rounds.
  const rounds = new Map<string, number[]>()
  const uses = new Map<string, number>()
  specs.forEach((spec, position) => {
    if ("blank" in spec) return
    const use = `${spec.source ?? 0}:${spec.index}`
    const repeat = uses.get(use) ?? 0
    uses.set(use, repeat + 1)
    const round = `${repeat}:${spec.source ?? 0}`
    rounds.set(round, [...(rounds.get(round) ?? []), position])
  })

  const out = await PDFDocument.create()
  const copies = new Map<number, PDFPage>()
  for (const [round, positions] of rounds) {
    const source = sources[Number(round.split(":")[1])]
    const pages = await out.copyPages(
      source,
      positions.map((position) => (specs[position] as { index: number }).index)
    )
    positions.forEach((position, i) => copies.set(position, pages[i]))
  }

  specs.forEach((spec, position) => {
    if ("blank" in spec) {
      out.addPage([spec.blank.width, spec.blank.height])
      return
    }
    const page = copies.get(position)!
    if (spec.rotate) rotatePage(page, spec.rotate)
    out.addPage(page)
  })
  copyInfo(sources[0], out)
  return savePdf(out)
}

/**
 * Turns each page by its entry in `rotations` (clockwise degrees, multiples of 90). Pages are changed
 * in place rather than copied, so bookmarks, links and form fields are kept.
 */
export async function rotatePages(bytes: PdfBytes, rotations: number[]): Promise<Uint8Array> {
  const doc = await loadPdf(bytes)
  doc.getPages().forEach((page, i) => {
    if (rotations[i]) rotatePage(page, rotations[i])
  })
  return savePdf(doc)
}

export interface ArrangedPage {
  /** 0-based index of the page in the original. */
  index: number
  /** Extra clockwise rotation in degrees (multiple of 90). */
  rotation: number
}

/**
 * Reorders, rotates and removes pages of one PDF; each page may appear once. While every page stays,
 * the document is changed in place, which keeps bookmarks, links and form fields. Removing pages
 * builds a new document, so nothing of them is left in the file; bookmarks are kept, form fields
 * aren't.
 */
export async function arrangePages(bytes: PdfBytes, pages: ArrangedPage[]): Promise<Uint8Array> {
  const source = await loadPdf(bytes)
  if (pages.length < source.getPageCount()) {
    const kept = await keepPages(bytes, pages.map(({ index }) => index))
    return pages.some(({ rotation }) => rotation % 360) ? rotatePages(kept, pages.map(({ rotation }) => rotation)) : kept
  }
  const originals = source.getPages()
  for (const { index, rotation } of pages) if (rotation % 360) rotatePage(originals[index], rotation)
  if (pages.some(({ index }, position) => index !== position)) {
    reorderPages(source, pages.map(({ index }) => originals[index]))
  }
  return savePdf(source)
}

const INHERITED = ["Resources", "MediaBox", "CropBox", "Rotate"].map((key) => PDFName.of(key))

/** Puts every page directly under the root of the page tree, in the given order. */
function reorderPages(doc: PDFDocument, pages: PDFPage[]) {
  const rootRef = doc.catalog.get(PDFName.of("Pages")) as PDFRef
  // Pages can inherit settings from the group they are in, so each takes its own before it moves.
  // All of them first: moving a page changes what it inherits.
  for (const { node } of pages) {
    for (const key of INHERITED) {
      const value = node.get(key) ?? node.getInheritableAttribute(key)
      if (value) node.set(key, value)
    }
  }
  for (const { node } of pages) node.setParent(rootRef)
  const root = doc.catalog.Pages()
  root.set(PDFName.of("Kids"), doc.context.obj(pages.map(({ ref }) => ref)))
  root.set(PDFName.of("Count"), doc.context.obj(pages.length))
}

/** Builds a PDF from only the given 0-based pages, with the bookmarks that point at them. */
export async function keepPages(bytes: PdfBytes, indices: number[]): Promise<Uint8Array> {
  const source = await loadPdf(bytes)
  emptyOtherPages(source, indices)
  const out = await PDFDocument.create()
  const pages = await out.copyPages(source, indices)
  const mapped = new Map<string, PDFRef>()
  pages.forEach((page, i) => {
    mapped.set(source.getPage(indices[i]).ref.tag, page.ref)
    out.addPage(page)
  })
  writeOutline(out, readOutline(source, out, mapped))
  copyInfo(source, out)
  return savePdf(out)
}

/**
 * Clears the content of every page not in `keep`. Copying a page also copies whatever it refers to,
 * so without this a link to a left-out page would carry that page's content into the new file.
 */
function emptyOtherPages(doc: PDFDocument, keep: number[]) {
  const annotationsOf = (page: PDFPage) => {
    const list = page.node.lookup(PDFName.of("Annots"))
    if (!(list instanceof PDFArray)) return []
    return list.asArray().map((item) => doc.context.lookup(item))
  }
  const pages = doc.getPages()
  const kept = new Set(keep.map((index) => pages[index].node))
  const keptAnnotations = new Set(keep.flatMap((index) => annotationsOf(pages[index])))
  for (const page of pages) {
    if (kept.has(page.node)) continue
    // Form fields are also reachable through their parent field, so clear them too.
    for (const annotation of annotationsOf(page)) {
      if (annotation instanceof PDFDict && !keptAnnotations.has(annotation)) {
        annotation.keys().forEach((key) => annotation.delete(key))
      }
    }
    for (const key of page.node.keys()) {
      if (key !== PDFName.of("Type") && key !== PDFName.of("Parent")) page.node.delete(key)
    }
    // Set rather than deleted, because a page without its own resources inherits its parent's.
    page.node.set(PDFName.of("Resources"), doc.context.obj({}))
  }
}

export interface MergeSource {
  bytes: PdfBytes
  /** Used as the bookmark that holds this file's own bookmarks. */
  name: string
  /** 0-based pages to include, in order. Defaults to every page. */
  pages?: number[]
}

/**
 * Joins PDFs in order. Each file's bookmarks are kept under a top-level
 * bookmark named after the file, and the first file's title and author carry over.
 */
export async function mergePdfs(files: MergeSource[]): Promise<Uint8Array> {
  const out = await PDFDocument.create()
  const bookmarks: OutlineNode[] = []
  for (const [n, file] of files.entries()) {
    const source = await loadPdf(file.bytes)
    const indices = file.pages ?? source.getPageIndices()
    const pages = await out.copyPages(source, indices)
    const mapped = new Map<string, PDFRef>()
    pages.forEach((page, i) => {
      mapped.set(source.getPage(indices[i]).ref.tag, page.ref)
      out.addPage(page)
    })
    if (n === 0) copyInfo(source, out)
    if (!pages.length) continue
    bookmarks.push({
      title: file.name.replace(/\.pdf$/i, "") || "document",
      dest: out.context.obj([pages[0].ref, "Fit"]),
      children: readOutline(source, out, mapped),
    })
  }
  writeOutline(out, bookmarks)
  return savePdf(out)
}

/** One output PDF per group of 0-based page indices. */
export async function splitPdf(bytes: PdfBytes, groups: number[][]): Promise<Uint8Array[]> {
  const source = await loadPdf(bytes)
  const outputs: Uint8Array[] = []
  for (const group of groups) {
    const out = await PDFDocument.create()
    const pages = await out.copyPages(source, group)
    pages.forEach((page) => out.addPage(page))
    copyInfo(source, out)
    outputs.push(await savePdf(out))
  }
  return outputs
}

export async function getPageCount(bytes: PdfBytes): Promise<number> {
  return (await loadPdf(bytes)).getPageCount()
}

function copyInfo(from: PDFDocument, to: PDFDocument) {
  const title = from.getTitle()
  const author = from.getAuthor()
  if (title) to.setTitle(title)
  if (author) to.setAuthor(author)
}
