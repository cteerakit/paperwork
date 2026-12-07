import { createCanvas, loadImage } from "@napi-rs/canvas"
import { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFRawStream, type PDFRef } from "pdf-lib"
import { describe, expect, it } from "vitest"
import { applyAnnotations } from "@/lib/pdf/annotate"
import { compressPdf, type JpegRecoder } from "@/lib/pdf/compress"
import { withoutMetadata } from "@/lib/pdf/jpeg"
import { loadPdf, PdfError } from "@/lib/pdf/load"
import { addPageNumbers } from "@/lib/pdf/pageNumbers"
import { arrangePages, buildFromPages, keepPages, mergePdfs, rotatePages, splitPdf } from "@/lib/pdf/pages"
import { writeOutline } from "@/lib/pdf/outline"
import { addTextWatermark } from "@/lib/pdf/watermark"
import { makeImagePdf, makePdf, pdfOutline, pdfText } from "./helpers"

const nodeRecoder: JpegRecoder = async (jpeg, maxSize, quality) => {
  const image = await loadImage(Buffer.from(jpeg))
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
  const canvas = createCanvas(
    Math.round(image.width * scale),
    Math.round(image.height * scale)
  )
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height)
  return {
    bytes: canvas.toBuffer("image/jpeg", Math.round(quality * 100)),
    width: canvas.width,
    height: canvas.height,
  }
}

const xObjectNames = (doc: PDFDocument, i: number) =>
  doc
    .getPage(i)
    .node.Resources()
    ?.lookupMaybe(PDFName.of("XObject"), PDFDict)
    ?.keys() ?? []

