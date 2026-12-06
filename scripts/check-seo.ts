import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import {
  LANGUAGES,
  localizedPath,
  type LanguageCode,
} from "../src/i18n/languages.ts"
import {
  pageText,
  pageUrl,
  SOCIAL_PAGES,
  SITE_URL,
  structuredData,
  translator,
} from "../src/lib/social.ts"
import { isGuideTool, toolGuide } from "../src/lib/toolGuide.ts"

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

for (const { code: language } of LANGUAGES) {
  const paths = new Set(
    SOCIAL_PAGES.map(({ path }) => localizedPath(path, language))
  )
  for (const page of SOCIAL_PAGES) {
    const url = localizedPath(page.path, language)
    const html = await readFile(
      resolve(directory, url === "/" ? "index.html" : `${url.slice(1)}/index.html`),
      "utf8"
    )
    const text = pageText(page, MESSAGES[language])
    assert.ok(html.includes(`<html lang="${language}">`), `${url}: html lang`)
    assert.equal(html.match(/<h1\b/g)?.length, 1, `${url}: one primary heading`)
    assert.equal(html.match(/<title>/g)?.length, 1, `${url}: one title`)
    assert.ok(
      html.includes(`<title>${escapeHtml(text.title)}</title>`),
      `${url}: correct title`
    )
    assert.ok(
      html.includes(`name="description" content="${escapeHtml(text.description)}"`),
      `${url}: correct description`
    )
    assert.ok(
      html.includes(`<link rel="canonical" href="${pageUrl(page, language)}" />`),
      `${url}: canonical URL`
    )
    for (const { code, hreflang } of LANGUAGES) {
      assert.ok(
        html.includes(
          `<link rel="alternate" hreflang="${hreflang}" href="${pageUrl(page, code)}" />`
        ),
        `${url}: ${hreflang} alternate`
      )
    }
    assert.ok(
      html.includes(
        `<link rel="alternate" hreflang="x-default" href="${pageUrl(page, "en")}" />`
      ),
      `${url}: x-default alternate`
    )
    assert.ok(
      html.includes('name="robots" content="index, follow"'),
      `${url}: indexable`
    )
    assert.ok(!html.includes('<div id="root"></div>'), `${url}: nonempty content`)
    assert.ok(!html.includes("seo.tools."), `${url}: translated content`)
    const t = translator(MESSAGES[language]!)
    const jsonLd = html.match(
      /<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s
    )?.[1]
    assert.ok(jsonLd, `${url}: structured data exists`)
    const data = JSON.parse(jsonLd)
    assert.deepEqual(data, structuredData(page, language, t), `${url}: valid structured data`)
    const types = data["@graph"].flatMap((node: { "@type": string | string[] }) => node["@type"])
    if (page.path !== "/") assert.ok(types.includes("BreadcrumbList"), `${url}: breadcrumb`)
    if (isGuideTool(page.key)) {
      for (const type of ["FAQPage", "HowTo"])
        assert.ok(types.includes(type), `${url}: ${type} structured data`)
      // Structured data must describe what visitors can read on the page.
      const { steps, faq } = toolGuide(page.key, t)
      assert.ok(faq.length >= 3, `${url}: enough questions`)
      for (const text of [...steps, ...faq.flatMap(({ question, answer }) => [question, answer])])
        assert.ok(html.includes(escapeHtml(text)), `${url}: shows "${text}"`)
    }
    for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      if (href.startsWith("/"))
        assert.ok(paths.has(href), `${url}: internal link ${href} stays in ${language}`)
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
    SOCIAL_PAGES.map((page) => pageUrl(page, code))
  ).sort()
)
const robots = await readFile(resolve(directory, "robots.txt"), "utf8")
assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
assert.ok(robots.includes("Allow: /"))
console.log(
  `Verified ${SOCIAL_PAGES.length} public pages in ${LANGUAGES.length} languages, 404.html, sitemap.xml, and robots.txt.`
)
