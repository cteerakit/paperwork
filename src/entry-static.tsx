import { createInstance } from "i18next"
import { renderToStaticMarkup, renderToString } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { StaticRouter } from "react-router"
import { AppFooter } from "@/components/AppFooter"
import { AppHeader } from "@/components/AppHeader"
import { ThemeProvider } from "@/components/theme-provider"
import { ToolLayout, ToolWorkspacePlaceholder } from "@/components/ToolLayout"
import { TooltipProvider } from "@/components/ui/tooltip"
import { findArticle } from "@/content/articles"
import { loadArticle } from "@/content/load"
import { DEFAULT_LANGUAGE, localizedPath, type LanguageCode } from "@/i18n/languages"
import { MESSAGES } from "@/i18n/messages"
import { About } from "@/pages/About"
import { Article } from "@/pages/Article"
import { Changelog } from "@/pages/Changelog"
import { NotFound } from "@/pages/NotFound"
import { Pricing } from "@/pages/Pricing"
import { Privacy } from "@/pages/Privacy"
import { Home } from "@/tools/Home"
import { TOOLS } from "@/tools/registry"

/** Every language's strings, for the build's <head> tags. */
export { MESSAGES }

/** An article's text, for its structured data. */
export { loadArticle }

/** A tool's icon as an SVG file, for link preview images. */
export function toolIcon(id: string, color: string) {
  const Icon = TOOLS.find((tool) => tool.id === id)?.icon
  if (!Icon) throw new Error(`Unknown tool: ${id}`)
  return renderToStaticMarkup(<Icon size={256} color={color} />)
}

/** Renders an app path ("/merge") as it appears at its URL in `language` ("/th/merge"). */
export async function renderPage(path: string, language: LanguageCode = "en") {
  const i18n = createInstance()
  await i18n.init({
    lng: language,
    fallbackLng: "en",
    resources: Object.fromEntries(
      Object.entries(MESSAGES).map(([code, translation]) => [code, { translation }])
    ),
    interpolation: { escapeValue: false },
  })
  const tool = TOOLS.find((tool) => tool.path === path)
  const article = language === DEFAULT_LANGUAGE ? findArticle(path) : undefined
  if (article) await loadArticle(article)
  const content =
    path === "/" ? (
      <Home />
    ) : path === "/about" ? (
      <About />
    ) : path === "/pricing" ? (
      <Pricing />
    ) : path === "/changelog" ? (
      <Changelog />
    ) : path === "/privacy" ? (
      <Privacy />
    ) : tool ? (
      <ToolLayout tool={tool.id}>
        <ToolWorkspacePlaceholder />
      </ToolLayout>
    ) : article ? (
      <Article article={article} />
    ) : (
      <NotFound />
    )

  return renderToString(
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <TooltipProvider>
          <StaticRouter location={localizedPath(path, language)}>
            <div className="flex min-h-svh flex-col pr-(--safe-right) pl-(--safe-left)">
              <AppHeader />
              <main className="flex-1">{content}</main>
              <AppFooter />
            </div>
          </StaticRouter>
        </TooltipProvider>
      </ThemeProvider>
    </I18nextProvider>
  )
}
