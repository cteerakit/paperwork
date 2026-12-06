import { describe, expect, it } from "vitest"
import { renderPage } from "@/entry-static"
import { CHANGELOG, groupChangelogByDate } from "@/lib/changelog"

describe("changelog grouping", () => {
  it("groups entries sharing the same date while preserving order", () => {
    const days = groupChangelogByDate([
      { id: "first", date: "2026-12-06", items: [{ key: "a", type: "new" }] },
      { id: "second", date: "2026-12-06", items: [{ key: "b", type: "improved" }] },
      { id: "third", date: "2026-11-10", items: [{ key: "c", type: "new" }] },
    ])

    expect(days).toHaveLength(2)
    expect(days[0]?.date).toBe("2026-12-06")
    expect(days[0]?.entries.map((entry) => entry.id)).toEqual(["first", "second"])
    expect(days[1]?.date).toBe("2026-11-10")
    expect(days[1]?.entries.map((entry) => entry.id)).toEqual(["third"])
  })

  it("renders one card per unique date on the changelog page", async () => {
    const html = await renderPage("/changelog")
    const uniqueDates = new Set(CHANGELOG.map((entry) => entry.date))

    expect(html.match(/<section\b/g)).toHaveLength(uniqueDates.size)
    expect(html.match(/<time\b/g)).toHaveLength(uniqueDates.size)
    for (const entry of CHANGELOG) {
      expect(html).toContain(`id="release-${entry.id}"`)
    }
  })
})
