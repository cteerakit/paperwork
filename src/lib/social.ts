import en from "../i18n/locales/en.json" with { type: "json" }
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  localizedPath,
  type LanguageCode,
} from "../i18n/languages.ts"

export const SITE_URL = "https://paperwork.tools"
export const SOCIAL_IMAGE = `${SITE_URL}/og.png`
export const SOCIAL_IMAGE_ALT =
  "Paperwork — Everyday PDF tools. No sign-up. Your files stay on your device."

type MetaKey = keyof typeof en.meta

/** Paths the routes know, with the key of their title and description under "meta" in each locale. */
function page(path: string, key: MetaKey) {
  return { path, key, ...en.meta[key] }
}

export type PublicPage = ReturnType<typeof page>

/** A page's title and description in one language. */
export interface PageText {
  title: string
  description: string
}

export const SOCIAL_PAGES: PublicPage[] = [
  page("/", "home"),
  page("/pricing", "pricing"),
  page("/about", "about"),
  page("/changelog", "changelog"),
  page("/privacy", "privacy"),
  page("/merge", "merge"),
  page("/split", "split"),
  page("/compress", "compress"),
  page("/sign", "sign"),
  page("/annotate", "annotate"),
  page("/organize", "organize"),
  page("/unlock-protect", "security"),
  page("/redact", "redact"),
  page("/watermark", "watermark"),
  page("/page-numbers", "pageNumbers"),
  page("/pdf-to-images", "toImages"),
  page("/images-to-pdf", "fromImages"),
]

export const NOT_FOUND_PAGE = page("/404", "notFound")

/** Where PDFs opened with or shared to the installed app land. A real page, but not for search. */
export const OPEN_PAGE = page("/open", "open")

/** Whether search engines should index the page; the 404 and /open pages are left out. */
export const isIndexable = (page: PublicPage) =>
  page !== NOT_FOUND_PAGE && page !== OPEN_PAGE

/** The page's text in a language, from that language's strings; English when a string is missing. */
export function pageText(
  page: PublicPage,
  messages?: { meta?: Partial<Record<MetaKey, Partial<PageText>>> }
): PageText {
  const own = messages?.meta?.[page.key]
  return {
    title: own?.title || page.title,
    description: own?.description || page.description,
  }
}

export const pageUrl = (page: PublicPage, language: LanguageCode) =>
  `${SITE_URL}${localizedPath(page.path, language)}`

/** The canonical URL and the other language versions of a page, for <link> tags. */
export function pageLinks(
  page: PublicPage,
  language: LanguageCode
): { rel: string; href: string; hreflang?: string }[] {
  if (!isIndexable(page)) return []
  return [
    { rel: "canonical", href: pageUrl(page, language) },
    ...LANGUAGES.map(({ code, hreflang }) => ({
      rel: "alternate",
      hreflang,
      href: pageUrl(page, code),
    })),
    {
      rel: "alternate",
      hreflang: "x-default",
      href: pageUrl(page, DEFAULT_LANGUAGE),
    },
  ]
}

/** WebSite gives Google the site name shown above search results; WebApplication describes the app. */
export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Paperwork",
      alternateName: ["paperwork.tools", "Paperwork PDF tools"],
      url: `${SITE_URL}/`,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#application`,
      name: "Paperwork",
      url: `${SITE_URL}/`,
      description: SOCIAL_PAGES[0].description,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript and a modern web browser.",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
}

export const applicationJsonLd = () =>
  JSON.stringify(STRUCTURED_DATA).replaceAll("<", "\\u003c")

export function socialPage(pathname: string) {
  return (
    [...SOCIAL_PAGES, OPEN_PAGE].find(
      (page) => page.path === (pathname.replace(/\/+$/, "") || "/")
    ) ?? NOT_FOUND_PAGE
  )
}

export function socialTags(
  page: PublicPage,
  language: LanguageCode = DEFAULT_LANGUAGE,
  text: PageText = page
): (
  { name: string; content: string } | { property: string; content: string }
)[] {
  const url = pageUrl(page, language)
  const locale =
    LANGUAGES.find(({ code }) => code === language)?.locale ?? "en_US"
  return [
    { name: "description", content: text.description },
    {
      name: "robots",
      content: isIndexable(page) ? "index, follow" : "noindex, follow",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Paperwork" },
    { property: "og:locale", content: locale },
    { property: "og:title", content: text.title },
    { property: "og:description", content: text.description },
    { property: "og:url", content: url },
    { property: "og:image", content: SOCIAL_IMAGE },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: SOCIAL_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: text.title },
    { name: "twitter:description", content: text.description },
    { name: "twitter:image", content: SOCIAL_IMAGE },
    { name: "twitter:image:alt", content: SOCIAL_IMAGE_ALT },
  ]
}
