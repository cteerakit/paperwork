import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { loadImage } from "@napi-rs/canvas"
import { describe, expect, it } from "vitest"
import { pdfFileName, safeFileName } from "@/extension/fileName"
import {
  firstChange,
  historyReducer,
  move,
  originalPages,
  range,
  remove,
  rotate,
  type History,
  type Pages,
} from "@/extension/pageEdits"

const order = (pages: Pages) => pages.map(({ index }) => index)

describe("page edits", () => {
  const pages = originalPages(5)

  it("moves one page down and up", () => {
    expect(order(move(pages, 0, 2, new Set()))).toEqual([1, 2, 0, 3, 4])
    expect(order(move(pages, 4, 1, new Set()))).toEqual([0, 4, 1, 2, 3])
    // Dragging a page that isn't selected leaves the selection where it is.
    expect(order(move(pages, 0, 1, new Set([3, 4])))).toEqual([1, 0, 2, 3, 4])
  })

  it("moves the selected pages together, in order", () => {
    expect(order(move(pages, 0, 3, new Set([0, 2])))).toEqual([1, 3, 0, 2, 4])
    expect(order(move(pages, 4, 0, new Set([2, 4])))).toEqual([2, 4, 0, 1, 3])
  })

  it("changes nothing when a page is dropped on itself or on its own group", () => {
    expect(move(pages, 1, 1, new Set())).toBe(pages)
    expect(move(pages, 1, 2, new Set([1, 2]))).toBe(pages)
  })

  it("selects a range in either direction, following the current order", () => {
    const moved = move(pages, 4, 0, new Set())
    expect(range(moved, 4, 1)).toEqual([4, 0, 1])
    expect(range(moved, 1, 4)).toEqual([4, 0, 1])
  })

  it("finds the page to show after an edit", () => {
    expect(firstChange(pages, rotate(pages, new Set([2]), 90))).toBe(3)
    expect(firstChange(pages, remove(pages, new Set([1])))).toBe(2)
    expect(firstChange(pages, remove(pages, new Set([4])))).toBe(4)
  })

  it("undoes and redoes, returning the very same versions", () => {
    const edited = rotate(pages, new Set([0]), 90)
    const start: History = { past: [], present: pages, future: [] }
    const after = historyReducer(start, { type: "edit", pages: edited })
    const undone = historyReducer(after, { type: "undo" })
    expect(undone.present).toBe(pages)
    expect(historyReducer(undone, { type: "redo" }).present).toBe(edited)
    expect(historyReducer(undone, { type: "edit", pages: remove(pages, new Set([1])) }).future).toEqual([])
    expect(historyReducer(start, { type: "undo" })).toBe(start)
    expect(historyReducer(start, { type: "edit", pages })).toBe(start)
  })
})

describe("PDF file names", () => {
  it.each([
    ["https://example.com/files/Report%20%E0%B8%81.pdf?x=1#page=2", {}, "Report ก.pdf"],
    ["https://arxiv.org/pdf/1706.03762", {}, "1706.03762.pdf"],
    ["https://example.com/", {}, "document.pdf"],
    ["https://example.com/100%.pdf", {}, "100%.pdf"],
    ["https://example.com/get", { "Content-Disposition": 'inline; filename="Invoice 7.pdf"' }, "Invoice 7.pdf"],
    ["https://example.com/get", { "content-disposition": "inline; filename=a.pdf; size=3" }, "a.pdf"],
    [
      "https://example.com/get",
      { "content-disposition": "inline; filename=\"x.pdf\"; filename*=UTF-8''%E2%82%AC.pdf" },
      "€.pdf",
    ],
    ["https://example.com/get", { "content-disposition": 'inline; filename="../../etc/x.pdf"' }, "x.pdf"],
  ])("%s", (url, headers, name) => {
    expect(pdfFileName(url, headers as Record<string, string>)).toBe(name)
  })
})

it("makes names safe to save", () => {
  expect(safeFileName('Q1: "plan" <a|b>?.pdf')).toBe("Q1_ _plan_ _a_b__.pdf")
  expect(safeFileName("a\\b/c.pdf")).toBe("a_b_c.pdf")
  expect(safeFileName("..hidden.pdf")).toBe("_hidden.pdf")
  expect(safeFileName("รายงาน €.pdf")).toBe("รายงาน €.pdf")
})

describe("extension manifest", () => {
  const folder = resolve(import.meta.dirname, "../extension/public")
  const manifest = JSON.parse(readFileSync(resolve(folder, "manifest.json"), "utf8"))

  it("asks for no access to websites", () => {
    expect(manifest.permissions).toEqual(["downloads", "storage"])
    expect(manifest.host_permissions).toBeUndefined()
  })

  it("fits the store's limits", () => {
    expect(manifest.name.length).toBeLessThanOrEqual(75)
    expect(manifest.description.length).toBeLessThanOrEqual(132)
  })

  it.each(Object.entries(manifest.icons as Record<string, string>))("has a %s px icon", async (size, file) => {
    expect(existsSync(resolve(folder, file))).toBe(true)
    const { width, height } = await loadImage(resolve(folder, file))
    expect([width, height]).toEqual([Number(size), Number(size)])
  })
})
