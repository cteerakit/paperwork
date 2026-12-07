import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  localizedPath,
  type LanguageCode,
} from "../src/i18n/languages.ts"
import { loadArticle } from "../src/content/load.ts"
import {
  ARTICLE_PAGES,
  articleStructuredData,
  pageLanguages,
  pageText,
  pageUrl,
  SOCIAL_PAGES,
  SITE_URL,
  socialImage,
  structuredData,
  type PublicPage,
  translator,
} from "../src/lib/social.ts"
import { isGuideTool, toolGuide } from "../src/lib/toolGuide.ts"

const MIN_PAGE_WORDS = 50
const MIN_TOOL_WORDS = 150
const MIN_ARTICLE_WORDS = 250

const MESSAGES = Object.fromEntries(
  await Promise.all(
    LANGUAGES.map(async ({ code }) => [
      code,
      JSON.parse(
        await readFile(
          resolve(import.meta.dirname, `../src/i18n/locales/${code}.json`),
          "utf8"
        )
      ) as Parameters<typeof pageText>[1],
    ])
  )
) as Record<LanguageCode, Parameters<typeof pageText>[1]>

const directory = resolve(
  import.meta.dirname,
  "../.cloudflare/output/v0/workers/default/assets"
)

const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")

const decodeHtml = (text: string) =>
  text
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")

/** Counts visible words in <main>, using Intl.Segmenter so CJK and Thai are measured accurately. */
function visibleWordCount(html: string, locale: string): number {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html
  const text = decodeHtml(
    main
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim()
  const segmenter = new Intl.Segmenter(locale, { granularity: "word" })
  let words = 0
  for (const segment of segmenter.segment(text)) {
    if (segment.isWordLike) words++
  }
  return words
}

function extractHreflangLinks(html: string, url: string): Map<string, string> {
  const alternates = new Map<string, string>()
  for (const match of html.matchAll(
    /<link\b[^>]*\brel="alternate"[^>]*>/gi
  )) {
    const tag = match[0]
    const hreflang = tag.match(/\bhreflang="([^"]+)"/i)?.[1]
    const href = tag.match(/\bhref="([^"]+)"/i)?.[1]
    if (!hreflang) continue
    assert.ok(href, `${url}: hreflang="${hreflang}" is missing href`)
    assert.ok(
      !alternates.has(hreflang),
      `${url}: duplicate hreflang="${hreflang}"`
    )
    alternates.set(hreflang, href)
  }
  return alternates
}

/** Checks that the page names its link preview image and that the build drew it at the right size. */
async function checkImage(page: PublicPage, language: LanguageCode, html: string) {
  const { url } = socialImage(page, language)
  for (const tag of ['property="og:image"', 'name="twitter:image"'])
    assert.ok(html.includes(`<meta ${tag} content="${url}" />`), `${page.path}: ${tag} ${url}`)
  const png = await readFile(resolve(directory, url.slice(SITE_URL.length + 1)))
  assert.equal(png.toString("latin1", 1, 4), "PNG", `${url}: is a PNG`)
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `${url}: size`)
}

const hreflangGraph = new Map<
  string,
  { hreflang: string; alternates: Map<string, string> }
>()

const articlePagesIn = (language: LanguageCode) =>
  ARTICLE_PAGES.filter((page) => pageLanguages(page).some(({ code }) => code === language))

const TOOL_PAGES = SOCIAL_PAGES.filter((page) => isGuideTool(page.key))

