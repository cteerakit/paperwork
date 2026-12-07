import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { Route, Routes, useLocation } from "react-router"
import { AppHeader } from "@/components/AppHeader"
import { AppFooter } from "@/components/AppFooter"
import { LaunchHandler } from "@/components/LaunchHandler"
import { articlesIn } from "@/content/articles"
import { About } from "@/pages/About"
import { Article } from "@/pages/Article"
import { Pricing } from "@/pages/Pricing"
import { Privacy } from "@/pages/Privacy"
import { Changelog } from "@/pages/Changelog"
import { NotFound } from "@/pages/NotFound"
import { Open } from "@/pages/Open"
import { Home } from "@/tools/Home"
import { ToolLayout } from "@/components/ToolLayout"
import { ToolWorkspace } from "@/components/ToolWorkspace"
import { Toaster } from "@/components/ui/sonner"
import type { ToolKey } from "@/tools/loaders"
import { PageMetadata } from "@/components/PageMetadata"
import { ScrollToTop } from "@/components/ScrollToTop"
import { PwaUpdate } from "@/components/PwaUpdate"
import { InstallPrompt } from "@/components/InstallPrompt"
import { useHydrated } from "@/hooks/useHydrated"
import { changeLanguage } from "@/i18n/loadLocale"
import { splitLanguage } from "@/i18n/languages"
import { RouteLanguageContext } from "@/lib/routing"

function ToolPage({ id }: { id: ToolKey }) {
  return (
    <ToolLayout tool={id}>
      <ToolWorkspace key={id} id={id} />
    </ToolLayout>
  )
}

/** Browser-only effects and floating UI, mounted after hydration so the prerendered DOM stays intact. */
function ClientOverlays() {
  const hydrated = useHydrated()
  if (!hydrated) return null
  return (
    <>
      <PageMetadata />
      <LaunchHandler />
      <ScrollToTop />
      {/* Notices stack in one corner so the update and install offers never cover each other. */}
      <div className="pointer-events-none fixed right-4 bottom-[calc(1rem+var(--safe-bottom))] left-4 z-50 flex flex-col gap-2 *:pointer-events-auto sm:left-auto sm:w-sm">
        <PwaUpdate />
        <InstallPrompt />
      </div>
      <Toaster richColors closeButton />
    </>
  )
}

export function App() {
  const location = useLocation()
  const { language, path } = splitLanguage(location.pathname)
  const { i18n } = useTranslation()
  // The URL decides the language: switching languages, and Back and Forward, change the URL.
  useEffect(() => {
    if (i18n.resolvedLanguage !== language) void changeLanguage(i18n, language)
  }, [i18n, language])

  return (
    <div className="flex min-h-svh flex-col pr-(--safe-right) pl-(--safe-left)">
      <AppHeader />
      <main className="flex-1">
        <RouteLanguageContext value={language}>
          {/* Routes match the path without its language, so /th/merge and /merge are one page. */}
          <Routes location={{ ...location, pathname: path }}>
            <Route index element={<Home />} />
            <Route caseSensitive path="about" element={<About />} />
            <Route caseSensitive path="pricing" element={<Pricing />} />
            <Route caseSensitive path="changelog" element={<Changelog />} />
            <Route caseSensitive path="privacy" element={<Privacy />} />
            <Route caseSensitive path="unlock" element={<ToolPage id="unlock" />} />
            <Route caseSensitive path="protect" element={<ToolPage id="protect" />} />
            <Route caseSensitive path="remove-metadata" element={<ToolPage id="removeMetadata" />} />
            <Route caseSensitive path="organize" element={<ToolPage id="organize" />} />
            <Route caseSensitive path="rotate" element={<ToolPage id="rotate" />} />
            <Route caseSensitive path="delete-pages" element={<ToolPage id="deletePages" />} />
            <Route caseSensitive path="extract-pages" element={<ToolPage id="extractPages" />} />
            <Route caseSensitive path="merge" element={<ToolPage id="merge" />} />
            <Route caseSensitive path="split" element={<ToolPage id="split" />} />
            <Route caseSensitive path="compress" element={<ToolPage id="compress" />} />
            <Route caseSensitive path="pdf-to-images" element={<ToolPage id="toImages" />} />
            <Route caseSensitive path="images-to-pdf" element={<ToolPage id="fromImages" />} />
            <Route caseSensitive path="page-numbers" element={<ToolPage id="pageNumbers" />} />
            <Route caseSensitive path="watermark" element={<ToolPage id="watermark" />} />
            <Route caseSensitive path="sign" element={<ToolPage id="sign" />} />
            <Route caseSensitive path="redact" element={<ToolPage id="redact" />} />
            <Route caseSensitive path="annotate" element={<ToolPage id="annotate" />} />
            <Route caseSensitive path="open" element={<Open />} />
            {/* Pages of the website only; most are in English only. */}
            {!__NATIVE_APP__ &&
              articlesIn(language).map((article) => (
                <Route
                  key={article.path}
                  caseSensitive
                  path={article.path.slice(1)}
                  element={<Article key={article.path} article={article} />}
                />
              ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteLanguageContext>
      </main>
      <AppFooter />
      <ClientOverlays />
    </div>
  )
}

export default App
