/**
 * Language-aware routing. Non-English pages live under a language prefix (/th/merge), while the
 * routes and every link in the app use plain paths ("/merge"). These wrappers add the prefix of
 * the page you're on, so links stay in your language. Import Link and useNavigate from here, not
 * from react-router (ESLint enforces it).
 */
import {
  createContext,
  useCallback,
  useContext,
  type ComponentProps,
} from "react"
import {
  Link as RouterLink,
  useLocation,
  useNavigate as useRouterNavigate,
  type NavigateOptions,
} from "react-router"
import { findArticle, isPublishedIn } from "@/content/articles"
import {
  localizedPath,
  splitLanguage,
  type LanguageCode,
} from "@/i18n/languages"
import { TOOLS } from "@/tools/registry"

/**
 * The page's language, for everything inside <Routes>. The routes get the path without its language,
 * and React Router passes that path on to the pages, so they can't read the language from it.
 */
export const RouteLanguageContext = createContext<LanguageCode | null>(null)

/** The language in the URL and the path the routes know. */
export function useRouteLanguage() {
  const { language, path } = splitLanguage(useLocation().pathname)
  return { language: useContext(RouteLanguageContext) ?? language, path }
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

/** The closest page in a language. For an English-only article, that's the tool it covers. */
export function translatedPath(path: string, language: LanguageCode) {
  const article = findArticle(path)
  if (!article || isPublishedIn(article, language)) return path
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
