import { useEffect, useState, type ComponentType } from "react"
import { ToolWorkspacePlaceholder } from "@/components/ToolLayout"
import { getLoadedTool, loadTool, type ToolKey } from "@/tools/loaders"

/**
 * A tool, loaded when first needed. Keeps the prerendered placeholder untouched during hydration,
 * then swaps in the tool. Give it the tool's id as `key`, so switching tools starts fresh.
 */
export function ToolWorkspace({ id }: { id: ToolKey }) {
  const [Tool, setTool] = useState<ComponentType | null>(() => getLoadedTool(id) ?? null)
  useEffect(() => {
    let active = true
    void loadTool(id).then((component) => {
      if (active) setTool(() => component)
    })
    return () => {
      active = false
    }
  }, [id])
  return Tool ? <Tool /> : <ToolWorkspacePlaceholder />
}
