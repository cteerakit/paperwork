import { afterEach, describe, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

async function openSite(languages: string[], savedLanguage?: string, pathname = "/") {
  const stored = new Map<string, string>()
  if (savedLanguage) stored.set("paperwork.lang", savedLanguage)
  const localStorage = {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
    removeItem: (key: string) => stored.delete(key),
  }
  vi.stubGlobal("window", { localStorage })
  vi.stubGlobal("navigator", { languages, language: languages[0] })
  vi.stubGlobal("document", { documentElement: { lang: "" } })
  vi.stubGlobal("location", { pathname })
  const { default: i18n, i18nReady, changeLanguage } = await import("@/i18n")
  await i18nReady
  return { i18n, localStorage, changeLanguage }
}

describe("initial language selection", () => {
  it.each([
    { languages: ["th-TH", "en-US"], expected: "th" },
    { languages: ["en-GB", "th-TH"], expected: "en" },
    { languages: ["it-IT", "th-TH"], expected: "th" },
    { languages: ["ja-JP", "en-US"], expected: "ja" },
    { languages: ["zh-CN", "en-US"], expected: "zh" },
    { languages: ["zh-SG"], expected: "zh" },
    { languages: ["vi-VN"], expected: "vi" },
    { languages: ["es-MX", "en-US"], expected: "es" },
    { languages: ["es-419"], expected: "es" },
    { languages: ["pt-BR"], expected: "pt" },
    { languages: ["pt-PT", "en-US"], expected: "pt" },
    { languages: ["id-ID"], expected: "id" },
    { languages: ["fr-CA", "en-US"], expected: "fr" },
    { languages: ["de-AT"], expected: "de" },
    { languages: ["ko-KR", "en-US"], expected: "ko" },
    { languages: ["it-IT"], expected: "en" },
    { languages: [], expected: "en" },
  ])("selects $expected for browser preferences $languages", async ({ languages, expected }) => {
    const { i18n } = await openSite(languages)
    expect(i18n.resolvedLanguage).toBe(expected)
    expect(document.documentElement.lang).toBe(expected)
  })

  it.each([
    { pathname: "/ja/merge", saved: "th", expected: "ja" },
    { pathname: "/es", saved: undefined, expected: "es" },
    { pathname: "/merge", saved: "vi", expected: "vi" },
    { pathname: "/merge", saved: undefined, expected: "th" },
    { pathname: "/jpg-to-pdf", saved: undefined, expected: "th" },
    { pathname: "/ja/jpg-to-pdf", saved: "th", expected: "ja" },
    { pathname: "/guides/merge-pdf", saved: undefined, expected: "th" },
    { pathname: "/ja/guides", saved: "th", expected: "ja" },
  ])("on $pathname with $saved saved, selects $expected", async ({ pathname, saved, expected }) => {
    const { i18n } = await openSite(["th-TH"], saved, pathname)
    expect(i18n.resolvedLanguage).toBe(expected)
  })

  it.each(["/paperwork-vs-ilovepdf", "/paperwork-vs-ilovepdf/"])(
    "opens the English-only %s in English without changing the saved language",
    async (pathname) => {
      const { i18n, localStorage } = await openSite(["th-TH"], "ja", pathname)
      expect(i18n.resolvedLanguage).toBe("en")
      expect(localStorage.getItem("paperwork.lang")).toBe("ja")
    }
  )

  it("keeps a saved choice ahead of browser preferences", async () => {
    const { i18n } = await openSite(["th-TH"], "en")
    expect(i18n.resolvedLanguage).toBe("en")
  })

  it("starts in the saved language with its strings already loaded", async () => {
    const { i18n } = await openSite(["en-US"], "ja")
    expect(i18n.resolvedLanguage).toBe("ja")
    expect(i18n.t("common.allTools")).toBe("すべてのツール")
  })

  it("loads a language's strings when it is chosen", async () => {
    const { i18n, localStorage, changeLanguage } = await openSite(["en-US"])
    expect(i18n.hasResourceBundle("es", "translation")).toBe(false)
    await changeLanguage("es")
    expect(i18n.resolvedLanguage).toBe("es")
    expect(i18n.t("common.allTools")).toBe("Todas las herramientas")
    expect(i18n.t("common.pageCount", { count: 1 })).toBe("1 página")
    expect(i18n.t("common.pageCount", { count: 3 })).toBe("3 páginas")
    expect(localStorage.getItem("paperwork.lang")).toBe("es")
  })

  it("uses the plural forms of each language", async () => {
    const { i18n, changeLanguage } = await openSite(["en-US"])
    await changeLanguage("vi")
    expect(i18n.t("common.pageCount", { count: 1 })).toBe("1 trang")
    expect(i18n.t("common.pageCount", { count: 5 })).toBe("5 trang")
    await changeLanguage("zh")
    expect(i18n.t("common.pageCount", { count: 1 })).toBe("1 页")
  })

  it("remembers a manual language change for the next visit", async () => {
    const { localStorage, changeLanguage } = await openSite(["en-US"])
    await changeLanguage("th")
    expect(localStorage.getItem("paperwork.lang")).toBe("th")
    expect(document.documentElement.lang).toBe("th")
  })
})
