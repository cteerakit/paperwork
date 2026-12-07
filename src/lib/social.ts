import en from "../i18n/locales/en.json" with { type: "json" }
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  localizedPath,
  type LanguageCode,
} from "../i18n/languages.ts"
import {
  articleLabels,
  ARTICLES,
  HUB_PATH,
  isPublishedIn,
  type ArticleBody,
  type ArticleInfo,
} from "../content/articles.ts"
import { isGuideTool, toolGuide, type Translate } from "./toolGuide.ts"

export const SITE_URL = "https://paperwork.tools"
export const SOCIAL_IMAGE = `${SITE_URL}/og.png`
export const SOCIAL_IMAGE_ALT =
  "Paperwork — Everyday PDF tools. No sign-up. Your files stay on your device."

type MetaKey = keyof typeof en.meta

/** Paths the routes know, with the key of their title and description under "meta" in each locale. */
function page(path: string, key: MetaKey) {
  return { path, key, ...en.meta[key] }
}

/** A page that exists in every language. */
export type TranslatedPage = ReturnType<typeof page>

/** A page from src/content: a landing page or guide in every language, or an English-only article. */
export interface ArticlePage extends PageText {
  path: string
  key?: undefined
  article: ArticleInfo
}

export type PublicPage = TranslatedPage | ArticlePage

/** A page's title and description in one language. */
export interface PageText {
  title: string
  description: string
}

/** The app's own pages, which exist in every language. */
export const SOCIAL_PAGES: TranslatedPage[] = [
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
  page("/rotate", "rotate"),
  page("/delete-pages", "deletePages"),
  page("/extract-pages", "extractPages"),
  page("/unlock", "unlock"),
  page("/protect", "protect"),
  page("/remove-metadata", "removeMetadata"),
  page("/redact", "redact"),
  page("/watermark", "watermark"),
  page("/page-numbers", "pageNumbers"),
  page("/pdf-to-images", "toImages"),
  page("/images-to-pdf", "fromImages"),
]

/** The pages from src/content, with their English text. `pageLanguages` says where each exists. */
export const ARTICLE_PAGES: ArticlePage[] = ARTICLES.map((article) => ({
  path: article.path,
  title: article.title,
  description: article.description,
  article,
}))

/** The languages a page is published in. */
export const pageLanguages = (page: PublicPage) =>
  LANGUAGES.filter(
    ({ code }) => !("article" in page) || isPublishedIn(page.article, code)
  )

export const NOT_FOUND_PAGE = page("/404", "notFound")

/** Where PDFs opened with or shared to the installed app land. A real page, but not for search. */
export const OPEN_PAGE = page("/open", "open")

/** Whether search engines should index the page; the 404 and /open pages are left out. */
export const isIndexable = (page: PublicPage) =>
  page !== NOT_FOUND_PAGE && page !== OPEN_PAGE

/** The page's text in a language, from that language's strings; English when a string is missing. */
export function pageText(
  page: PublicPage,
  messages: object = {}
): PageText {
  const t = translator(messages)
  if ("article" in page) {
    const { title, description } = articleLabels(page.article, t)
    return { title, description }
  }
  return {
    title: t(`meta.${page.key}.title`),
    description: t(`meta.${page.key}.description`),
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
    ...pageLanguages(page).map(({ code, hreflang }) => ({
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

/** Finds a string in a language's strings, falling back to English. Fails when English lacks it too. */
export function translator(messages: object): Translate {
  const find = (tree: unknown, key: string) =>
    key
      .split(".")
      .reduce<unknown>(
        (node, part) =>
          node && typeof node === "object"
            ? (node as Record<string, unknown>)[part]
            : undefined,
        tree
      )
  return (key) => {
    for (const tree of [messages, en]) {
      const text = find(tree, key)
      if (typeof text === "string" && text) return text
    }
    throw new Error(`Missing string: ${key}`)
  }
}

/** What every web app here shares: it runs in the browser, for free. */
const APPLICATION = {
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript and a modern web browser.",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

/** The nodes every page has: the site and the app. */
const siteNodes = (t: Translate) => [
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
    description: t("meta.home.description"),
    ...APPLICATION,
  },
]

const breadcrumbs = (url: string, items: { name: string; item: string }[]) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    ...item,
  })),
})

const questions = (faq: { question: string; answer: string }[]) =>
  faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }))

const howToSteps = (steps: string[]) =>
  steps.map((text, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    text,
  }))

