import { describe, expect, it } from "vitest"
import { renderPage } from "@/entry-static"
import en from "@/i18n/locales/en.json"
import th from "@/i18n/locales/th.json"
import { MESSAGES } from "@/i18n/messages"
import { LANGUAGES, localizedPath, splitLanguage } from "@/i18n/languages"
import {
  NOT_FOUND_PAGE,
  OPEN_PAGE,
  pageLinks,
  pageText,
  SOCIAL_PAGES,
  socialPage,
  socialTags,
  structuredData,
  translator,
} from "@/lib/social"
import { RELATED_TOOLS } from "@/components/RelatedTools"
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

  // How React writes text into HTML.
  const escaped = (text: string) =>
    text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#x27;")

  describe.each(LANGUAGES.map(({ code }) => code))("in %s", (language) => {
    const messages = MESSAGES[language]

    it.each(TOOLS)("shows the guide and questions for $id", async ({ id, path }) => {
      const html = await renderPage(path, language)
      expect(html).toContain(escaped(messages.tools[id].title))
      expect(html).toContain(escaped(messages.seo.faqTitle))
      const { faq, ...guide } = messages.seo.tools[id]
      for (const text of [...Object.values(guide), ...Object.values(faq)])
        expect(html).toContain(escaped(text))
      expect(html).toContain(escaped(messages.seo.privacyTitle))
      expect(html.match(/<li><a /g)?.length).toBe(RELATED_TOOLS[id].length)
    })

    it.each(TOOLS)("emits valid structured data for $id", ({ path, id }) => {
      const page = SOCIAL_PAGES.find((page) => page.path === path)!
      const graph = structuredData(page, language, translator(messages))["@graph"]
      const hreflang = LANGUAGES.find(({ code }) => code === language)!.hreflang
      const faqPage = graph.find((node) => [node["@type"]].flat().includes("FAQPage"))
      const own = messages.seo.tools[id].faq
      expect(faqPage).toMatchObject({
        inLanguage: hreflang,
        mainEntity: [1, 2, 3, 4].map((n) => ({
          "@type": "Question",
          name: own[`q${n}` as keyof typeof own],
          acceptedAnswer: { "@type": "Answer", text: own[`a${n}` as keyof typeof own] },
        })),
      })
      const app = graph.find(
        (node) =>
          node["@type"] === "WebApplication" &&
          String(node["@id"]).endsWith(`${localizedPath(path, language)}#application`)
      )
      expect(app).toMatchObject({
        name: messages.tools[id].title,
        description: messages.meta[id].description,
        inLanguage: hreflang,
        applicationCategory: "UtilitiesApplication",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      })
      const howTo = graph.find((node) => node["@type"] === "HowTo")
      expect(howTo).toMatchObject({
        name: messages.tools[id].title,
        description: messages.meta[id].description,
        inLanguage: hreflang,
        step: [1, 2, 3].map((position) => ({
          "@type": "HowToStep",
          position,
          text: messages.seo.tools[id][`step${position}` as "step1" | "step2" | "step3"],
        })),
      })
      const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList")
      expect(breadcrumb).toMatchObject({
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Paperwork" },
          { "@type": "ListItem", position: 2, name: messages.tools[id].title },
        ],
      })
    })
  })

  it("renders a missing page instead of the home page", async () => {
    const html = await renderPage("/does-not-exist")
    expect(html).toContain(en.seo.notFoundTitle)
    expect(html).not.toContain(en.home.title)
  })

  it("keeps the related-tool graph connected without self-links", () => {
    const incoming = new Map(TOOLS.map(({ id }) => [id, 0]))
    for (const { id } of TOOLS) {
      const links = RELATED_TOOLS[id]
      expect(links.length).toBeGreaterThanOrEqual(3)
      expect(new Set(links).size).toBe(links.length)
      expect(links).not.toContain(id)
      for (const target of links) incoming.set(target, (incoming.get(target) ?? 0) + 1)
    }
    for (const [id, count] of incoming) {
      expect(count, `${id} should have incoming related-tool links`).toBeGreaterThanOrEqual(1)
    }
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
