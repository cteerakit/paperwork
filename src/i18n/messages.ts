import type en from "./locales/en.json"
import type { LanguageCode } from "./languages"

export type Messages = typeof en

/**
 * Every language's strings, found from the files in ./locales. For the build and tests only: the
 * app loads languages on demand (see loadLocale.ts).
 */
export const MESSAGES = Object.fromEntries(
  Object.entries(
    import.meta.glob<Messages>("./locales/*.json", { eager: true, import: "default" })
  ).map(([file, strings]) => [file.slice("./locales/".length, -".json".length), strings])
) as Record<LanguageCode, Messages>