for (const { code: language, hreflang } of LANGUAGES) {
  const paths = new Set(
    [
      ...SOCIAL_PAGES,
      ...articlePagesIn(language),
    ].map(({ path }) => localizedPath(path, language))
  )
  const toolPaths = new Set(
    TOOL_PAGES.map(({ path }) => localizedPath(path, language))
  )
  const incomingRelatedLinks = new Map<string, number>(
    [...toolPaths].map((path) => [path, 0])
  )
  const seenTitles = new Map<string, string>()
  const seenDescriptions = new Map<string, string>()

  for (const page of SOCIAL_PAGES) {
    const url = localizedPath(page.path, language)
    const canonical = pageUrl(page, language)
    const homeUrl = pageUrl(SOCIAL_PAGES[0], language)
    const html = await readFile(
      resolve(
        directory,
        url === "/" ? "index.html" : `${url.slice(1)}/index.html`
      ),
      "utf8"
    )
    const text = pageText(page, MESSAGES[language])
    await checkImage(page, language, html)

    assert.ok(html.includes(`<html lang="${language}">`), `${url}: html lang`)
    assert.equal(html.match(/<h1\b/g)?.length, 1, `${url}: one primary heading`)
    assert.equal(html.match(/<title>/g)?.length, 1, `${url}: one title`)

    const titleMatch = html.match(/<title>(.*?)<\/title>/s)?.[1]
    assert.equal(titleMatch, escapeHtml(text.title), `${url}: correct title`)
    const normalizedTitle = decodeHtml(titleMatch).trim().toLowerCase()
    assert.ok(normalizedTitle.length > 0, `${url}: non-empty title`)
    assert.ok(
      !seenTitles.has(normalizedTitle),
      `${url}: duplicate title "${decodeHtml(titleMatch)}" also used by ${seenTitles.get(normalizedTitle)}`
    )
    seenTitles.set(normalizedTitle, url)

    const descMatch = html.match(
      /<meta\s+name="description"\s+content="([^"]*)"/
    )?.[1]
    assert.equal(
      descMatch,
      escapeHtml(text.description),
      `${url}: correct description`
    )
    const normalizedDesc = decodeHtml(descMatch).trim().toLowerCase()
    assert.ok(normalizedDesc.length > 0, `${url}: non-empty description`)
    assert.ok(
      !seenDescriptions.has(normalizedDesc),
      `${url}: duplicate description also used by ${seenDescriptions.get(normalizedDesc)}`
    )
    seenDescriptions.set(normalizedDesc, url)

    assert.ok(
      html.includes(`<link rel="canonical" href="${canonical}" />`),
      `${url}: canonical URL`
    )

    const alternates = extractHreflangLinks(html, url)
    assert.equal(
      alternates.get(hreflang),
      canonical,
      `${url}: self-referencing hreflang="${hreflang}"`
    )
    for (const { code, hreflang: altLang } of LANGUAGES) {
      assert.equal(
        alternates.get(altLang),
        pageUrl(page, code),
        `${url}: ${altLang} alternate`
      )
    }
    assert.equal(
      alternates.get("x-default"),
      pageUrl(page, DEFAULT_LANGUAGE),
      `${url}: x-default alternate`
    )
    assert.equal(
      alternates.size,
      LANGUAGES.length + 1,
      `${url}: exact hreflang count`
    )
    hreflangGraph.set(canonical, { hreflang, alternates })

    assert.ok(
      html.includes('name="robots" content="index, follow"'),
      `${url}: indexable`
    )
    assert.ok(
      !html.includes('<div id="root"></div>'),
      `${url}: nonempty content`
    )
    assert.ok(!html.includes("seo.tools."), `${url}: translated content`)

    const words = visibleWordCount(html, hreflang)
    const minWords = isGuideTool(page.key) ? MIN_TOOL_WORDS : MIN_PAGE_WORDS
    assert.ok(
      words >= minWords,
      `${url}: thin page (${words} words < ${minWords})`
    )

    const t = translator(MESSAGES[language]!)
    const jsonLd = html.match(
      /<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s
    )?.[1]
    assert.ok(jsonLd, `${url}: structured data exists`)
    const data = JSON.parse(jsonLd) as { "@graph": Record<string, unknown>[] }
    assert.deepEqual(
      data,
      structuredData(page, language, t),
      `${url}: valid structured data`
    )
    const graph = data["@graph"] as Record<string, unknown>[]
    const hasType = (node: Record<string, unknown>, type: string) =>
      [node["@type"]].flat().includes(type)

    if (page.path !== "/") {
      const breadcrumb = graph.find((node) => hasType(node, "BreadcrumbList"))
      assert.ok(breadcrumb, `${url}: BreadcrumbList structured data`)
      const items = breadcrumb.itemListElement as {
        "@type": string
        position: number
        name: string
        item: string
      }[]
      assert.equal(items.length, 2, `${url}: BreadcrumbList has 2 items`)
      assert.equal(items[0].position, 1, `${url}: breadcrumb 1 position`)
      assert.equal(items[0].item, homeUrl, `${url}: breadcrumb 1 URL`)
      assert.equal(items[1].position, 2, `${url}: breadcrumb 2 position`)
      assert.equal(items[1].item, canonical, `${url}: breadcrumb 2 URL`)
      assert.ok(items[1].name.trim().length > 0, `${url}: breadcrumb 2 name`)
    }

    if (isGuideTool(page.key)) {
      const app = graph.find(
        (node) =>
          (hasType(node, "WebApplication") ||
            hasType(node, "SoftwareApplication")) &&
          node["@id"] === `${canonical}#application`
      )
      assert.ok(app, `${url}: WebApplication/SoftwareApplication structured data`)
      assert.equal(app.url, canonical, `${url}: app url`)
      assert.equal(app.inLanguage, hreflang, `${url}: app inLanguage`)
      assert.equal(
        app.isAccessibleForFree,
        true,
        `${url}: app isAccessibleForFree`
      )
      assert.ok(app.applicationCategory, `${url}: app applicationCategory`)
      assert.ok(app.operatingSystem, `${url}: app operatingSystem`)
      assert.deepEqual(
        app.offers,
        { "@type": "Offer", price: "0", priceCurrency: "USD" },
        `${url}: app offers`
      )

      const faqNode = graph.find((node) => hasType(node, "FAQPage"))
      assert.ok(faqNode, `${url}: FAQPage structured data`)
      assert.equal(faqNode.inLanguage, hreflang, `${url}: FAQPage inLanguage`)
      const mainEntity = faqNode.mainEntity as {
        "@type": string
        name: string
        acceptedAnswer: { "@type": string; text: string }
      }[]
      assert.ok(mainEntity.length >= 3, `${url}: enough FAQPage questions`)

      const howToNode = graph.find((node) => hasType(node, "HowTo"))
      assert.ok(howToNode, `${url}: HowTo structured data`)
      assert.equal(howToNode.inLanguage, hreflang, `${url}: HowTo inLanguage`)
      assert.ok(
        typeof howToNode.description === "string" &&
          howToNode.description.trim().length > 0,
        `${url}: HowTo description`
      )
      const howToSteps = howToNode.step as {
        "@type": string
        position: number
        text: string
      }[]
      assert.ok(howToSteps.length >= 3, `${url}: enough HowTo steps`)
      howToSteps.forEach((step, index) => {
        assert.equal(step.position, index + 1, `${url}: HowTo step position`)
        assert.ok(step.text.trim().length > 0, `${url}: HowTo step text`)
      })

      // Structured data must describe what visitors can read on the page.
      const { steps, faq } = toolGuide(page.key, t)
      assert.ok(faq.length >= 3, `${url}: enough questions`)
      for (const value of [
        ...steps,
        ...faq.flatMap(({ question, answer }) => [question, answer]),
      ]) {
        assert.ok(html.includes(escapeHtml(value)), `${url}: shows "${value}"`)
      }

      // Related tools internal linking block.
      const relatedNav = html.match(
        new RegExp(
          `<nav\\b[^>]*aria-label="${escapeHtml(t("seo.related")).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*>([\\s\\S]*?)</nav>`
        )
      )?.[1]
      assert.ok(relatedNav, `${url}: related tools nav exists`)
      const relatedLinks = [
        ...relatedNav.matchAll(/<a\b[^>]*href="([^"]+)"/g),
      ].map(([, href]) => href)
      assert.ok(
        relatedLinks.length >= 3,
        `${url}: at least 3 related-tool links (found ${relatedLinks.length})`
      )
      assert.equal(
        new Set(relatedLinks).size,
        relatedLinks.length,
        `${url}: unique related-tool links`
      )
      for (const href of relatedLinks) {
        assert.notEqual(href, url, `${url}: related tool must not link to self`)
        assert.ok(
          toolPaths.has(href),
          `${url}: related link ${href} targets a ${language} tool page`
        )
        incomingRelatedLinks.set(href, (incomingRelatedLinks.get(href) ?? 0) + 1)
      }
    }

    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      if (href.startsWith("/")) {
        assert.ok(
          paths.has(href),
          `${url}: internal link ${href} stays in ${language}`
        )
      }
    }
  }

  for (const [toolUrl, count] of incomingRelatedLinks) {
    assert.ok(
      count >= 1,
      `${toolUrl}: tool page has no incoming related-tool links`
    )
  }
}

