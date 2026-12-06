import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { Checkbox } from "@/components/Checkbox"
import { PageThumbnail } from "@/components/PageThumbnail"
import type { LoadedPdf } from "@/lib/render/pdfjs"
import { cn } from "@/lib/utils"

/** Lays out {@link PageCard}s. */
export function PageGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3">{children}</div>
}

/** A page thumbnail that can be selected by clicking anywhere on it. */
export function PageCard({
  pdf,
  index,
  selected,
  onToggle,
  rotation,
  destructive = false,
  children,
}: {
  pdf: LoadedPdf
  /** 0-based page index. */
  index: number
  selected: boolean
  onToggle: () => void
  rotation?: number
  /** Shows a selected page as one that will be removed. */
  destructive?: boolean
  /** Buttons under the thumbnail. */
  children?: ReactNode
}) {
  const { t } = useTranslation()
  return (
    <div
      className={cn(
        "flex cursor-pointer flex-col items-center gap-2 rounded-lg border bg-card p-3",
        selected &&
          (destructive ? "border-destructive ring-2 ring-destructive/30" : "border-primary ring-2 ring-primary/30")
      )}
      onClick={onToggle}
    >
      <PageThumbnail
        doc={pdf.doc}
        index={index}
        box={136}
        size={pdf.pageSizes[index]}
        rotation={rotation}
        className={cn("transition-opacity", selected && destructive && "opacity-40")}
      />
      <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
        <Checkbox checked={selected} onChange={onToggle} label={t("common.selectPage", { n: index + 1 })} />
        {children && (
          <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
            {children}
          </div>
        )}
        <span className="tabular-nums">{index + 1}</span>
      </div>
    </div>
  )
}
