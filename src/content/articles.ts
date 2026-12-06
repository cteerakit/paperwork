/**
 * The site's articles: landing pages for what people search for, comparisons with other services,
 * and how-to guides. This index ships with the app, for links and <head> tags; the text of each
 * group loads when an article opens (see load.ts).
 *
 * Articles are in English only, at unprefixed URLs, so they have no language versions. They are
 * part of the website, not of the iOS and Android apps.
 *
 * Shared by the app and the build scripts, so it has no browser or React dependencies.
 */
import type { GuideTool } from "../lib/toolGuide.ts"

export type ArticleKind = "hub" | "landing" | "comparison" | "guide"

export interface ArticleInfo {
  path: string
  kind: ArticleKind
  /** The tool the article is about. Landing pages show it, ready to use, above the text. */
  tool?: GuideTool
  /** <title> and meta description. */
  title: string
  description: string
  /** The page's <h1>. */
  heading: string
  /** Short name for links and breadcrumbs. */
  name: string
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

  {
    path: "/compress-pdf-to-100kb",
    kind: "landing",
    tool: "compress",
    title: "Compress PDF to 100KB, free and private — Paperwork",
    description:
      "Get a PDF under a 100 KB upload limit in your browser. See which settings to use, what’s realistic for your file, and what to try when it’s still too big.",
    heading: "Compress a PDF to 100 KB",
    name: "Compress PDF to 100 KB",
  },
  {
    path: "/compress-pdf-to-1mb",
    kind: "landing",
    tool: "compress",
    title: "Compress PDF to 1MB, free and private — Paperwork",
    description:
      "Shrink a scanned or photo-heavy PDF to under 1 MB in your browser, with text kept selectable where possible. No upload, no account, no watermark.",
    heading: "Compress a PDF to 1 MB",
    name: "Compress PDF to 1 MB",
  },
  {
    path: "/compress-pdf-for-email",
    kind: "landing",
    tool: "compress",
    title: "Compress a PDF for email, free — Paperwork",
    description:
      "Attachment too large? Make your PDF small enough to email without uploading it anywhere first. Free, with no account needed.",
    heading: "Compress a PDF for email",
    name: "Compress PDF for email",
  },
  {
    path: "/merge-pdf-without-uploading",
    kind: "landing",
    tool: "merge",
    title: "Merge PDF without uploading your files — Paperwork",
    description:
      "Combine PDFs entirely on your own device. Nothing is sent to a server, and you can check that yourself. Free, with no account.",
    heading: "Merge PDFs without uploading them",
    name: "Merge PDF without uploading",
  },
  {
    path: "/sign-pdf-free-no-account",
    kind: "landing",
    tool: "sign",
    title: "Sign a PDF free, no account needed — Paperwork",
    description:
      "Draw, type or upload your signature and place it on a PDF. No account, no email address, no trial, and your document stays on your device.",
    heading: "Sign a PDF free, with no account",
    name: "Sign PDF free, no account",
  },
  {
    path: "/jpg-to-pdf",
    kind: "landing",
    tool: "fromImages",
    title: "JPG to PDF converter, free and private — Paperwork",
    description:
      "Turn one or many JPG photos into a single PDF in your browser. Drag to reorder, choose A4, Letter or image size, and download. No upload.",
    heading: "Convert JPG to PDF",
    name: "JPG to PDF",
  },
  {
    path: "/pdf-to-png",
    kind: "landing",
    tool: "toImages",
    title: "PDF to PNG converter, up to 300 dpi — Paperwork",
    description:
      "Save PDF pages as sharp PNG images at 72, 150 or 300 dpi. Pick the pages you need and convert them in your browser, with no upload.",
    heading: "Convert PDF to PNG",
    name: "PDF to PNG",
  },
  {
    path: "/private-pdf-editor",
    kind: "landing",
    tool: "annotate",
    title: "Private PDF editor that never uploads files — Paperwork",
    description:
      "Add text, highlights, shapes, images and comments to a PDF without sending it to a server. See what it can edit, and how to check the privacy claim.",
    heading: "A private PDF editor that works on your device",
    name: "Private PDF editor",
  },
  {
    path: "/offline-pdf-tools",
    kind: "landing",
    title: "Offline PDF tools for any device, free — Paperwork",
    description:
      "Merge, split, compress, sign and protect PDFs with no internet connection. Open Paperwork once, install it if you like, and keep working offline.",
    heading: "PDF tools that work offline",
    name: "Offline PDF tools",
  },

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

/** The article at an app path, with or without a trailing slash. */
export const findArticle = (path: string) =>
  BY_PATH.get(path.replace(/\/+$/, ""))

/** Articles to read next: about the same tool first, then others of the same kind. */
export function relatedArticles(article: ArticleInfo, limit = 4): ArticleInfo[] {
  const others = ARTICLES.filter((other) => other !== article && other.kind !== "hub")
  const sameTool = others.filter(({ tool }) => tool && tool === article.tool)
  // Start after the article itself and wrap around, so links spread over the whole group.
  const group = ARTICLES.filter(({ kind }) => kind === article.kind)
  const at = group.indexOf(article)
  const sameKind = [...group.slice(at + 1), ...group.slice(0, at)]
  return [...new Set([...sameTool, ...sameKind])].slice(0, limit)
}
