import { FileOutput, Trash2 } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import { usePageRange } from "@/components/fields"
import { FileBar } from "@/components/FileBar"
import { FileDropzone } from "@/components/FileDropzone"
import { PageCard, PageGrid } from "@/components/PageCard"
import { ResultActions } from "@/components/ResultActions"
import { Spinner } from "@/components/Spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { usePdfFile, useTask } from "@/hooks/usePdfFile"
import { useResult } from "@/hooks/useResult"
import { outputName } from "@/lib/download"
import { keepPages } from "@/lib/pdf/pages"
import { formatRanges } from "@/lib/pdf/ranges"
import type { LoadedPdf } from "@/lib/render/pdfjs"
import { cn } from "@/lib/utils"

type PickerTool = "deletePages" | "extractPages"

/** Pick pages by clicking or typing, then delete them or keep only them. */
export function PagePicker({ tool }: { tool: PickerTool }) {
  const { pdf, loading, open, reset } = usePdfFile()
  if (pdf) return <Picker tool={tool} pdf={pdf} onClose={reset} />
  return loading ? (
    <div className="grid h-64 place-items-center">
      <Spinner />
    </div>
  ) : (
    <FileDropzone onFiles={([file]) => open(file)} />
  )
}

function Picker({ tool, pdf, onClose }: { tool: PickerTool; pdf: LoadedPdf; onClose: () => void }) {
  const { t } = useTranslation()
  const { busy, run } = useTask()
  const { result, deliver } = useResult()
  const deleting = tool === "deletePages"
  // The typed range is the selection; clicking a page rewrites it.
  const [range, setRange] = useState("")
  const { pages, error: rangeError } = usePageRange(range, pdf.pageCount)
  // An empty range means every page elsewhere, but here nothing is picked yet.
  const empty = range.trim() === ""
  const selected = new Set(empty ? [] : pages)
  const error = empty
    ? undefined
    : (rangeError ?? (deleting && selected.size === pdf.pageCount ? t("tools.organize.keepOne") : undefined))

  const select = (indices: Iterable<number>) => setRange(formatRanges([...indices].sort((a, b) => a - b)))
  const toggle = (index: number) => {
    const next = new Set(selected)
    if (!next.delete(index)) next.add(index)
    select(next)
  }

  const save = () =>
    run(async () => {
      const kept = pdf.pageSizes.map((_, index) => index).filter((index) => selected.has(index) !== deleting)
      deliver(await keepPages(pdf.bytes, kept), outputName(pdf.name, deleting ? "pages-deleted" : "extracted"))
      toast.success(t("common.done"))
    })

  return (
    <div className="grid gap-4">
      <FileBar pdf={pdf} onClose={onClose} />
      {result && <ResultActions result={result} tool={tool} />}
      <div className="sticky top-14 z-30 -mx-1 flex flex-wrap items-center gap-2 rounded-lg border bg-background/95 p-2 backdrop-blur">
        <Input
          value={range}
          onChange={(e) => setRange(e.target.value)}
          placeholder={t(`tools.${tool}.pages`)}
          aria-label={t(`tools.${tool}.pages`)}
          aria-invalid={Boolean(error)}
          className="w-full sm:w-56"
        />
        {!deleting && (
          <Button variant="ghost" size="sm" onClick={() => select(pdf.pageSizes.keys())}>
            {t("common.selectAll")}
          </Button>
        )}
        <Button variant="ghost" size="sm" disabled={empty} onClick={() => setRange("")}>
          {t("common.selectNone")}
        </Button>
        <Button
          size="sm"
          variant={deleting ? "destructive" : "default"}
          className="ml-auto"
          onClick={save}
          disabled={busy || selected.size === 0 || Boolean(error)}
        >
          {busy ? <Spinner className="size-4 text-current" /> : deleting ? <Trash2 /> : <FileOutput />}
          {t(`tools.${tool}.action`, { count: selected.size })}
        </Button>
        <p className={cn("w-full px-1 text-xs", error ? "text-destructive" : "text-muted-foreground")} role="status">
          {error ?? t("common.pickPagesHint")}
        </p>
      </div>
      <PageGrid>
        {pdf.pageSizes.map((_, index) => (
          <PageCard
            key={index}
            pdf={pdf}
            index={index}
            selected={selected.has(index)}
            destructive={deleting}
            onToggle={() => toggle(index)}
          />
        ))}
      </PageGrid>
    </div>
  )
}
