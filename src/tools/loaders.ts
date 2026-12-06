import type { ComponentType } from "react"

export const toolLoaders = {
  unlock: () => import("./Unlock"),
  protect: () => import("./Protect"),
  removeMetadata: () => import("./RemoveMetadata"),
  redact: () => import("./Redact"),
  organize: () => import("./Organize"),
  rotate: () => import("./Rotate"),
  deletePages: () => import("./DeletePages"),
  extractPages: () => import("./ExtractPages"),
  merge: () => import("./Merge"),
  split: () => import("./Split"),
  compress: () => import("./Compress"),
  toImages: () => import("./ToImages"),
  fromImages: () => import("./FromImages"),
  pageNumbers: () => import("./PageNumbers"),
  watermark: () => import("./Watermark"),
  sign: () => import("./Sign"),
  annotate: () => import("./Annotate"),
}

export type ToolKey = keyof typeof toolLoaders

const loadedTools = new Map<ToolKey, ComponentType>()

export function getLoadedTool(id: ToolKey): ComponentType | undefined {
  return loadedTools.get(id)
}

export function loadTool(id: ToolKey): Promise<ComponentType> {
  const cached = loadedTools.get(id)
  if (cached) return Promise.resolve(cached)
  return toolLoaders[id]().then((mod) => {
    loadedTools.set(id, mod.default)
    return mod.default
  })
}

export function preloadTool(id: ToolKey) {
  // Speculation must not surface a network error before the user navigates.
  void loadTool(id).catch(() => {})
}
