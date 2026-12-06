import { Download, RotateCcw, RotateCw, Undo2 } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import { FileBar } from "@/components/FileBar"
import { FileDropzone } from "@/components/FileDropzone"
import { PageCard, PageGrid } from "@/components/PageCard"
import { ResultActions } from "@/components/ResultActions"
import { Spinner } from "@/components/Spinner"
import { Button } from "@/components/ui/button"
import { usePdfFile, useTask } from "@/hooks/usePdfFile"
import { useResult } from "@/hooks/useResult"
import { outputName } from "@/lib/download"
import { rotatePages } from "@/lib/pdf/pages"
import type { LoadedPdf } from "@/lib/render/pdfjs"

export default function Rotate() {
  const { pdf, loading, open, reset } = usePdfFile()
  if (pdf) return <Editor pdf={pdf} onClose={reset} />
  return loading ? (
    <div className="grid h-64 place-items-center">
      <Spinner />
    </div>
  ) : (
    <FileDropzone onFiles={([file]) => open(file)} />
  )
}

function Editor({ pdf, onClose }: { pdf: LoadedPdf; onClose: () => void }) {
  const { t } = useTranslation()
  const { busy, run } = useTask()
  const { result, deliver } = useResult()
  // Clockwise degrees added to each page. Not wrapped at 360, so thumbnails always turn the short way.
  const [rotations, setRotations] = useState(() => pdf.pageSizes.map(() => 0))
  const [selected, setSelected] = useState<ReadonlySet<number>>(new Set())
  const changed = rotations.some((rotation) => rotation % 360 !== 0)

  /** Turns one page, or the selected pages, or every page when none are selected. */
  const rotate = (delta: number, page?: number) =>
    setRotations((list) =>
      list.map((rotation, index) => {
        const included = page === undefined ? selected.size === 0 || selected.has(index) : page === index
        return included ? rotation + delta : rotation
      })
    )

  const toggle = (index: number) =>
    setSelected((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })

  const save = () =>
    run(async () => {
      deliver(await rotatePages(pdf.bytes, rotations), outputName(pdf.name, "rotated"))
      toast.success(t("common.done"))
    })

  return (
    <div className="grid gap-4">
      <FileBar pdf={pdf} onClose={onClose} />
      {result && <ResultActions result={result} tool="rotate" />}
      <div className="sticky top-14 z-30 -mx-1 flex flex-wrap items-center gap-2 rounded-lg border bg-background/95 p-2 backdrop-blur">
        <Button variant="outline" size="sm" onClick={() => rotate(-90)}>
          <RotateCcw />
          {t("tools.organize.rotateLeft")}
        </Button>
        <Button variant="outline" size="sm" onClick={() => rotate(90)}>
          <RotateCw />
          {t("tools.organize.rotateRight")}
        </Button>
        <span className="text-sm text-muted-foreground" role="status">
          {selected.size ? t("common.selectedCount", { count: selected.size }) : t("common.allPages")}
        </span>
        {selected.size > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
            {t("common.selectNone")}
          </Button>
        )}
        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            disabled={!changed}
            onClick={() => setRotations(pdf.pageSizes.map(() => 0))}
          >
            <Undo2 />
            {t("common.reset")}
          </Button>
          <Button size="sm" onClick={save} disabled={busy || !changed}>
            {busy ? <Spinner className="size-4 text-current" /> : <Download />}
            {t("common.save")}
          </Button>
        </div>
        <p className="w-full px-1 text-xs text-muted-foreground">{t("tools.rotate.hint")}</p>
      </div>
      <PageGrid>
        {rotations.map((rotation, index) => (
          <PageCard
            key={index}
            pdf={pdf}
            index={index}
            rotation={rotation}
            selected={selected.has(index)}
            onToggle={() => toggle(index)}
          >
            <Button
              variant="secondary"
              size="icon-xs"
              onClick={() => rotate(-90, index)}
              aria-label={`${t("tools.organize.rotateLeft")} (${index + 1})`}
            >
              <RotateCcw />
            </Button>
            <Button
              variant="secondary"
              size="icon-xs"
              onClick={() => rotate(90, index)}
              aria-label={`${t("tools.organize.rotateRight")} (${index + 1})`}
            >
              <RotateCw />
            </Button>
          </PageCard>
        ))}
      </PageGrid>
    </div>
  )
}
