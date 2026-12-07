import i18n from "i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import { initReactI18next } from "react-i18next"
import en from "./locales/en.json"

import { findArticle } from "../content/articles"
import { DEFAULT_LANGUAGE, LANGUAGES, splitLanguage, type LanguageCode } from "./languages"
import { changeLanguage as changeLanguageOf, loadLocale } from "./loadLocale"

export { LANGUAGES, type LanguageCode }

/** Whether the page exists only in English. */
const isEnglishOnly = (pathname: string) => {
  const article = findArticle(pathname)
  return article !== undefined && !article.key
}

/** Reads the language prefix of the URL (/th/merge). English-only articles are always in English; other unprefixed URLs leave the choice to the next detectors. */
const detector = new LanguageDetector()
detector.addDetector({
  name: "urlPrefix",
  lookup: () => {
    const pathname = globalThis.location?.pathname
    if (!pathname) return undefined
    if (isEnglishOnly(pathname)) return DEFAULT_LANGUAGE
    const { language, path } = splitLanguage(pathname)
    return path === pathname ? undefined : language
  },
})

// Reading an English-only article says nothing about the language someone prefers, so don't save it.
const cacheUserLanguage = detector.cacheUserLanguage.bind(detector)
detector.cacheUserLanguage = (language, caches) => {
  if (!isEnglishOnly(globalThis.location?.pathname ?? ""))
    cacheUserLanguage(language, caches)
}

void i18n
  .use(detector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en } },
    fallbackLng: "en",
    supportedLngs: LANGUAGES.map((l) => l.code),
    // "th-TH" from the browser should match "th".
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    interpolation: { escapeValue: false },
    detection: {
      order: ["urlPrefix", "localStorage", "navigator"],
      lookupLocalStorage: "paperwork.lang",
      caches: ["localStorage"],
    },
  })

/**
 * Resolves once the strings of the language chosen at startup are loaded, so the first screen isn't
 * drawn in English first. It never rejects: if a locale can't load, the app stays in English.
 */
export const i18nReady = loadLocale(i18n, i18n.language)
  .then(() =>
    i18n.resolvedLanguage === i18n.language.split("-")[0]
      ? undefined
      : i18n.changeLanguage(i18n.language)
  )
  .then(
    () => undefined,
    () => undefined
  )

/** Switches language, loading its strings first. */
export const changeLanguage = (code: LanguageCode) =>
  changeLanguageOf(i18n, code)

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng
}
syncHtmlLang(i18n.resolvedLanguage ?? "en")
// Use the language that actually has strings: the event carries what was asked for, such as "ja-JP".
i18n.on("languageChanged", (lng) => syncHtmlLang(i18n.resolvedLanguage ?? lng))

export default i18n