describe("page operations", () => {
  it("reorders, rotates and deletes in one pass", async () => {
    const out = await buildFromPages(await makePdf(4), [
      { index: 2 },
      { index: 0, rotate: 90 },
      { index: 3, rotate: -90 },
    ])
    expect(await pdfText(out)).toEqual(["Page 3", "Page 1", "Page 4"])
    const doc = await PDFDocument.load(out)
    expect(doc.getPages().map((p) => p.getRotation().angle)).toEqual([
      0, 90, 270,
    ])
  })

  it("inserts blank pages, pages from other files, and duplicates", async () => {
    const out = await buildFromPages(
      await makePdf(2),
      [
        { index: 0 },
        { blank: { width: 300, height: 400 } },
        { index: 1, source: 1, rotate: 90 },
        { index: 0 },
        { index: 1 },
        { index: 1 },
      ],
      [await makePdf(3)]
    )
    expect(await pdfText(out)).toEqual(["Page 1", "", "Page 2", "Page 1", "Page 2", "Page 2"])
    const doc = await PDFDocument.load(out)
    expect(doc.getPage(1).getSize()).toEqual({ width: 300, height: 400 })
    expect(doc.getPage(2).getRotation().angle).toBe(90)
    // Repeated pages are distinct page objects, so each can be rotated or removed on its own.
    expect(new Set(doc.getPages().map((page) => page.ref.tag)).size).toBe(6)
  })

  it("rotates pages in place, keeping bookmarks and form fields", async () => {
    const source = await PDFDocument.load(await makePdf(3, { rotate: { 1: 90 } }))
    source.getForm().createTextField("name").addToPage(source.getPage(0))
    writeOutline(source, [
      { title: "Two", dest: source.context.obj([source.getPage(1).ref, "Fit"]), children: [] },
    ])
    const out = await rotatePages(await source.save(), [-90, 270, 360])
    const doc = await PDFDocument.load(out)
    expect(doc.getPages().map((p) => p.getRotation().angle)).toEqual([270, 0, 0])
    expect(doc.getForm().getFields().map((f) => f.getName())).toEqual(["name"])
    expect(await pdfOutline(out)).toEqual([{ title: "Two", page: 1, items: [] }])
    expect(await pdfText(out)).toEqual(["Page 1", "Page 2", "Page 3"])
  })

  it("reorders and rotates in place, keeping bookmarks and form fields", async () => {
    const source = await PDFDocument.load(await makePdf(3, { rotate: { 1: 90 } }))
    source.getForm().createTextField("name").addToPage(source.getPage(0))
    writeOutline(source, [
      { title: "Two", dest: source.context.obj([source.getPage(1).ref, "Fit"]), children: [] },
    ])
    const out = await arrangePages(await source.save(), [
      { index: 2, rotation: 0 },
      { index: 0, rotation: 450 },
      { index: 1, rotation: -90 },
    ])
    const doc = await PDFDocument.load(out)
    expect(await pdfText(out)).toEqual(["Page 3", "Page 1", "Page 2"])
    expect(doc.getPages().map((p) => p.getRotation().angle)).toEqual([0, 90, 0])
    expect(doc.getForm().getFields().map((f) => f.getName())).toEqual(["name"])
    expect(await pdfOutline(out)).toEqual([{ title: "Two", page: 2, items: [] }])
  })

  it("keeps settings pages inherit from their group when they move", async () => {
    const source = await PDFDocument.load(await makePdf(3))
    const { context, catalog } = source
    const root = catalog.get(PDFName.of("Pages")) as PDFRef
    // Page 1 sits in a group that gives it its size and rotation.
    const first = source.getPage(0)
    const group = context.register(
      context.obj({ Type: "Pages", Kids: [first.ref], Count: 1, Parent: root, MediaBox: [0, 0, 300, 800], Rotate: 90 })
    )
    first.node.delete(PDFName.of("MediaBox"))
    first.node.delete(PDFName.of("Rotate"))
    first.node.setParent(group)
    catalog.Pages().set(PDFName.of("Kids"), context.obj([group, source.getPage(1).ref, source.getPage(2).ref]))

    const out = await arrangePages(await source.save(), [1, 2, 0].map((index) => ({ index, rotation: 0 })))
    const pages = (await PDFDocument.load(out)).getPages()
    expect(await pdfText(out)).toEqual(["Page 2", "Page 3", "Page 1"])
    expect(pages.map((p) => p.getWidth())).toEqual([595, 595, 300])
    expect(pages.map((p) => p.getRotation().angle)).toEqual([0, 0, 90])
  })

  it("removes, reorders and rotates pages together", async () => {
    const out = await arrangePages(await makePdf(4), [
      { index: 3, rotation: 90 },
      { index: 1, rotation: 0 },
    ])
    expect(await pdfText(out)).toEqual(["Page 4", "Page 2"])
    expect((await PDFDocument.load(out)).getPages().map((p) => p.getRotation().angle)).toEqual([90, 0])
  })

  it("keeps only the chosen pages and their bookmarks", async () => {
    const source = await PDFDocument.load(await makePdf(4))
    source.setTitle("Report")
    writeOutline(
      source,
      source.getPages().map((page, i) => ({
        title: `Bookmark ${i + 1}`,
        dest: source.context.obj([page.ref, "Fit"]),
        children: [],
      }))
    )
    const out = await keepPages(await source.save(), [0, 3])
    expect(await pdfText(out)).toEqual(["Page 1", "Page 4"])
    expect(await pdfOutline(out)).toEqual([
      { title: "Bookmark 1", page: 0, items: [] },
      { title: "Bookmark 4", page: 1, items: [] },
    ])
    expect((await PDFDocument.load(out)).getTitle()).toBe("Report")
  })

  it("leaves nothing of a removed page behind a link to it", async () => {
    const source = await PDFDocument.load(await makePdf(2))
    const { context } = source
    const secret = source.getPage(1)
    secret.node.set(PDFName.of("Contents"), context.register(context.stream("SECRET CONTENT")))
    const note = context.register(
      context.obj({ Type: "Annot", Subtype: "Text", Rect: [0, 0, 9, 9], Contents: PDFHexString.fromText("SECRET NOTE") })
    )
    secret.node.set(PDFName.of("Annots"), context.obj([note]))
    const link = { Type: "Annot", Subtype: "Link", Rect: [0, 0, 9, 9], Dest: [secret.ref, "Fit"], Popup: note }
    source.getPage(0).node.set(PDFName.of("Annots"), context.obj([context.register(context.obj(link))]))

    const contents = async (bytes: Uint8Array) =>
      (await PDFDocument.load(bytes)).context
        .enumerateIndirectObjects()
        .map(([, object]) => {
          const raw = Buffer.alloc(object.sizeInBytes())
          object.copyBytesInto(raw, 0)
          return raw.toString("latin1")
        })
        .join("\n")
    const noteHex = PDFHexString.fromText("SECRET NOTE").asString()
    const before = await contents(await source.save())
    expect(before).toContain("SECRET CONTENT")
    expect(before).toContain(noteHex)
    const out = await keepPages(await source.save(), [0])
    const after = await contents(out)
    expect(after).not.toContain("SECRET CONTENT")
    expect(after).not.toContain(noteHex)
    expect(await pdfText(out)).toEqual(["Page 1"])
  })

  it("keeps bookmarks when merging, including named destinations and page selections", async () => {
    const bookmarked = await PDFDocument.load(await makePdf(3))
    const fit = (i: number) => bookmarked.context.obj([bookmarked.getPage(i).ref, "Fit"])
    const names = bookmarked.context.obj({})
    names.set(PDFName.of("sec"), fit(2))
    bookmarked.catalog.set(PDFName.of("Dests"), names)
    writeOutline(bookmarked, [
      { title: "Intro", dest: fit(0), children: [] },
      { title: "Chapter", dest: fit(1), children: [{ title: "Section", dest: fit(2), children: [] }] },
    ])
    // Point "Section" at the named destination instead of an explicit array.
    const root = bookmarked.catalog.lookup(PDFName.of("Outlines"), PDFDict)
    const chapter = root.lookup(PDFName.of("First"), PDFDict).lookup(PDFName.of("Next"), PDFDict)
    chapter.lookup(PDFName.of("First"), PDFDict).set(PDFName.of("Dest"), PDFName.of("sec"))
    const source = await bookmarked.save()

    const merged = await mergePdfs([
      { bytes: source, name: "book.pdf" },
      { bytes: await makePdf(2), name: "plain.pdf" },
    ])
    expect(await pdfOutline(merged)).toEqual([
      {
        title: "book",
        page: 0,
        items: [
          { title: "Intro", page: 0, items: [] },
          { title: "Chapter", page: 1, items: [{ title: "Section", page: 2, items: [] }] },
        ],
      },
      { title: "plain", page: 3, items: [] },
    ])

    // Bookmarks to pages that were left out are dropped; the rest move with their pages.
    const partial = await mergePdfs([
      { bytes: await makePdf(1), name: "first.pdf" },
      { bytes: source, name: "book.pdf", pages: [1, 2] },
    ])
    expect(await pdfText(partial)).toEqual(["Page 1", "Page 2", "Page 3"])
    expect(await pdfOutline(partial)).toEqual([
      { title: "first", page: 0, items: [] },
      {
        title: "book",
        page: 1,
        items: [{ title: "Chapter", page: 1, items: [{ title: "Section", page: 2, items: [] }] }],
      },
    ])
  })

  it("keeps the first file's title and author when merging", async () => {
    const titled = await PDFDocument.load(await makePdf(1))
    titled.setTitle("Annual report")
    titled.setAuthor("Ana")
    const merged = await loadPdf(
      await mergePdfs([
        { bytes: await titled.save(), name: "a.pdf" },
        { bytes: await makePdf(1), name: "b.pdf" },
      ])
    )
    expect(merged.getTitle()).toBe("Annual report")
    expect(merged.getAuthor()).toBe("Ana")
  })

  it("merges and splits", async () => {
    const merged = await mergePdfs([
      { bytes: await makePdf(2), name: "a.pdf" },
      { bytes: await makePdf(3), name: "b.pdf" },
    ])
    expect(await pdfText(merged)).toEqual([
      "Page 1",
      "Page 2",
      "Page 1",
      "Page 2",
      "Page 3",
    ])
    const parts = await splitPdf(await makePdf(5), [[0, 1], [2], [3, 4]])
    expect(await Promise.all(parts.map(pdfText))).toEqual([
      ["Page 1", "Page 2"],
      ["Page 3"],
      ["Page 4", "Page 5"],
    ])
  })

  it("reports invalid files with a code", async () => {
    await expect(
      loadPdf(new TextEncoder().encode("not a pdf"))
    ).rejects.toMatchObject({ code: "invalid" })
    await expect(loadPdf(new Uint8Array())).rejects.toBeInstanceOf(PdfError)
  })
})

