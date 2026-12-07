/**
 * The site's articles: landing pages for what people search for, comparisons with other services,
 * and how-to guides. This index ships with the app, for links and <head> tags; the text of each
 * group loads when an article opens (see load.ts).
 *
 * Landing pages exist in every language: their titles and names are under "landing" in each locale
 * file, and their text is in landing/. The other articles are in English only, at unprefixed URLs.
 * All are part of the website, not of the iOS and Android apps.
 *
 * Shared by the app and the build scripts, so it has no browser or React dependencies.
 */
import en from "../i18n/locales/en.json" with { type: "json" }
import { DEFAULT_LANGUAGE, type LanguageCode } from "../i18n/languages.ts"
import type { GuideTool, Translate } from "../lib/toolGuide.ts"

export type ArticleKind = "hub" | "landing" | "comparison" | "guide"

/** A landing page's key under "landing" in each locale file. */
export type LandingKey = keyof typeof en.landing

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
  key?: LandingKey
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
): ArticleInfo => ({ path, kind: "landing", key, tool, ...en.landing[key] })

const guide = (
  slug: string,
  tool: GuideTool,
  task: string,
  title: string,
  description: string
): ArticleInfo => ({
  path: `${HUB_PATH}/${slug}`,
  kind: "guide",
  tool,
  title: `${title} — Paperwork`,
  description,
  heading: `How to ${task} on Windows, Mac, iPhone and Android`,
  name: `How to ${task}`,
})

export const ARTICLES: ArticleInfo[] = [
  {
    path: HUB_PATH,
    kind: "hub",
    title: "PDF guides and how-tos — Paperwork",
    description:
      "Step-by-step guides for merging, compressing, signing and protecting PDFs on any device, plus honest comparisons with other PDF services.",
    heading: "PDF guides",
    name: "Guides",
  },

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

  guide(
    "merge-pdf",
    "merge",
    "merge PDF files",
    "How to merge PDF files on any device",
    "Combine PDFs into one file on Windows, Mac, iPhone or Android, including how to pick single pages and fix the order. Free, without uploading."
  ),
  guide(
    "split-pdf",
    "split",
    "split a PDF",
    "How to split a PDF on any device",
    "Extract pages or break a PDF into several files on Windows, Mac, iPhone or Android. Includes page-range examples you can copy."
  ),
  guide(
    "compress-pdf",
    "compress",
    "compress a PDF",
    "How to compress a PDF on any device",
    "Make a PDF smaller on Windows, Mac, iPhone or Android. Learn which compression level to choose and why some files won’t shrink."
  ),
  guide(
    "sign-pdf",
    "sign",
    "sign a PDF",
    "How to sign a PDF on any device",
    "Add your signature to a PDF on Windows, Mac, iPhone or Android, without printing or scanning, and get a clean result every time."
  ),
  guide(
    "annotate-pdf",
    "annotate",
    "annotate a PDF",
    "How to annotate a PDF on any device",
    "Highlight, type, draw and leave comments on a PDF on Windows, Mac, iPhone or Android, and make sure other people can see your notes."
  ),
  guide(
    "reorder-pdf-pages",
    "organize",
    "reorder PDF pages",
    "How to reorder PDF pages on any device",
    "Put the pages of a PDF in the right order on Windows, Mac, iPhone or Android, and add blank pages or pages from another file."
  ),
  guide(
    "rotate-pdf",
    "rotate",
    "rotate a PDF and save it",
    "How to rotate a PDF and save it on any device",
    "Turn sideways or upside-down PDF pages on Windows, Mac, iPhone or Android, and make the change stick for everyone who opens the file."
  ),
  guide(
    "delete-pdf-pages",
    "deletePages",
    "delete pages from a PDF",
    "How to delete pages from a PDF on any device",
    "Remove blank, duplicate or private pages from a PDF on Windows, Mac, iPhone or Android, and check that you send the right copy."
  ),
  guide(
    "extract-pdf-pages",
    "extractPages",
    "extract pages from a PDF",
    "How to extract pages from a PDF on any device",
    "Save only the pages you need as a new PDF on Windows, Mac, iPhone or Android, with page-range examples you can copy."
  ),
  guide(
    "remove-pdf-password",
    "unlock",
    "remove a password from a PDF",
    "How to remove a PDF password on any device",
    "Save a copy of a locked PDF that opens without its password on Windows, Mac, iPhone or Android. You need to know the password."
  ),
  guide(
    "password-protect-pdf",
    "protect",
    "password-protect a PDF",
    "How to password-protect a PDF on any device",
    "Require a password to open a PDF on Windows, Mac, iPhone or Android, choose a good one, and share it safely."
  ),
  guide(
    "remove-pdf-metadata",
    "removeMetadata",
    "remove metadata from a PDF",
    "How to remove metadata from a PDF on any device",
    "Clear the author name, dates, bookmarks and attached files from a PDF on Windows, Mac, iPhone or Android before you share it."
  ),
  guide(
    "redact-pdf",
    "redact",
    "redact a PDF",
    "How to redact a PDF properly on any device",
    "Remove sensitive text from a PDF for good on Windows, Mac, iPhone or Android, and check that it can’t be copied back out."
  ),
  guide(
    "watermark-pdf",
    "watermark",
    "add a watermark to a PDF",
    "How to add a watermark to a PDF on any device",
    "Stamp DRAFT, CONFIDENTIAL or your logo on every page of a PDF on Windows, Mac, iPhone or Android, and keep the text readable."
  ),
  guide(
    "add-page-numbers-to-pdf",
    "pageNumbers",
    "add page numbers to a PDF",
    "How to add page numbers to a PDF on any device",
    "Number a PDF on Windows, Mac, iPhone or Android. Skip the cover page, start from any number, and use formats like “Page 1 of 10”."
  ),
  guide(
    "pdf-to-jpg-or-png",
    "toImages",
    "convert a PDF to JPG or PNG",
    "How to convert a PDF to JPG or PNG on any device",
    "Turn PDF pages into pictures on Windows, Mac, iPhone or Android, and choose the right format and resolution for screen or print."
  ),
  guide(
    "images-to-pdf",
    "fromImages",
    "turn photos into a PDF",
    "How to turn photos into a PDF on any device",
    "Combine photos and scans into one PDF on Windows, Mac, iPhone or Android, in the right order and page size, including HEIC photos."
  ),
]

const BY_PATH = new Map(ARTICLES.map((article) => [article.path, article]))

/** Whether an article is published in a language: landing pages in all, the others in English. */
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
    title: t(`landing.${key}.title`),
    description: t(`landing.${key}.description`),
    heading: t(`landing.${key}.heading`),
    name: t(`landing.${key}.name`),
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
