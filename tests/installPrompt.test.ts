import { describe, expect, it, vi } from "vitest"
import { getInstallMethod, isIos, isMacSafari } from "@/lib/installPrompt"

const UA = {
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
  // iPadOS asks for desktop sites, so it reports a Mac; only the touch screen gives it away.
  ipad: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  macSafari:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  macSafari16:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Safari/605.1.15",
  macChrome:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  macFirefox: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:133.0) Gecko/20100101 Firefox/133.0",
  android:
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
}

describe("install offer", () => {
  it("recommends the Microsoft Store on Windows without waiting for browser install support", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" })
    vi.stubGlobal("window", { matchMedia: () => ({ matches: false }) })
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => (key === "paperwork:tasks-completed" ? "2" : null),
    })

    try {
      expect(getInstallMethod()).toBe("microsoftStore")
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it("explains Add to Home Screen on iPhone and iPad", () => {
    expect(isIos(UA.iphone, 5)).toBe(true)
    expect(isIos(UA.ipad, 5)).toBe(true)
    expect(isIos(UA.macSafari, 0)).toBe(false)
    expect(isIos(UA.android, 5)).toBe(false)
  })

  it("explains Add to Dock only in Safari 17 or later on a Mac", () => {
    expect(isMacSafari(UA.macSafari, 0)).toBe(true)
    expect(isMacSafari(UA.macSafari16, 0)).toBe(false)
    expect(isMacSafari(UA.ipad, 5)).toBe(false)
    expect(isMacSafari(UA.macChrome, 0)).toBe(false)
    expect(isMacSafari(UA.macFirefox, 0)).toBe(false)
  })
})
