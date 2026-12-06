import { HUB_PATH, type ArticleBody, type ArticleInfo } from "./articles"

type Bodies = Record<string, ArticleBody>

const HUB: ArticleBody = {
  intro:
    "Short, practical instructions for everyday PDF jobs. Every Paperwork tool is free, needs no account, and works on your device without uploading your files.",
  sections: [],
  faq: [],
}

const LOADERS: Record<ArticleInfo["kind"], () => Promise<Bodies>> = {
  hub: () => Promise.resolve({ [HUB_PATH]: HUB }),
  landing: () => import("./landing").then((module) => module.LANDING),
  comparison: () => import("./comparisons").then((module) => module.COMPARISONS),
  guide: () => import("./guides").then((module) => module.GUIDES),
}

const loaded = new Map<string, ArticleBody>()

/** The article's text if it has loaded, so a prerendered page can hydrate without a placeholder. */
export const getLoadedArticle = (article: ArticleInfo) => loaded.get(article.path)

export async function loadArticle(article: ArticleInfo): Promise<ArticleBody> {
  for (const [path, body] of Object.entries(await LOADERS[article.kind]())) loaded.set(path, body)
  const body = loaded.get(article.path)
  if (!body) throw new Error(`Missing article text: ${article.path}`)
  return body
}
