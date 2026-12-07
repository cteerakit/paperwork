/** The page edits the panel offers, as plain functions over the list of pages. */
import type { ArrangedPage } from "@/lib/pdf/pages"

/** The document as edited. Lists are never changed in place, so each one also identifies a version. */
export type Pages = readonly ArrangedPage[]

/** Pages are told apart by their position in the original, which never changes. */
export type Selection = ReadonlySet<number>

export const originalPages = (count: number): Pages =>
  Array.from({ length: count }, (_, index) => ({ index, rotation: 0 }))

export const rotate = (pages: Pages, selected: Selection, delta: number): Pages =>
  pages.map((page) => (selected.has(page.index) ? { ...page, rotation: page.rotation + delta } : page))

export const remove = (pages: Pages, selected: Selection): Pages => pages.filter(({ index }) => !selected.has(index))

/**
 * Drops page `from` where page `to` is. Dragging one of several selected pages takes them all along,
 * in their current order.
 */
export function move(pages: Pages, from: number, to: number, selected: Selection): Pages {
  const moving: Selection = selected.has(from) ? selected : new Set([from])
  if (from === to || moving.has(to)) return pages
  const start = pages.findIndex(({ index }) => index === from)
  const end = pages.findIndex(({ index }) => index === to)
  const rest = remove(pages, moving)
  // Dragging down lands after the page dropped on, dragging up before it, as the preview shows.
  const at = rest.findIndex(({ index }) => index === to) + (start < end ? 1 : 0)
  return [...rest.slice(0, at), ...pages.filter(({ index }) => moving.has(index)), ...rest.slice(at)]
}

/** Every page from one to the other, for Shift+click. */
export function range(pages: Pages, from: number, to: number): number[] {
  const ends = [from, to].map((page) => pages.findIndex(({ index }) => index === page)).sort((a, b) => a - b)
  return pages.slice(Math.max(0, ends[0]), ends[1] + 1).map(({ index }) => index)
}

/** The 1-based page to show after an edit: the first one that isn't what it was. */
export function firstChange(before: Pages, after: Pages): number {
  const at = after.findIndex(
    ({ index, rotation }, i) => index !== before[i]?.index || rotation !== before[i].rotation
  )
  return at === -1 ? Math.max(1, after.length) : at + 1
}

export interface History {
  past: Pages[]
  present: Pages
  future: Pages[]
}

export type HistoryAction = { type: "edit"; pages: Pages } | { type: "undo" } | { type: "redo" }

export function historyReducer(history: History, action: HistoryAction): History {
  const { past, present, future } = history
  switch (action.type) {
    case "edit":
      return action.pages === present ? history : { past: [...past, present], present: action.pages, future: [] }
    case "undo":
      return past.length ? { past: past.slice(0, -1), present: past.at(-1)!, future: [present, ...future] } : history
    case "redo":
      return future.length ? { past: [...past, present], present: future[0], future: future.slice(1) } : history
  }
}
