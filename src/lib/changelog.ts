export type ChangeType = "new" | "improved"

export interface ChangelogEntry {
  /** Translation key under "changelog.entries.<id>". */
  id: string
  /** ISO date (UTC) the release shipped. */
  date: string
  /** Item keys under "changelog.entries.<id>.items". */
  items: { key: string; type: ChangeType }[]
}

export interface ChangelogDay {
  /** ISO date (UTC) the releases shipped. */
  date: string
  entries: ChangelogEntry[]
}

/** Group changelog entries that share a date, preserving order. */
export function groupChangelogByDate(
  entries: readonly ChangelogEntry[] = CHANGELOG
): ChangelogDay[] {
  const days: ChangelogDay[] = []
  const byDate = new Map<string, ChangelogDay>()

  for (const entry of entries) {
    const existing = byDate.get(entry.date)
    if (existing) {
      existing.entries.push(entry)
    } else {
      const day: ChangelogDay = { date: entry.date, entries: [entry] }
      byDate.set(entry.date, day)
      days.push(day)
    }
  }

  return days
}

/** Newest first. Add new releases at the top, with copy in every locale. */
export const CHANGELOG: ChangelogEntry[] = [
  {
    id: "securityTools",
    date: "2026-12-07",
    items: [
      { key: "passwords", type: "improved" },
      { key: "metadata", type: "improved" },
    ],
  },
  {
    id: "pageTools",
    date: "2026-12-07",
    items: [
      { key: "rotate", type: "new" },
      { key: "delete", type: "new" },
      { key: "extract", type: "new" },
    ],
  },
  {
    id: "guides",
    date: "2026-12-07",
    items: [
      { key: "guides", type: "new" },
      { key: "related", type: "improved" },
      { key: "previews", type: "improved" },
      { key: "speed", type: "improved" },
      { key: "updates", type: "improved" },
    ],
  },
  {
    id: "statistics",
    date: "2026-12-06",
    items: [{ key: "statistics", type: "improved" }],
  },
  {
    id: "installPrompt",
    date: "2026-12-06",
    items: [
      { key: "install", type: "new" },
      { key: "timing", type: "improved" },
    ],
  },
  {
    id: "moreLanguages",
    date: "2026-12-06",
    items: [
      { key: "languages", type: "new" },
      { key: "guides", type: "new" },
      { key: "icon", type: "improved" },
      { key: "updates", type: "improved" },
    ],
  },
  {
    id: "feedbackForm",
    date: "2026-11-10",
    items: [
      { key: "feedback", type: "improved" },
      { key: "links", type: "new" },
    ],
  },
  {
    id: "annotateClear",
    date: "2026-11-01",
    items: [{ key: "clear", type: "new" }],
  },
  {
    id: "watermarkControls",
    date: "2026-10-30",
    items: [
      { key: "controls", type: "improved" },
      { key: "fonts", type: "new" },
    ],
  },
  {
    id: "appUpdates",
    date: "2026-10-30",
    items: [{ key: "updates", type: "improved" }],
  },
  {
    id: "privacy",
    date: "2026-10-29",
    items: [
      { key: "privacy", type: "new" },
      { key: "clean", type: "new" },
      { key: "redact", type: "improved" },
      { key: "autosave", type: "improved" },
      { key: "security", type: "improved" },
    ],
  },
  {
    id: "imagesToPdf",
    date: "2026-10-29",
    items: [{ key: "imagesToPdf", type: "new" }],
  },
  {
    id: "workflows",
    date: "2026-10-28",
    items: [
      { key: "languages", type: "new" },
      { key: "images", type: "new" },
      { key: "files", type: "new" },
      { key: "continue", type: "new" },
      { key: "signatures", type: "improved" },
      { key: "redact", type: "improved" },
      { key: "compress", type: "improved" },
      { key: "organize", type: "improved" },
      { key: "merge", type: "improved" },
      { key: "changelog", type: "new" },
    ],
  },
  {
    id: "offline",
    date: "2026-10-28",
    items: [
      { key: "install", type: "new" },
      { key: "pricing", type: "new" },
      { key: "previews", type: "improved" },
      { key: "prerender", type: "improved" },
    ],
  },
  {
    id: "protect",
    date: "2026-10-27",
    items: [
      { key: "redact", type: "new" },
      { key: "security", type: "new" },
      { key: "feedback", type: "new" },
      { key: "about", type: "new" },
      { key: "preload", type: "improved" },
    ],
  },
  {
    id: "launch",
    date: "2026-10-27",
    items: [
      { key: "tools", type: "new" },
      { key: "thai", type: "new" },
      { key: "private", type: "new" },
    ],
  },
]
