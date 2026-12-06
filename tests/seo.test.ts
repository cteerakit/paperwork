import { describe, expect, it } from "vitest"
import { renderPage } from "@/entry-static"
import en from "@/i18n/locales/en.json"
import th from "@/i18n/locales/th.json"
import { LANGUAGES, localizedPath, splitLanguage } from "@/i18n/languages"
import {
  NOT_FOUND_PAGE,
  OPEN_PAGE,
  pageLinks,
  pageText,
  SOCIAL_PAGES,
  socialPage,
  socialTags,
} from "@/lib/social"
import { TOOLS } from "@/tools/registry"

describe("public page content", () => {
  it.each(SOCIAL_PAGES)(
    "renders crawlable content for $path without browser APIs",
    async (page) => {
      const html = await renderPage(page.path)
      expect(html.match(/<h1\b/g)).toHaveLength(1)
      expect(html).toContain('href="/"')
      expect(html).toContain('href="/about"')
      expect(html).toContain('href="/pricing"')
      expect(html).not.toContain("seo.tools.")
      if (page.path === "/") {
        for (const tool of TOOLS) expect(html).toContain(`href="${tool.path}"`)
      }
    }
  )

  it.each(TOOLS)(
    "includes English and Thai instructions for $id",
    async ({ id, path }) => {
      for (const [language, messages] of [
        ["en", en],
        ["th", th],
      ] as const) {
        const html = await renderPage(path, language)
        expect(html).toContain(messages.tools[id].title)
        for (const instruction of Object.values(messages.seo.tools[id])) {
          expect(html).toContain(
            instruction.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")
          )
        }
        expect(html).toContain(messages.seo.privacyTitle)
        expect(html.match(/<li><a /g)?.length).toBe(3)
      }
    }
  )

  it("renders a missing page instead of the home page", async () => {
    const html = await renderPage("/does-not-exist")
    expect(html).toContain(en.seo.notFoundTitle)
    expect(html).not.toContain(en.home.title)
  })

  it("keeps the public URL registry aligned with the tool routes", () => {
    expect(SOCIAL_PAGES.map(({ path }) => path).sort()).toEqual(
      [
        "/",
        "/about",
        "/pricing",
        "/changelog",
        "/privacy",
        ...TOOLS.map(({ path }) => path),
      ].sort()
    )
    expect(new Set(SOCIAL_PAGES.map(({ title }) => title)).size).toBe(
      SOCIAL_PAGES.length
    )
    expect(
      new Set(SOCIAL_PAGES.map(({ description }) => description)).size
    ).toBe(SOCIAL_PAGES.length)
  })

  it("normalizes trailing slashes and marks unknown URLs noindex", () => {
    expect(socialPage("/merge/").path).toBe("/merge")
    expect(socialPage("/does-not-exist")).toBe(NOT_FOUND_PAGE)
    expect(socialTags(socialPage("/does-not-exist"))).toContainEqual({
      name: "robots",
      content: "noindex, follow",
    })
    expect(socialTags(socialPage("/merge"))).toContainEqual({
      name: "robots",
      content: "index, follow",
    })
  })
})

describe("language URLs", () => {
  it.each([
    ["/", "en", "/"],
    ["/merge", "en", "/merge"],
    ["/th", "th", "/"],
    ["/th/", "th", "/"],
    ["/th/merge", "th", "/merge"],
    ["/zh/pdf-to-images", "zh", "/pdf-to-images"],
    ["/en/merge", "en", "/en/merge"],
    ["/thai", "en", "/thai"],
  ])("splits %s into %s and %s", (pathname, language, path) => {
    expect(splitLanguage(pathname)).toEqual({ language, path })
  })

  it("round-trips every page in every language", () => {
    for (const { code } of LANGUAGES)
      for (const { path } of SOCIAL_PAGES)
        expect(splitLanguage(localizedPath(path, code))).toEqual({ language: code, path })
  })

  it("keeps links in the page's language", async () => {
    const html = await renderPage("/merge", "th")
    expect(html).toContain(th.tools.merge.title)
    expect(html).toContain('href="/th"')
    expect(html).toContain('href="/th/about"')
    expect(html).toContain('href="/th/split"')
    const internal = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)].map(([, href]) => href)
    expect(internal.length).toBeGreaterThan(5)
    for (const href of internal) expect(href).toMatch(/^\/th(?:\/|$)/)
  })

  it("labels each language version and links to the others", () => {
    const page = socialPage("/merge")
    const links = pageLinks(page, "th")
    expect(links[0]).toEqual({ rel: "canonical", href: "https://paperwork.tools/th/merge" })
    expect(links.filter(({ hreflang }) => hreflang)).toHaveLength(LANGUAGES.length + 1)
    expect(links).toContainEqual({
      rel: "alternate",
      hreflang: "x-default",
      href: "https://paperwork.tools/merge",
    })
    const tags = socialTags(page, "th", pageText(page, th))
    expect(tags).toContainEqual({ property: "og:locale", content: "th_TH" })
    expect(tags).toContainEqual({ property: "og:url", content: "https://paperwork.tools/th/merge" })
    expect(tags).toContainEqual({ property: "og:title", content: th.meta.merge.title })
    expect(pageLinks(NOT_FOUND_PAGE, "th")).toEqual([])
    expect(pageLinks(OPEN_PAGE, "en")).toEqual([])
  })

  it("takes English page text from the English strings", () => {
    for (const page of SOCIAL_PAGES) expect(pageText(page, en)).toEqual(pageText(page))
  })
})
