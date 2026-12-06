/**
 * Language-aware routing. Non-English pages live under a language prefix (/th/merge), while the
 * routes and every link in the app use plain paths ("/merge"). These wrappers add the prefix of
 * the page you're on, so links stay in your language. Import Link and useNavigate from here, not
 * from react-router (ESLint enforces it).
 */
import { useCallback, type ComponentProps } from "react"
import {
  Link as RouterLink,
  useLocation,
  useNavigate as useRouterNavigate,
  type NavigateOptions,
} from "react-router"
import { findArticle } from "@/content/articles"
import {
  DEFAULT_LANGUAGE,
  localizedPath,
  splitLanguage,
  type LanguageCode,
} from "@/i18n/languages"
import { TOOLS } from "@/tools/registry"

/** The language in the URL and the path the routes know. */
export function useRouteLanguage() {
  return splitLanguage(useLocation().pathname)
}

export function Link({ to, ...props }: ComponentProps<typeof RouterLink>) {
  const { language } = useRouteLanguage()
  return (
    <RouterLink
      to={typeof to === "string" && to.startsWith("/") ? localizedPath(to, language) : to}
      {...props}
    />
  )
}

/** Navigates to a plain app path ("/open") in the current language. */
export function useNavigate() {
  const navigate = useRouterNavigate()
  const { language } = useRouteLanguage()
  return useCallback(
    (to: string, options?: NavigateOptions) =>
      navigate(localizedPath(to, language), options),
    [navigate, language]
  )
}

/** The closest page in a language. Articles exist only in English; elsewhere it's the tool they cover. */
export function translatedPath(path: string, language: LanguageCode) {
  const article = language === DEFAULT_LANGUAGE ? undefined : findArticle(path)
  if (!article) return path
  return TOOLS.find(({ id }) => id === article.tool)?.path ?? "/"
}

/**
 * Moves the current page to another language's URL. The app follows the URL, so the strings
 * change with it; the routes stay the same, so an open document is kept.
 */
export function useSwitchLanguage() {
  const navigate = useRouterNavigate()
  const { pathname, search, hash, state } = useLocation()
  return useCallback(
    (language: LanguageCode) =>
      navigate(
        `${localizedPath(translatedPath(splitLanguage(pathname).path, language), language)}${search}${hash}`,
        { replace: true, state }
      ),
    [navigate, pathname, search, hash, state]
  )
}
