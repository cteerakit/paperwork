/** The languages the interface is offered in. `hreflang` and `locale` label pages for search engines and link previews. Kept apart from the i18n setup so it has no side effects. */
export const LANGUAGES = [
  { code: "en", hreflang: "en", label: "English", locale: "en_US" },
  { code: "th", hreflang: "th", label: "ไทย", locale: "th_TH" },
  { code: "ja", hreflang: "ja", label: "日本語", locale: "ja_JP" },
  { code: "zh", hreflang: "zh-Hans", label: "简体中文", locale: "zh_CN" },
  { code: "vi", hreflang: "vi", label: "Tiếng Việt", locale: "vi_VN" },
  { code: "es", hreflang: "es", label: "Español", locale: "es_ES" },
  { code: "pt", hreflang: "pt-BR", label: "Português (Brasil)", locale: "pt_BR" },
  { code: "id", hreflang: "id", label: "Bahasa Indonesia", locale: "id_ID" },
  { code: "fr", hreflang: "fr", label: "Français", locale: "fr_FR" },
  { code: "de", hreflang: "de", label: "Deutsch", locale: "de_DE" },
  { code: "ko", hreflang: "ko", label: "한국어", locale: "ko_KR" },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]["code"]

/** English pages live at the site root; every other language under its code, such as /th/merge. */
export const DEFAULT_LANGUAGE: LanguageCode = "en"

const PREFIXED = new Set<string>(
  LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE)
)

/** Splits "/th/merge" into its language and the path the routes know ("/merge"). */
export function splitLanguage(pathname: string): {
  language: LanguageCode
  path: string
} {
  const [, first, ...rest] = pathname.split("/")
  if (first && PREFIXED.has(first))
    return { language: first as LanguageCode, path: `/${rest.join("/")}` }
  return { language: DEFAULT_LANGUAGE, path: pathname || "/" }
}

/** The URL of an app path in a language: ("/merge", "th") → "/th/merge", ("/", "th") → "/th". */
export function localizedPath(path: string, language: LanguageCode): string {
  if (language === DEFAULT_LANGUAGE) return path
  return path === "/" ? `/${language}` : `/${language}${path}`
}
