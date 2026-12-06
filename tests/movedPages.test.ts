import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { currentPath, MOVED_PAGES } from "@/lib/movedPages"
import { NOT_FOUND_PAGE, socialPage } from "@/lib/social"

describe("moved pages", () => {
  it("sends old addresses to the new page in the same language", () => {
    expect(currentPath("/unlock-protect")).toBe("/unlock")
    expect(currentPath("/th/unlock-protect/")).toBe("/th/unlock")
    expect(currentPath("/remove-password-from-pdf")).toBe("/unlock")
    expect(currentPath("/")).toBe("/")
    expect(currentPath("/th")).toBe("/th")
    expect(currentPath("/th/merge")).toBe("/th/merge")
  })

  it("only moves pages that are gone, to pages that exist", () => {
    for (const [from, to] of Object.entries(MOVED_PAGES)) {
      expect(socialPage(from), from).toBe(NOT_FOUND_PAGE)
      expect(socialPage(to), to).not.toBe(NOT_FOUND_PAGE)
    }
  })

  it("matches the redirects the server answers", () => {
    const rules = readFileSync(resolve(import.meta.dirname, "../public/_redirects"), "utf8")
      .split(/\r?\n/)
      .filter((line) => line.endsWith(" 301"))
    const expected = Object.entries(MOVED_PAGES).flatMap(([from, to]) =>
      ["", "/:language"].flatMap((prefix) =>
        ["", "/"].map((slash) => `${prefix}${from}${slash} ${prefix}${to} 301`)
      )
    )
    expect(rules.sort()).toEqual(expected.sort())
  })
})
