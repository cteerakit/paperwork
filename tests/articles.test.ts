import { describe, expect, it } from "vitest"
import { renderPage } from "@/entry-static"
import { ARTICLES, findArticle, relatedArticles } from "@/content/articles"
import { COMPARISONS } from "@/content/comparisons"
import { GUIDES } from "@/content/guides"
import { LANDING } from "@/content/landing"
import { loadArticle } from "@/content/load"
import en from "@/i18n/locales/en.json"
import {
  ARTICLE_PAGES,
  NOT_FOUND_PAGE,
  pageLinks,
  SOCIAL_PAGES,
  socialImage,
  socialPage,
} from "@/lib/social"
import { translatedPath } from "@/lib/routing"
import { TOOLS } from "@/tools/registry"

const paths = (kind: string) =>
  ARTICLES.filter((article) => article.kind === kind).map(({ path }) => path)

describe("articles", () => {
  it("has text for every article and no text without an article", () => {
    expect(Object.keys(LANDING).sort()).toEqual(paths("landing").sort())
    expect(Object.keys(COMPARISONS).sort()).toEqual(paths("comparison").sort())
    expect(Object.keys(GUIDES).sort()).toEqual(paths("guide").sort())
  })

  it("has a guide for every tool, covering every kind of device", () => {
    const guides = ARTICLES.filter(({ kind }) => kind === "guide")
    expect(guides.map(({ tool }) => tool).sort()).toEqual(TOOLS.map(({ id }) => id).sort())
    for (const [path, { steps, sections }] of Object.entries(GUIDES)) {
      expect(steps?.items.length, path).toBeGreaterThanOrEqual(3)
      expect(sections.map(({ title }) => title), path).toEqual(
        expect.arrayContaining(["On Windows", "On Mac", "On iPhone and iPad", "On Android"])
      )
    }
  })

  it("dates and sources every comparison", () => {
    for (const [path, { comparison }] of Object.entries(COMPARISONS)) {
      expect(comparison?.checked, path).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(comparison?.sources.length, path).toBeGreaterThan(0)
      for (const { url } of comparison!.sources) expect(url).toMatch(/^https:\/\//)
    }
  })

  it.each(ARTICLES)("renders $path with its text and valid links", async (article) => {
    const html = await renderPage(article.path)
    expect(html.match(/<h1\b/g)).toHaveLength(1)
    const known = new Set([...SOCIAL_PAGES, ...ARTICLE_PAGES].map(({ path }) => path))
    for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) expect(known).toContain(href)
    const { sections, faq } = await loadArticle(article)
    expect(html.match(/<h3\b/g)?.length ?? 0).toBe(faq.length)
    for (const { title } of sections) expect(html).toContain(title)
  })

  it("puts the tool on landing pages that have one", async () => {
    expect(await renderPage("/jpg-to-pdf")).toContain(en.seo.workspacePlaceholder)
    expect(await renderPage("/guides/images-to-pdf")).not.toContain(en.seo.workspacePlaceholder)
  })

  it("suggests other articles", () => {
    for (const article of ARTICLES) {
      const related = relatedArticles(article)
      expect(related).not.toContain(article)
      expect(new Set(related).size).toBe(related.length)
    }
  })

  it("exists only in English", async () => {
    expect(await renderPage("/jpg-to-pdf", "th")).not.toContain("Convert JPG to PDF")
    expect(await renderPage("/merge", "th")).not.toContain("/guides")
    expect(socialPage("/jpg-to-pdf/")).toMatchObject({ path: "/jpg-to-pdf" })
    expect(socialPage("/jpg-to-pdf", "th")).toBe(NOT_FOUND_PAGE)
    expect(findArticle("/th/jpg-to-pdf")).toBeUndefined()
    expect(pageLinks(socialPage("/jpg-to-pdf"), "en")).toEqual([
      { rel: "canonical", href: "https://paperwork.tools/jpg-to-pdf" },
      { rel: "alternate", hreflang: "en", href: "https://paperwork.tools/jpg-to-pdf" },
      { rel: "alternate", hreflang: "x-default", href: "https://paperwork.tools/jpg-to-pdf" },
    ])
  })

  it("switches language to the tool an article covers", () => {
    expect(translatedPath("/jpg-to-pdf", "th")).toBe("/images-to-pdf")
    expect(translatedPath("/offline-pdf-tools", "th")).toBe("/")
    expect(translatedPath("/jpg-to-pdf", "en")).toBe("/jpg-to-pdf")
    expect(translatedPath("/merge", "th")).toBe("/merge")
  })
})

describe("link preview images", () => {
  it("gives tools an image per language, articles their own, and other pages the shared one", () => {
    const url = (path: string, language: "en" | "th" = "en") =>
      socialImage(socialPage(path, language), language).url
    expect(url("/merge")).toBe("https://paperwork.tools/og/merge.png")
    expect(url("/merge", "th")).toBe("https://paperwork.tools/og/th/merge.png")
    expect(url("/guides/merge-pdf")).toBe("https://paperwork.tools/og/guides/merge-pdf.png")
    expect(url("/about", "th")).toBe("https://paperwork.tools/og.png")
  })
})
