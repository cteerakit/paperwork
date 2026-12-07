/// <reference types="vite-plugin-pwa/react" />
import { createInstance } from "i18next"
import { createElement } from "react"
import { renderToString } from "react-dom/server"
import { I18nextProvider } from "react-i18next"
import { StaticRouter } from "react-router"
import { beforeAll, describe, expect, it, vi } from "vitest"
import { App } from "@/App"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { findArticle } from "@/content/articles"
import { loadArticle } from "@/content/load"
import { MESSAGES } from "@/i18n/messages"

vi.mock("virtual:pwa-register/react", () => ({ useRegisterSW: () => ({}) }))

/** Renders the app with its routes, as the browser does, instead of one prerendered page. */
async function renderApp(location: string) {
  const i18n = createInstance()
  await i18n.init({ lng: "th", resources: { th: { translation: MESSAGES.th } } })
  const app = createElement(StaticRouter, { location }, createElement(App))
  const tree = createElement(
    I18nextProvider,
    { i18n },
    createElement(ThemeProvider, null, createElement(TooltipProvider, null, app))
  )
  return renderToString(tree)
}

describe("pages inside the app's routes", () => {
  const article = findArticle("/jpg-to-pdf", "th")!
  beforeAll(async () => {
    await loadArticle(article)
    await loadArticle(article, "th")
  })

  it.each(["/th", "/th/merge", "/th/about", "/th/jpg-to-pdf"])(
    "keeps every link on %s in its language",
    async (location) => {
      const links = [...(await renderApp(location)).matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)]
      expect(links.length).toBeGreaterThan(0)
      for (const [, href] of links) expect(href).toMatch(/^\/th(\/|$)/)
    }
  )

  it("shows a landing page's text in the language of the URL", async () => {
    const html = await renderApp("/th/jpg-to-pdf")
    expect(html).toContain((await loadArticle(article, "th")).steps!.title)
    expect(html).not.toContain((await loadArticle(article)).steps!.title)
  })
})
