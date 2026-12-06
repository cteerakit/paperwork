import { ArrowLeft } from "lucide-react"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { setCurrentTool, track } from "@/lib/analytics"
import { Link } from "@/lib/routing"
import { cn } from "@/lib/utils"
import { TOOLS, type ToolInfo } from "@/tools/registry"
import { ToolGuide } from "@/components/ToolGuide"

const ToolWideContext = createContext<((wide: boolean) => void) | null>(null)

/** Expands the enclosing ToolLayout to the wide editor width while active. */
export function useToolWide(wide: boolean) {
  const setWide = useContext(ToolWideContext)
  useEffect(() => {
    setWide?.(wide)
    return () => setWide?.(false)
  }, [setWide, wide])
}

/** Matches FileDropzone's box so hydrating and loading the tool workspace causes zero layout shift. */
export function ToolWorkspacePlaceholder() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-64 items-center justify-center rounded-xl border-2 border-dashed bg-card p-8 text-center text-muted-foreground">
      <p>{t("seo.workspacePlaceholder")}</p>
    </div>
  )
}

interface ToolLayoutProps {
  tool: ToolInfo["id"]
  children: ReactNode
  /** Extra content on the right of the title row (e.g. "Change file"). */
  actions?: ReactNode
  /** Wider layout for editors. */
  wide?: boolean
  /** Landing pages replace the tool's own title, description and guide. */
  title?: string
  description?: string
  guide?: ReactNode
}

export function ToolLayout({
  tool,
  children,
  actions,
  wide: wideProp = false,
  title,
  description,
  guide,
}: ToolLayoutProps) {
  const { t } = useTranslation()
  const [wideState, setWideState] = useState(false)
  const wide = wideProp || wideState
  const info = TOOLS.find((x) => x.id === tool)!
  const Icon = info.icon
  useEffect(() => {
    setCurrentTool(tool)
    track("tool_opened", { tool })
    return () => setCurrentTool(undefined)
  }, [tool])
  return (
    <ToolWideContext.Provider value={setWideState}>
      <div
        className={cn(
          "mx-auto px-4 py-6 sm:py-8",
          wide ? "max-w-[1600px]" : "max-w-6xl"
        )}
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-4" />
          {t("common.allTools")}
        </Link>
        <div className="mt-4 mb-8 flex flex-wrap items-start gap-3 sm:gap-4">
          <div
            className={`grid size-12 shrink-0 place-items-center rounded-xl ${info.accent}`}
          >
            <Icon className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
              {title ?? t(`tools.${tool}.title`)}
            </h1>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {description ?? t(`tools.${tool}.description`)}
            </p>
          </div>
          {actions && (
            <div className="flex w-full min-w-0 flex-wrap gap-2 sm:w-auto">
              {actions}
            </div>
          )}
        </div>
        {children}
        {guide ?? <ToolGuide tool={tool} />}
      </div>
    </ToolWideContext.Provider>
  )
}
