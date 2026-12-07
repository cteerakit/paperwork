import { Download, Eye } from "lucide-react"
import { useId, useImperativeHandle, useRef, useState, type Ref } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import { NumberField, RangeField } from "@/components/fields"
import { Spinner } from "@/components/Spinner"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { downloadPdf, outputName } from "@/lib/download"
import { errorMessage } from "@/lib/errors"
import { loadPdf } from "@/lib/pdf/load"
import { PageRangeError, parseRanges } from "@/lib/pdf/ranges"
import { addTextWatermark, type TextWatermarkOptions } from "@/lib/pdf/watermark"
import type { Reader } from "./reader"

export default function WatermarkPanel({
  reader,
  ref,
  source,
}: {
  reader: Reader
  ref: Ref<() => void>
  source: () => Promise<{ bytes: Uint8Array; pageCount?: number }>
}) {
  const { t, i18n } = useTranslation()
  const id = useId()
  const [text, setText] = useState(() => t("tools.watermark.defaultText"))
  const [fontSize, setFontSize] = useState(56)
  const [color, setColor] = useState("#dc2626")
  const [opacity, setOpacity] = useState(20)
  const [angle, setAngle] = useState(45)
  const [layout, setLayout] = useState<TextWatermarkOptions["layout"]>("center")
  const [range, setRange] = useState("")
  const [rangeError, setRangeError] = useState<string>()
  const [busy, setBusy] = useState<"preview" | "download" | null>(null)
  const [previewing, setPreviewing] = useState(false)
  const previewRequest = useRef<AbortController>(null)
  const previewButton = useRef<HTMLButtonElement>(null)
  const running = useRef(false)

  const closePreview = () => {
    previewRequest.current?.abort()
    reader.closePreview()
    setPreviewing(false)
  }
  useImperativeHandle(ref, () => closePreview)

  const run = async (action: "preview" | "download") => {
    if (running.current || !text.trim()) return
    const request = new AbortController()
    if (action === "preview") previewRequest.current = request
    running.current = true
    setBusy(action)
    setRangeError(undefined)
    try {
      const { bytes, pageCount } = await source()
      const pages = parseRanges(range, pageCount ?? (await loadPdf(bytes)).getPageCount())
      if (!pages.length) throw new PageRangeError("empty")
      const result = await addTextWatermark(bytes, {
        text, fontSize, color, opacity: opacity / 100, angle, layout, pages,
        bold: true,
        lang: i18n.resolvedLanguage,
      })
      if (request.signal.aborted) return
      if (result.missing.length) {
        toast.warning(t("common.missingChars", { chars: result.missing.join(" ") }))
      }
      const name = outputName(reader.name, "watermarked")
      if (action === "preview") {
        await reader.showPreview(result.bytes, pages[0] + 1, name, request.signal)
        if (!request.signal.aborted) setPreviewing(true)
      } else downloadPdf(result.bytes, name)
    } catch (error) {
      if (request.signal.aborted) return
      if (error instanceof PageRangeError) setRangeError(t(`errors.range.${error.code}`, error.values))
      else toast.error(errorMessage(t, error))
    } finally {
      running.current = false
      setBusy(null)
    }
  }

  const valid = Boolean(text.trim()) && [fontSize, opacity, angle].every(Number.isFinite)

  return (
    <form
      aria-labelledby="paperwork-tool-title"
      className="p-4 pt-1"
      onSubmit={(event) => {
        event.preventDefault()
        void run("download")
      }}
    >
      <fieldset disabled={Boolean(busy)} className="grid min-w-0 gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-text`}>{t("tools.watermark.text")}</Label>
          <Textarea id={`${id}-text`} value={text} required rows={3} onChange={(event) => setText(event.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-layout`}>{t("tools.watermark.layout")}</Label>
          <select
            id={`${id}-layout`}
            className="h-9 rounded-lg border bg-card px-2 text-sm"
            value={layout}
            onChange={(event) => setLayout(event.target.value === "tile" ? "tile" : "center")}
          >
            <option value="center">{t("tools.watermark.center")}</option>
            <option value="tile">{t("tools.watermark.tile")}</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-color`}>{t("common.color")}</Label>
          <input
            id={`${id}-color`}
            type="color"
            className="h-8 w-12 cursor-pointer rounded-md border bg-transparent p-0.5"
            value={color}
            onChange={(event) => setColor(event.target.value)}
          />
        </div>
        <NumberField label={`${t("common.fontSize")} (pt)`} value={fontSize} min={8} max={300} onChange={setFontSize} />
        <NumberField label={`${t("editor.props.opacity")} (%)`} value={opacity} min={1} max={100} onChange={setOpacity} />
        <NumberField label={`${t("tools.watermark.angle")} (°)`} value={angle} min={-180} max={180} onChange={setAngle} />
        <RangeField value={range} error={rangeError} onChange={(value) => {
          setRange(value)
          setRangeError(undefined)
        }} />
        <div className="flex flex-wrap gap-2">
          <Button
            ref={previewButton}
            type="button"
            variant="outline"
            disabled={!valid}
            onClick={(event) => {
              if (event.currentTarget.form?.reportValidity()) void run("preview")
            }}
          >
            {busy === "preview" ? <Spinner className="size-4 text-current" /> : <Eye />}
            {t("extension.previewWatermark")}
          </Button>
          <Button type="submit" disabled={!valid}>
            {busy === "download" ? <Spinner className="size-4 text-current" /> : <Download />}
            {t("common.download")}
          </Button>
        </div>
      </fieldset>
      {previewing && (
        <Button
          className="mt-2"
          type="button"
          variant="ghost"
          onClick={() => {
            closePreview()
            previewButton.current?.focus()
          }}
        >
          {t("extension.backToDocument")}
        </Button>
      )}
    </form>
  )
}
