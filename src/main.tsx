import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"

import "./index.css"
import i18n, { i18nReady } from "./i18n"
import { localizedPath, splitLanguage, type LanguageCode } from "./i18n/languages"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster } from "@/components/ui/sonner"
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
{
  const { language, path } = splitLanguage(location.pathname)
  const chosen = (i18n.resolvedLanguage ?? language) as LanguageCode
  if (chosen !== language)
    history.replaceState(history.state, "", `${localizedPath(path, chosen)}${location.search}${location.hash}`)
}

// Shared PDFs are only meant to live until /open reads them; clear any a closed tab left behind.
if (!new URLSearchParams(location.search).has("shared")) void discardSharedFiles()
// Autosaved annotations expire, even for files that are never opened again.
void pruneSessions("annotate:")

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        <Toaster richColors closeButton />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)

// The iOS and Android apps: hide the splash screen and match the system bars to the theme.
if (__NATIVE_APP__) void import("@/lib/platform/nativeShell").then(({ startNativeShell }) => startNativeShell())
