import { DEFAULT_LANGUAGE, type LanguageCode } from "../i18n/languages"
import { HUB_PATH, type ArticleBody, type ArticleInfo } from "./articles"
import { HUB_INTRO } from "./hub"

type Bodies = Record<string, ArticleBody>

const LANDING: Record<LanguageCode, () => Promise<{ LANDING: Bodies }>> = {
  en: () => import("./landing/en"),
  th: () => import("./landing/th"),
  ja: () => import("./landing/ja"),
  zh: () => import("./landing/zh"),
  vi: () => import("./landing/vi"),
  es: () => import("./landing/es"),
  pt: () => import("./landing/pt"),
  id: () => import("./landing/id"),
  fr: () => import("./landing/fr"),
  de: () => import("./landing/de"),
  ko: () => import("./landing/ko"),
}

const GUIDES: Record<LanguageCode, () => Promise<{ GUIDES: Bodies }>> = {
  en: () => import("./guides/en"),
  th: () => import("./guides/th"),
  ja: () => import("./guides/ja"),
  zh: () => import("./guides/zh"),
  vi: () => import("./guides/vi"),
  es: () => import("./guides/es"),
  pt: () => import("./guides/pt"),
  id: () => import("./guides/id"),
  fr: () => import("./guides/fr"),
  de: () => import("./guides/de"),
  ko: () => import("./guides/ko"),
}

const LOADERS: Record<
  ArticleInfo["kind"],
  (language: LanguageCode) => Promise<Bodies>
> = {
  hub: (language) =>
    Promise.resolve({
      [HUB_PATH]: { intro: HUB_INTRO[language], sections: [], faq: [] },
    }),
  landing: (language) => LANDING[language]().then((module) => module.LANDING),
  comparison: () =>
    import("./comparisons").then((module) => module.COMPARISONS),
  guide: (language) => GUIDES[language]().then((module) => module.GUIDES),
}

const loaded = new Map<string, ArticleBody>()
const cacheKey = (path: string, language: LanguageCode) => `${language}:${path}`

/** The article's text if it has loaded, so a prerendered page can hydrate without a placeholder. */
export const getLoadedArticle = (
  article: ArticleInfo,
  language: LanguageCode = DEFAULT_LANGUAGE
) => loaded.get(cacheKey(article.path, language))

export async function loadArticle(
  article: ArticleInfo,
  language: LanguageCode = DEFAULT_LANGUAGE
): Promise<ArticleBody> {
  const bodies = await LOADERS[article.kind](language)
  for (const [path, body] of Object.entries(bodies))
    loaded.set(cacheKey(path, language), body)
  const body = getLoadedArticle(article, language)
  if (!body)
    throw new Error(`Missing article text: ${article.path} (${language})`)
  return body
}
