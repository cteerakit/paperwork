import { describe, expect, it } from "vitest"
import { renderPage } from "@/entry-static"
import { ARTICLES, findArticle, relatedArticles } from "@/content/articles"
import { COMPARISONS } from "@/content/comparisons"
import { GUIDES } from "@/content/guides"
import { LANDING } from "@/content/landing/en"
import { loadArticle } from "@/content/load"
import { DEFAULT_LANGUAGE, LANGUAGES, localizedPath } from "@/i18n/languages"
import en from "@/i18n/locales/en.json"
import { MESSAGES } from "@/i18n/messages"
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

  it("publishes guides and comparisons only in English", async () => {
    const path = "/guides/merge-pdf"
    const url = `https://paperwork.tools${path}`
    expect(await renderPage(path, "th")).not.toContain(findArticle(path)!.heading)
    expect(await renderPage("/merge", "th")).not.toContain("/guides")
    expect(socialPage(`${path}/`)).toMatchObject({ path })
    expect(socialPage(path, "th")).toBe(NOT_FOUND_PAGE)
    expect(findArticle(path, "th")).toBeUndefined()
    expect(pageLinks(socialPage(path), "en")).toEqual([
      { rel: "canonical", href: url },
      { rel: "alternate", hreflang: "en", href: url },
      { rel: "alternate", hreflang: "x-default", href: url },
    ])
  })

  it("publishes landing pages in every language", () => {
    expect(socialPage("/jpg-to-pdf", "th")).toMatchObject({ path: "/jpg-to-pdf" })
    const links = pageLinks(socialPage("/jpg-to-pdf", "th"), "th")
    expect(links[0]).toEqual({ rel: "canonical", href: "https://paperwork.tools/th/jpg-to-pdf" })
    expect(links).toHaveLength(LANGUAGES.length + 2)
  })

  it("links tools to their landing pages in the same language", async () => {
    const html = await renderPage("/compress", "th")
    expect(html).toContain('href="/th/compress-pdf-to-100kb"')
    expect(html).toContain(MESSAGES.th.landing.compress100kb.name)
  })

  it("switches language to the same landing page, or to the tool an English article covers", () => {
    expect(translatedPath("/jpg-to-pdf", "th")).toBe("/jpg-to-pdf")
    expect(translatedPath("/guides/images-to-pdf", "th")).toBe("/images-to-pdf")
    expect(translatedPath("/paperwork-vs-ilovepdf", "th")).toBe("/")
    expect(translatedPath("/jpg-to-pdf", "en")).toBe("/jpg-to-pdf")
    expect(translatedPath("/merge", "th")).toBe("/merge")
  })
})

/** Every string of an article's text, in order, by where it is. */
const strings = (value: unknown, at = ""): [string, string][] =>
  typeof value === "string"
    ? [[at, value]]
    : Object.entries(value as object).flatMap(([key, item]) => strings(item, `${at}.${key}`))

/** The numbers in a text, ignoring how a language groups thousands and spells small counts. */
const numbers = (text: string) =>
  (text.replace(/(?<=\d)[.,\s](?=\d{3}(?!\d))/g, "").match(/\d+/g) ?? []).filter((n) => +n > 10).sort()

describe.each(LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE))(
  "landing pages in %s",
  (language) => {
    const landing = ARTICLES.filter(({ kind }) => kind === "landing")

    it("have the structure and numbers of the English text", async () => {
      for (const article of landing) {
        const english = strings(await loadArticle(article))
        const translated = strings(await loadArticle(article, language))
        expect(translated.map(([at]) => at), article.path).toEqual(english.map(([at]) => at))
        translated.forEach(([at, text], index) => {
          const where = `${article.path}${at}`
          expect(text.trim(), where).not.toBe("")
          expect(text, where).not.toBe(english[index][1])
          expect(numbers(text), where).toEqual(numbers(english[index][1]))
        })
      }
    })

    it("name buttons and tools the way the app does", async () => {
      const labels = new Set(strings(MESSAGES[language]).map(([, text]) => text))
      // Steps quote what to choose; each quoted name has to be a label people can find.
      for (const article of landing)
        for (const item of (await loadArticle(article, language)).steps!.items)
          for (const [, label] of item.matchAll(/[“„‘«「]\s?(.+?)\s?[”“’»」]/g))
            if (!/^\d/.test(label)) expect(labels, `${article.path}: ${item}`).toContain(label)
    })

    it.each(landing)("render $path with valid links", async (article) => {
      const html = await renderPage(article.path, language)
      const { key } = article
      expect(html.match(/<h1\b/g)).toHaveLength(1)
      expect(html).toContain(MESSAGES[language].landing[key!].heading)
      const known = new Set(
        [...SOCIAL_PAGES, ...landing].map(({ path }) => localizedPath(path, language))
      )
      for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) expect(known).toContain(href)
    })
  }
)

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
