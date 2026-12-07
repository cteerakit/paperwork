export type SidebarSide = "left" | "right"

const KEY = "sidebarSide"
const sideFrom = (value: unknown): SidebarSide => value === "right" ? "right" : "left"

export function saveSidebarSide(side: SidebarSide) {
  return chrome.storage.local.set({ [KEY]: side })
}

export function watchSidebarSide(update: (side: SidebarSide) => void, onError: (error: unknown) => void) {
  let active = true
  let observedChange = false
  const listener: chrome.storage.ChangeListener = (changes, area) => {
    if (area !== "local" || !changes[KEY]) return
    observedChange = true
    update(sideFrom(changes[KEY].newValue))
  }
  chrome.storage.onChanged.addListener(listener)
  void (async () => {
    try {
      const values = await chrome.storage.local.get(KEY)
      if (active && !observedChange) update(sideFrom(values[KEY]))
    } catch (error) {
      if (active && !observedChange) onError(error)
    }
  })()
  return () => {
    active = false
    chrome.storage.onChanged.removeListener(listener)
  }
}
