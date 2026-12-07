/**
 * The site's articles: landing pages for what people search for, comparisons with other services,
 * and how-to guides. This index ships with the app, for links and <head> tags; the text of each
 * group loads when an article opens (see load.ts).
 *
 * Landing pages and guides exist in every language: their titles and names are under "landing" and
 * "guides" in each locale file, and their text is in landing/ and guides/. Comparisons are in English
 * only, at unprefixed URLs. All are part of the website, not of the iOS and Android apps.
 *
 * Shared by the app and the build scripts, so it has no browser or React dependencies.
 */
import en from "../i18n/locales/en.json" with { type: "json" }
import { DEFAULT_LANGUAGE, type LanguageCode } from "../i18n/languages.ts"
import type { GuideTool, Translate } from "../lib/toolGuide.ts"

export type ArticleKind = "hub" | "landing" | "comparison" | "guide"

type LandingKey = keyof typeof en.landing

/** Where an article's labels are in each locale file. */
export type ArticleKey = `landing.${LandingKey}` | `guides.${keyof typeof en.guides}`

/** What an article is called, in one language. */
export interface ArticleLabels {
  /** <title> and meta description. */
  title: string
  description: string
  /** The page's <h1>. */
  heading: string
  /** Short name for links and breadcrumbs. */
  name: string
}

/** An article with its English labels. Use `articleLabels` to show it in the page's language. */
export interface ArticleInfo extends ArticleLabels {
  path: string
  kind: ArticleKind
  /** Set on articles that exist in every language. */
  key?: ArticleKey
  /** The tool the article is about. Landing pages show it, ready to use, above the text. */
  tool?: GuideTool
}

export interface ArticleSection {
  title: string
  paragraphs?: string[]
  steps?: string[]
}

export interface ArticleBody {
  intro: string
  /** The main way to do the task with Paperwork. Also published as HowTo structured data. */
  steps?: { title: string; items: string[] }
  comparison?: {
    /** The other service's name. */
    other: string
    /** ISO date the claims were last checked against the sources. */
    checked: string
    rows: { label: string; paperwork: string; other: string }[]
    sources: { label: string; url: string }[]
  }
  sections: ArticleSection[]
  faq: { question: string; answer: string }[]
}

export const HUB_PATH = "/guides"

const landing = (
  path: string,
  key: LandingKey,
  tool?: GuideTool
): ArticleInfo => ({
  path,
  kind: "landing",
  key: `landing.${key}`,
  tool,
  ...en.landing[key],
})

const guide = (slug: string, tool: GuideTool): ArticleInfo => ({
  path: `${HUB_PATH}/${slug}`,
  kind: "guide",
  key: `guides.${tool}`,
  tool,
  ...en.guides[tool],
})

export const ARTICLES: ArticleInfo[] = [
  { path: HUB_PATH, kind: "hub", key: "guides.hub", ...en.guides.hub },

  landing("/compress-pdf-to-100kb", "compress100kb", "compress"),
  landing("/compress-pdf-to-1mb", "compress1mb", "compress"),
  landing("/compress-pdf-for-email", "compressEmail", "compress"),
  landing("/merge-pdf-without-uploading", "mergeNoUpload", "merge"),
  landing("/sign-pdf-free-no-account", "signNoAccount", "sign"),
  landing("/jpg-to-pdf", "jpgToPdf", "fromImages"),
  landing("/pdf-to-png", "pdfToPng", "toImages"),
  landing("/private-pdf-editor", "privateEditor", "annotate"),
  landing("/offline-pdf-tools", "offline"),

  {
    path: "/paperwork-vs-ilovepdf",
    kind: "comparison",
    title: "Paperwork vs iLovePDF: an honest comparison",
    description:
      "How Paperwork and iLovePDF differ on file uploads, free limits, price and tools, with dated sources, and when iLovePDF is the better choice.",
    heading: "Paperwork vs iLovePDF",
    name: "Paperwork vs iLovePDF",
  },
  {
    path: "/paperwork-vs-smallpdf",
    kind: "comparison",
    title: "Paperwork vs Smallpdf: an honest comparison",
    description:
      "How Paperwork and Smallpdf differ on file uploads, daily limits, offline use and tools, with dated sources, and when Smallpdf is the better choice.",
    heading: "Paperwork vs Smallpdf",
    name: "Paperwork vs Smallpdf",
  },
  {
    path: "/paperwork-vs-adobe-acrobat-online",
    kind: "comparison",
    title: "Paperwork vs Adobe Acrobat online: a comparison",
    description:
      "How Paperwork and Adobe Acrobat’s online tools differ on file handling, sign-in, price and features, with dated sources, and when to pick Acrobat.",
    heading: "Paperwork vs Adobe Acrobat online",
    name: "Paperwork vs Adobe Acrobat online",
  },

  guide("merge-pdf", "merge"),
  guide("split-pdf", "split"),
  guide("compress-pdf", "compress"),
  guide("sign-pdf", "sign"),
  guide("annotate-pdf", "annotate"),
  guide("reorder-pdf-pages", "organize"),
  guide("rotate-pdf", "rotate"),
  guide("delete-pdf-pages", "deletePages"),
  guide("extract-pdf-pages", "extractPages"),
  guide("remove-pdf-password", "unlock"),
  guide("password-protect-pdf", "protect"),
  guide("remove-pdf-metadata", "removeMetadata"),
  guide("redact-pdf", "redact"),
  guide("watermark-pdf", "watermark"),
  guide("add-page-numbers-to-pdf", "pageNumbers"),
  guide("pdf-to-jpg-or-png", "toImages"),
  guide("images-to-pdf", "fromImages"),
]

const BY_PATH = new Map(ARTICLES.map((article) => [article.path, article]))

/** Whether an article is published in a language: comparisons in English, the others in all. */
export const isPublishedIn = (article: ArticleInfo, language: LanguageCode) =>
  language === DEFAULT_LANGUAGE || article.key !== undefined

/** The articles published in a language. */
export const articlesIn = (language: LanguageCode) =>
  ARTICLES.filter((article) => isPublishedIn(article, language))

/** The article at an app path in a language, with or without a trailing slash. */
export function findArticle(
  path: string,
  language: LanguageCode = DEFAULT_LANGUAGE
) {
  const article = BY_PATH.get(path.replace(/\/+$/, ""))
  return article && isPublishedIn(article, language) ? article : undefined
}

/** An article's title, description, heading and name in the language of `t`. */
export function articleLabels(
  article: ArticleInfo,
  t: Translate
): ArticleLabels {
  const { key } = article
  if (!key) return article
  return {
    title: t(`${key}.title`),
    description: t(`${key}.description`),
    heading: t(`${key}.heading`),
    name: t(`${key}.name`),
  }
}

/** Articles to read next in a language: about the same tool first, then others of the same kind. */
export function relatedArticles(
  article: ArticleInfo,
  language: LanguageCode = DEFAULT_LANGUAGE,
  limit = 4
): ArticleInfo[] {
  const others = articlesIn(language).filter(
    (other) => other !== article && other.kind !== "hub"
  )
  const sameTool = others.filter(({ tool }) => tool && tool === article.tool)
  // Start after the article itself and wrap around, so links spread over the whole group.
  const group = ARTICLES.filter(({ kind }) => kind === article.kind)
  const at = group.indexOf(article)
  const sameKind = [...group.slice(at + 1), ...group.slice(0, at)]
  return [...new Set([...sameTool, ...sameKind])].slice(0, limit)
}