describe("text on pages", () => {
  it.each([
    "مرحبا بالعالم، هذا مستند تجريبي 2026",
    "שלום עולם, זהו מסמך לדוגמה",
    "English: abc שלום def",
    "Arabic: مرحبا بالعالم، هذا مستند تجريبي 2026",
    "ที่นี่ ปั้น กุ้ง น้ำ ผู้ใหญ่",
  ])("preserves searchable annotation text: %s", async (text) => {
    const { bytes } = await applyAnnotations(await makePdf(1), [
      {
        id: "searchable",
        type: "text",
        page: 0,
        x: 40,
        y: 80,
        width: 510,
        height: 40,
        rotation: 0,
        opacity: 1,
        text,
        fontSize: 14,
        color: "#000000",
        bold: false,
        align: "left",
      },
    ])
    expect((await pdfText(bytes))[0]).toContain(text)
  })

  it("adds Thai page numbers as outlines on the chosen pages", async () => {
    const { bytes, missing } = await addPageNumbers(await makePdf(3), {
      position: "bottom-center",
      template: "หน้า {n} จาก {total}",
      startAt: 1,
      pages: [1, 2],
      fontSize: 12,
      color: "#000000",
    })
    expect(missing).toEqual([])
    const doc = await PDFDocument.load(bytes)
    expect([0, 1, 2].map((i) => xObjectNames(doc, i).length)).toEqual([0, 1, 1])
    // Outlines only: the page numbers are not part of the searchable text.
    expect(await pdfText(bytes)).toEqual(["Page 1", "Page 2", "Page 3"])
  })

  it("tiles a watermark using one XObject shared by every page", async () => {
    const { bytes } = await addTextWatermark(await makePdf(2), {
      text: "ลับเฉพาะ CONFIDENTIAL",
      fontSize: 40,
      color: "#ff0000",
      opacity: 0.3,
      angle: 45,
      layout: "tile",
      pages: [0, 1],
    })
    const doc = await PDFDocument.load(bytes)
    const refs = [0, 1].map((i) =>
      doc
        .getPage(i)
        .node.Resources()!
        .lookup(PDFName.of("XObject"), PDFDict)
        .values()
        .map(String)
    )
    expect(refs[0]).toHaveLength(1)
    expect(refs[0]).toEqual(refs[1])
  })

  it("makes annotation text searchable and keeps sticky notes as comments", async () => {
    const thai = "สวัสดีครับ ที่นี่คือเอกสาร"
    const { bytes } = await applyAnnotations(
      await makePdf(1, { rotate: { 0: 90 } }),
      [
        {
          id: "t1",
          type: "text",
          page: 0,
          x: 40,
          y: 40,
          width: 300,
          height: 40,
          rotation: 0,
          opacity: 1,
          text: thai,
          fontSize: 18,
          color: "#1d4ed8",
          bold: false,
          align: "left",
        },
        {
          id: "n1",
          type: "note",
          page: 0,
          x: 100,
          y: 100,
          text: "ตรวจสอบหน้านี้",
          color: "#facc15",
          opacity: 1,
        },
        {
          id: "r1",
          type: "rect",
          page: 0,
          x: 30,
          y: 30,
          width: 320,
          height: 60,
          rotation: 0,
          opacity: 1,
          stroke: "#ff0000",
          fill: null,
          strokeWidth: 2,
        },
      ]
    )
    const [text] = await pdfText(bytes)
    expect(text).toContain(thai)

    const doc = await PDFDocument.load(bytes)
    const note = doc
      .getPage(0)
      .node.lookup(PDFName.of("Annots"), PDFArray)
      .lookup(0, PDFDict)
    expect(note.lookup(PDFName.of("Contents"), PDFHexString).decodeText()).toBe(
      "ตรวจสอบหน้านี้"
    )
  })
})