/** An article's schema.org graph: its questions, and its steps when it has them. */
export function articleStructuredData(
  page: ArticlePage,
  language: LanguageCode,
  body: ArticleBody,
  t: Translate
) {
  const { article } = page
  const { title, description, name } = articleLabels(article, t)
  const url = pageUrl(page, language)
  const inLanguage = LANGUAGES.find(({ code }) => code === language)!.hreflang
  const pageType = article.kind === "hub" ? "CollectionPage" : "WebPage"
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...siteNodes(t),
      {
        "@type": body.faq.length ? [pageType, "FAQPage"] : pageType,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(body.comparison && { dateModified: body.comparison.checked }),
        ...(body.faq.length > 0 && { mainEntity: questions(body.faq) }),
      },
      breadcrumbs(url, [
        { name: "Paperwork", item: pageUrl(SOCIAL_PAGES[0], language) },
        // Landing pages sit next to the tools; guides and comparisons sit under the guides page.
        ...(article.kind === "guide" || article.kind === "comparison"
          ? [
              {
                name: t("guides.hub.name"),
                item: `${SITE_URL}${localizedPath(HUB_PATH, language)}`,
              },
            ]
          : []),
        { name, item: url },
      ]),
      ...(body.steps
        ? [
            {
              "@type": "HowTo",
              "@id": `${url}#howto`,
              name: body.steps.title,
              description,
              inLanguage,
              mainEntityOfPage: { "@id": `${url}#webpage` },
              step: howToSteps(body.steps.items),
            },
          ]
        : []),
    ],
  }
}

/**
 * The page's schema.org graph, in the page's language. WebSite gives Google the site name shown
 * above search results and WebApplication describes the app. A tool page adds the tool itself, its
 * how-to steps and its questions, the same text the page shows, so search engines and AI assistants
 * can quote it.
 */
export function structuredData(
  page: TranslatedPage,
  language: LanguageCode,
  t: Translate
) {
  const url = pageUrl(page, language)
  const home = pageUrl(SOCIAL_PAGES[0], language)
  const inLanguage = LANGUAGES.find(({ code }) => code === language)!.hreflang
  const tool = isGuideTool(page.key) ? page.key : undefined
  const guide = tool && toolGuide(tool, t)
  // The page's short name: a tool's title, or the footer link to the page.
  const name =
    page.path === "/"
      ? "Paperwork"
      : tool
        ? t(`tools.${tool}.title`)
        : t(`footer.${page.key}`)
  const webPage = {
    "@type": guide ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: t(`meta.${page.key}.title`),
    description: t(`meta.${page.key}.description`),
    inLanguage,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(page.path !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    ...(guide && {
      about: { "@id": `${url}#application` },
      mainEntity: questions(guide.faq),
    }),
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...siteNodes(t),
      webPage,
      ...(page.path === "/"
        ? []
        : [
            breadcrumbs(url, [
              { name: "Paperwork", item: home },
              { name, item: url },
            ]),
          ]),
      ...(guide
        ? [
            {
              "@type": "WebApplication",
              "@id": `${url}#application`,
              name,
              url,
              description: t(`meta.${page.key}.description`),
              inLanguage,
              isPartOf: { "@id": `${SITE_URL}/#application` },
              ...APPLICATION,
            },
            {
              "@type": "HowTo",
              "@id": `${url}#howto`,
              name,
              description: t(`meta.${page.key}.description`),
              inLanguage,
              mainEntityOfPage: { "@id": `${url}#webpage` },
              step: howToSteps(guide.steps),
            },
          ]
        : []),
    ],
  }
}

/**
 * The structured data as the text of a <script type="application/ld+json"> tag. An article's text
 * isn't part of the app's strings, so it's passed in.
 */
export function structuredDataJson(
  page: PublicPage,
  language: LanguageCode,
  t: Translate,
  body?: ArticleBody
) {
  let data: object
  if (!("article" in page)) data = structuredData(page, language, t)
  else if (body) data = articleStructuredData(page, language, body, t)
  else throw new Error(`Missing article text: ${page.path}`)
  return JSON.stringify(data).replaceAll("<", "\\u003c")
}

/** The page at an app path. In other languages, English-only articles aren't found. */
export function socialPage(
  pathname: string,
  language: LanguageCode = DEFAULT_LANGUAGE
): PublicPage {
  const path = pathname.replace(/\/+$/, "") || "/"
  const pages: PublicPage[] = [
    ...SOCIAL_PAGES,
    OPEN_PAGE,
    ...ARTICLE_PAGES.filter(({ article }) => isPublishedIn(article, language)),
  ]
  return pages.find((page) => page.path === path) ?? NOT_FOUND_PAGE
}

/** Whether the build draws a link preview image for the page. Other pages share public/og.png. */
export const hasOwnImage = (page: PublicPage) =>
  "article" in page || isGuideTool(page.key)

/** The page's link preview image: one for each tool and article in each of its languages. */
export function socialImage(
  page: PublicPage,
  language: LanguageCode,
  text: PageText = page
) {
  return hasOwnImage(page)
    ? {
        url: `${SITE_URL}/og${localizedPath(page.path, language)}.png`,
        alt: text.title,
      }
    : { url: SOCIAL_IMAGE, alt: SOCIAL_IMAGE_ALT }
}

export function socialTags(
  page: PublicPage,
  language: LanguageCode = DEFAULT_LANGUAGE,
  text: PageText = page
): (
  { name: string; content: string } | { property: string; content: string }
)[] {
  const url = pageUrl(page, language)
  const image = socialImage(page, language, text)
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
    { property: "og:image", content: image.url },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: text.title },
    { name: "twitter:description", content: text.description },
    { name: "twitter:image", content: image.url },
    { name: "twitter:image:alt", content: image.alt },
  ]
}