// Landing pages exist in every language; the other articles only in English.
for (const { code: language, hreflang } of LANGUAGES) {
  const t = translator(MESSAGES[language]!)
  const articles = articlePagesIn(language)
  const pages = [...SOCIAL_PAGES, ...articles]
  const paths = new Set(pages.map(({ path }) => localizedPath(path, language)))
  const articleLinks = new Set<string>()
  for (const page of articles) {
    const { article } = page
    const url = localizedPath(page.path, language)
    const canonical = pageUrl(page, language)
    const { title, description } = pageText(page, MESSAGES[language])
    const html = await readFile(resolve(directory, `${url.slice(1)}/index.html`), "utf8")
    const body = await loadArticle(article, language)
    await checkImage(page, language, html)
    assert.ok(html.includes(`<html lang="${language}">`), `${url}: html lang`)
    assert.equal(html.match(/<h1\b/g)?.length, 1, `${url}: one primary heading`)
    assert.equal(html.match(/<title>(.*?)<\/title>/s)?.[1], escapeHtml(title), `${url}: title`)
    assert.ok(
      html.includes(`<meta name="description" content="${escapeHtml(description)}" />`),
      `${url}: description`
    )
    assert.ok(
      html.includes(`<link rel="canonical" href="${canonical}" />`),
      `${url}: canonical URL`
    )
    const alternates = extractHreflangLinks(html, url)
    assert.deepEqual(
      [...alternates],
      [
        ...pageLanguages(page).map((other) => [other.hreflang, pageUrl(page, other.code)]),
        ["x-default", pageUrl(page, DEFAULT_LANGUAGE)],
      ],
      `${url}: an alternate for each of its languages`
    )
    hreflangGraph.set(canonical, { hreflang, alternates })
    assert.ok(html.includes('name="robots" content="index, follow"'), `${url}: indexable`)
    const words = visibleWordCount(html, hreflang)
    const minWords = article.kind === "hub" ? MIN_PAGE_WORDS : MIN_ARTICLE_WORDS
    assert.ok(words >= minWords, `${url}: thin page (${words} words < ${minWords})`)

    const jsonLd = html.match(
      /<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s
    )?.[1]
    assert.ok(jsonLd, `${url}: structured data exists`)
    assert.deepEqual(
      JSON.parse(jsonLd),
      articleStructuredData(page, language, body, t),
      `${url}: valid structured data`
    )
    // Structured data must describe what visitors can read on the page.
    const visible = decodeHtml(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)![1])
    for (const value of [
      ...(body.steps?.items ?? []),
      ...body.faq.flatMap(({ question, answer }) => [question, answer]),
    ])
      assert.ok(visible.includes(value), `${url}: shows "${value}"`)

    for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
      assert.ok(paths.has(href), `${url}: internal link ${href} stays in ${language}`)
      if (href !== url) articleLinks.add(href)
    }
  }
  for (const { path } of articles) {
    const url = localizedPath(path, language)
    assert.ok(articleLinks.has(url), `${url}: linked from another article`)
  }
  const texts = pages.map((page) => pageText(page, MESSAGES[language]))
  for (const field of ["title", "description"] as const)
    assert.equal(
      new Set(texts.map((text) => text[field])).size,
      pages.length,
      `${language} pages: unique ${field}`
    )
}