describe("compression", () => {
  it("shrinks large JPEGs at medium level", async () => {
    const input = await makeImagePdf()
    const output = await compressPdf(input, "medium", {
      recodeJpeg: nodeRecoder,
    })
    expect(output.length).toBeLessThan(input.length * 0.8)
    expect((await PDFDocument.load(output)).getPageCount()).toBe(1)
  })

  it.each([
    ["RGB", 3, true],
    ["gray", 1, true],
    ["CMYK", 4, false],
  ])("handles JPEGs with a %s color profile", async (_, channels, shrinks) => {
    const isImage = (obj: unknown): obj is PDFRawStream =>
      obj instanceof PDFRawStream && obj.dict.get(PDFName.of("Subtype")) === PDFName.of("Image")
    const images = (doc: PDFDocument) => doc.context.enumerateIndirectObjects().map(([, obj]) => obj).filter(isImage)

    const doc = await PDFDocument.load(await makeImagePdf())
    const profile = doc.context.register(doc.context.stream(new Uint8Array(128), { N: channels }))
    images(doc)[0].dict.set(PDFName.of("ColorSpace"), doc.context.register(doc.context.obj(["ICCBased", profile])))
    const input = await doc.save()

    const output = await compressPdf(input, "medium", { recodeJpeg: nodeRecoder })
    if (shrinks) expect(output.length).toBeLessThan(input.length * 0.8)
    else expect(output.length).toBeGreaterThan(input.length * 0.9)

    // RGB keeps its profile; gray becomes plain RGB, like the recoded picture.
    const colorSpace = images(await PDFDocument.load(output))[0].dict.lookup(PDFName.of("ColorSpace"))
    if (channels === 1) expect(colorSpace).toBe(PDFName.of("DeviceRGB"))
    else expect(colorSpace).toBeInstanceOf(PDFArray)
  })

  it("ignores the rotation and color profile stored inside a JPEG", () => {
    const jpeg = new Uint8Array(createCanvas(40, 20).toBuffer("image/jpeg"))
    const plain = withoutMetadata(jpeg)
    const segment = (marker: number) => [0xff, marker, 0, 6, 1, 2, 3, 4]
    const tagged = new Uint8Array([...plain.slice(0, 2), ...segment(0xe1), 0xff, ...segment(0xe2), ...plain.slice(2)])
    expect(withoutMetadata(tagged)).toEqual(plain)
    // Other segments stay, such as Adobe's, which says how the colors are stored.
    const adobe = new Uint8Array([...plain.slice(0, 2), ...segment(0xee), ...plain.slice(2)])
    expect(withoutMetadata(adobe)).toEqual(adobe)
  })

  it("custom level follows the chosen image size and quality", async () => {
    const input = await makeImagePdf()
    const sizes: [number, number][] = []
    const recoder: JpegRecoder = async (jpeg, maxSize, quality) => {
      sizes.push([maxSize, quality])
      return nodeRecoder(jpeg, maxSize, quality)
    }
    const small = await compressPdf(input, "custom", { recodeJpeg: recoder, maxImageSize: 400, jpegQuality: 0.3 })
    const medium = await compressPdf(input, "medium", { recodeJpeg: recoder })
    expect(sizes).toEqual([
      [400, 0.3],
      [1600, 0.7],
    ])
    expect(small.length).toBeLessThan(medium.length)
  })

  it("keeps every page and its text at light level", async () => {
    const output = await compressPdf(await makePdf(3), "light")
    expect(await pdfText(output)).toEqual(["Page 1", "Page 2", "Page 3"])
  })
})
