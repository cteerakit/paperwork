import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"

import "./index.css"
import i18n, { i18nReady } from "./i18n"
import { currentPath } from "@/lib/movedPages"
import { localizedPath, splitLanguage, type LanguageCode } from "./i18n/languages"
import App from "./App.tsx"
import { findArticle } from "@/content/articles"
import { loadArticle } from "@/content/load"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "@/components/ui/tooltip"
import { discardSharedFiles } from "@/lib/sharedFiles"
import { pruneSessions } from "@/lib/storage"
import { listenForInstallPrompt } from "@/lib/installPrompt"
import { listenForInstalls } from "@/lib/analytics"

// Before anything awaits: the browser may offer installing as soon as the page loads.
listenForInstallPrompt()
listenForInstalls()

// Wait for the language's strings so the first screen isn't drawn in English.
await i18nReady

// Unprefixed URLs are English. A visitor who chose another language, or whose browser prefers one,
// moves to that language's URL before the first render, so the URL and the strings always agree.
// Old addresses of pages that moved are updated at the same time.
let redirected = false
{
  const { language, path } = splitLanguage(currentPath(location.pathname))
  const chosen = (i18n.resolvedLanguage ?? language) as LanguageCode
  const target = localizedPath(path, chosen)
  if (chosen !== language || currentPath(location.pathname) !== location.pathname) {
    redirected = true
    history.replaceState(history.state, "", `${target}${location.search}${location.hash}`)
  }
}

// Articles are prerendered with their text, so it has to be there before the page hydrates.
if (!__NATIVE_APP__) {
  const { language, path } = splitLanguage(location.pathname)
  const article = findArticle(path, language)
  if (article) await loadArticle(article, language).catch(() => {})
}

// Shared PDFs are only meant to live until /open reads them; clear any a closed tab left behind.
if (!new URLSearchParams(location.search).has("shared")) void discardSharedFiles()
// Autosaved annotations expire, even for files that are never opened again.
void pruneSessions("annotate:")

const root = document.getElementById("root")!
const app = (
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)

// Keep the prerendered DOM intact when it matches the page's language; fall back to a fresh mount
// when the URL was redirected or the page shipped an empty shell (/open, native app).
if (root.hasChildNodes() && !redirected) hydrateRoot(root, app)
else createRoot(root).render(app)

// The iOS and Android apps: hide the splash screen and match the system bars to the theme.
if (__NATIVE_APP__) void import("@/lib/platform/nativeShell").then(({ startNativeShell }) => startNativeShell())
