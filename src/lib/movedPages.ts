import { localizedPath, splitLanguage } from "../i18n/languages.ts"

/**
 * Pages that moved, as app paths without a language. public/_redirects answers the same paths on the
 * web (a test keeps the two in step); this covers the installed app, whose service worker serves
 * pages without asking the server. Shared with the build, so it has no browser dependencies.
 */
export const MOVED_PAGES: Readonly<Record<string, string>> = {
  "/unlock-protect": "/unlock",
  "/remove-password-from-pdf": "/unlock",
}

/** Where a URL's page lives now, in the same language. Pages that didn't move keep their path. */
export function currentPath(pathname: string) {
  const { language, path } = splitLanguage(pathname)
  const target = MOVED_PAGES[path.replace(/\/+$/, "")]
  return target ? localizedPath(target, language) : pathname
}
