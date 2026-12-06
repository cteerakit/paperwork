import { resolve } from "node:path"
import { createServer, type Plugin } from "vite"
import en from "../src/i18n/locales/en.json" with { type: "json" }
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  localizedPath,
  type LanguageCode,
} from "../src/i18n/languages.ts"
import {
  isIndexable,
  NOT_FOUND_PAGE,
  OPEN_PAGE,
  pageLinks,
  pageText,
  pageUrl,
  SITE_URL,
  SOCIAL_PAGES,
  socialPage,
  socialTags,
  structuredDataJson,
  translator,
} from "../src/lib/social.ts"

type Messages = Parameters<typeof pageText>[1]

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")

/** The <head> tags of an app path in a language. */
export function metadata(
  path: string,
  language: LanguageCode = DEFAULT_LANGUAGE,
  messages: Messages = en
) {
  const page = socialPage(path)
  const text = pageText(page, messages)
  return [
    `<title>${escapeHtml(text.title)}</title>`,
    ...pageLinks(page, language).map(
      ({ rel, href, hreflang }) =>
        `<link rel="${rel}"${hreflang ? ` hreflang="${hreflang}"` : ""} href="${href}" />`
    ),
    ...(isIndexable(page)
      ? [
          `<script id="structured-data" type="application/ld+json">${structuredDataJson(page, language, translator(messages))}</script>`,
        ]
      : []),
    ...socialTags(page, language, text).map(
      (tag) =>
        `<meta ${"property" in tag ? `property="${tag.property}"` : `name="${tag.name}"`} content="${escapeHtml(tag.content)}" />`
    ),
  ].join("\n    ")
}

/** Where a page's HTML is written: "/" → index.html, "/th/merge" → th/merge/index.html. */
const fileName = (url: string) =>
  url === "/" ? "index.html" : `${url.slice(1)}/index.html`

export function socialMetadata(): Plugin {
  return {
    name: "paperwork-social-metadata",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler: (html) =>
        html.replace("<!-- social-metadata -->", metadata("/")),
    },
    generateBundle: {
      order: "post",
      async handler(_options, bundle) {
        const index = bundle["index.html"]
        if (
          !index ||
          index.type !== "asset" ||
          typeof index.source !== "string"
        )
          return
        const template = index.source
        if (!template.includes('<div id="root"></div>')) {
          this.error("The static page template is missing its empty app root.")
        }
        if (!template.includes('<html lang="en">')) {
          this.error("The static page template is missing its html lang.")
        }
        const server = await createServer({
          configFile: false,
          root: resolve(import.meta.dirname, ".."),
          resolve: { alias: { "@": resolve(import.meta.dirname, "../src") } },
          // Prerendered pages are the website, never the native app (see vite.config.ts).
          define: { __NATIVE_APP__: "false" },
          esbuild: { jsx: "automatic" },
          server: { middlewareMode: true, watch: null },
          appType: "custom",
        })
        let messages = {} as Record<LanguageCode, Messages>
        const render = async (
          path: string,
          language: LanguageCode,
          content: unknown
        ) => {
          if (typeof content !== "string")
            this.error("Static page rendering did not produce HTML.")
          return template
            .replace('<html lang="en">', `<html lang="${language}">`)
            .replace(metadata("/"), metadata(path, language, messages[language]))
            .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
        }
        try {
          const { renderPage, MESSAGES } = await server.ssrLoadModule(
            "/src/entry-static.tsx"
          )
          if (typeof renderPage !== "function")
            this.error("Missing static page renderer.")
          for (const { code } of LANGUAGES)
            if (!MESSAGES?.[code]) this.error(`Missing strings for ${code}.`)
          messages = MESSAGES
          for (const { code: language } of LANGUAGES) {
            for (const page of [...SOCIAL_PAGES, OPEN_PAGE]) {
              // The open page depends on files only the browser has, so it ships as an empty shell.
              const content: unknown =
                page === OPEN_PAGE ? "" : await renderPage(page.path, language)
              const source = await render(page.path, language, content)
              const url = localizedPath(page.path, language)
              if (url === "/") index.source = source
              else this.emitFile({ type: "asset", fileName: fileName(url), source })
            }
          }
          // One 404 page serves every unknown URL; the app then shows it in the visitor's language.
          this.emitFile({
            type: "asset",
            fileName: "404.html",
            source: await render(
              NOT_FOUND_PAGE.path,
              DEFAULT_LANGUAGE,
              await renderPage(NOT_FOUND_PAGE.path)
            ),
          })
        } finally {
          await server.close()
        }
        const urls = LANGUAGES.flatMap(({ code }) =>
          SOCIAL_PAGES.map((page) => pageUrl(page, code))
        )
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`,
        })
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        })
      },
    },
  }
}