// Verify reciprocal hreflang pairs across every built page.
for (const [sourceUrl, { hreflang: sourceLang, alternates }] of hreflangGraph) {
  for (const [targetLang, targetUrl] of alternates) {
    const target = hreflangGraph.get(targetUrl)
    assert.ok(
      target,
      `${sourceUrl}: hreflang="${targetLang}" points to missing page ${targetUrl}`
    )
    if (targetLang === "x-default") continue
    assert.equal(
      target.hreflang,
      targetLang,
      `${sourceUrl}: hreflang="${targetLang}" target ${targetUrl} has hreflang="${target.hreflang}"`
    )
    assert.equal(
      target.alternates.get(sourceLang),
      sourceUrl,
      `${sourceUrl}: missing reciprocal hreflang="${sourceLang}" on ${targetUrl}`
    )
    assert.equal(
      target.alternates.size,
      alternates.size,
      `${sourceUrl}: hreflang cluster size mismatch with ${targetUrl}`
    )
    for (const [lang, href] of alternates) {
      assert.equal(
        target.alternates.get(lang),
        href,
        `${sourceUrl}: hreflang="${lang}" mismatch between ${sourceUrl} and ${targetUrl}`
      )
    }
  }
}

const missing = await readFile(resolve(directory, "404.html"), "utf8")
assert.ok(missing.includes('name="robots" content="noindex, follow"'))
assert.ok(!missing.includes('rel="canonical"'))
assert.ok(!missing.includes('hreflang="'))
assert.ok(!missing.includes('id="structured-data"'))
assert.equal(missing.match(/<h1\b/g)?.length, 1)

const sitemap = await readFile(resolve(directory, "sitemap.xml"), "utf8")
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort(),
  LANGUAGES.flatMap(({ code }) =>
    [...SOCIAL_PAGES, ...articlePagesIn(code)].map((page) => pageUrl(page, code))
  ).sort()
)
const robots = await readFile(resolve(directory, "robots.txt"), "utf8")
assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
assert.ok(robots.includes("Allow: /"))
console.log(
  `Verified ${SOCIAL_PAGES.length} public pages in ${LANGUAGES.length} languages and ${ARTICLE_PAGES.length} articles, ${ARTICLE_PAGES.filter(({ article }) => article.key).length} of them in every language (structured data, link preview images, reciprocal hreflang pairs, unique titles, content depth, related tools), 404.html, sitemap.xml, and robots.txt.`
)
