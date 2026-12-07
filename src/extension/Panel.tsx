import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { rectSortingStrategy, SortableContext, sortableKeyboardCoordinates, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  Download,
  ExternalLink,
  FileOutput,
  Files,
  MessageSquare,
  PanelLeftClose,
  PanelRightClose,
  Redo2,
  RotateCcw,
  RotateCw,
  Stamp,
  Trash2,
  Undo2,
  type LucideIcon,
} from "lucide-react"
import { lazy, Suspense, useEffect, useEffectEvent, useImperativeHandle, useReducer, useRef, useState, type Ref } from "react"
import { createRoot } from "react-dom/client"
import { useTranslation } from "react-i18next"
import { toast, Toaster } from "sonner"
import { Checkbox } from "@/components/Checkbox"
import { PageThumbnail } from "@/components/PageThumbnail"
import { Spinner } from "@/components/Spinner"
import { Button, buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { i18nReady } from "@/i18n"
import { downloadPdf, outputName } from "@/lib/download"
import { errorMessage } from "@/lib/errors"
import { createPageArranger, type PageArranger } from "@/lib/pdf/arrangeClient"
import type { ArrangedPage } from "@/lib/pdf/pages"
import { openPdf, type LoadedPdf } from "@/lib/render/pdfjs"
import { SITE_URL } from "@/lib/social"
import { cn } from "@/lib/utils"
import {
  firstChange,
  historyReducer,
  move,
  originalPages,
  range,
  remove,
  rotate,
  type Pages,
  type Selection,
} from "./pageEdits"
import type { Reader } from "./reader"
import { watchSidebarSide, type SidebarSide } from "./sidebarSide"

/** Quick edits in a row, such as turning a page twice, update the reader once. */
const UPDATE_DELAY = 250

const NONE: Selection = new Set()

const WatermarkPanel = lazy(() => import("./WatermarkPanel"))
const FEEDBACK_URL = new URL("https://shipped.tools/feedback-widget/pcgALWgkYiQB?theme=dark")
const OPEN_TOOL_KEY = "openSidebarTool"

const tools = [
  { id: "organize", title: "tools.organize.title", icon: Files },
  { id: "watermark", title: "tools.watermark.title", icon: Stamp },
] as const

type Tool = (typeof tools)[number]["id"]

export async function mountPanel(host: HTMLElement, reader: Reader, bytes: Uint8Array) {
  await i18nReady
  createRoot(host).render(
    <TooltipProvider>
      <Panel reader={reader} bytes={bytes} />
      <Toaster theme="dark" closeButton position="bottom-center" />
    </TooltipProvider>
  )
}

function IconButton({
  icon: Icon,
  label,
  side = "bottom",
  ...props
}: { icon: LucideIcon; label: string; side?: "bottom" | "left" | "right" | "top" } & Omit<
  React.ComponentProps<typeof Button>,
  "children"
>) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} {...props} />}>
        <Icon />
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  )
}

interface OpenDocument {
  pdf: LoadedPdf
  arranger: PageArranger
}

interface OrganizedDocument {
  pageCount: number
  build: () => Promise<Uint8Array>
}

function Panel({ reader, bytes }: { reader: Reader; bytes: Uint8Array }) {
  const { t } = useTranslation()
  const [activeTool, setActiveTool] = useState<Tool | null>(null)
  /** Stays set while the panel closes, so its contents slide out with it. */
  const [shownTool, setShownTool] = useState<Tool | null>(null)
  /** Only the user's own clicks animate, not the tool reopened with a new PDF. */
  const [animated, setAnimated] = useState(false)
  const [sidebarSide, setSidebarSide] = useState<SidebarSide>("left")
  const tooltipSide = sidebarSide === "left" ? "right" : "left"
  const [watermarkOpened, setWatermarkOpened] = useState(false)
  const [opened, setOpened] = useState<OpenDocument>()
  const [error, setError] = useState<string>()
  const started = useRef(false)
  const choseTool = useRef(false)
  const toolButtons = useRef<Partial<Record<Tool, HTMLButtonElement>>>({})
  const organized = useRef<OrganizedDocument>(null)
  const closeWatermarkPreview = useRef<() => void>(null)
  const feedbackDialog = useRef<HTMLDialogElement>(null)
  const feedbackFrame = useRef<HTMLIFrameElement>(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const selectedTool = tools.find(({ id }) => id === shownTool)

  useEffect(() => watchSidebarSide((side) => {
    document.body.dataset.sidebarSide = side
    setSidebarSide(side)
  }, (error) => console.error(error)), [])

  const openOrganize = async () => {
    if (started.current) return
    started.current = true
    const fail = (reason: unknown) => setError(errorMessage(t, reason))
    const arranger = createPageArranger(bytes.slice())
    arranger.ready.catch(fail)
    try {
      setOpened({ pdf: await openPdf(new File([bytes as BlobPart], reader.name)), arranger })
    } catch (reason) {
      fail(reason)
    }
  }

  const showTool = (tool: Tool | null) => {
    closeWatermarkPreview.current?.()
    setActiveTool(tool)
    if (tool) setShownTool(tool)
    if (tool === "organize") void openOrganize()
    if (tool === "watermark") setWatermarkOpened(true)
  }

  const restoreTool = useEffectEvent((saved: unknown) => {
    if (!choseTool.current && (saved === "organize" || saved === "watermark")) showTool(saved)
  })
  useEffect(() => {
    let mounted = true
    void (async () => {
      try {
        const values = await chrome.storage.local.get(OPEN_TOOL_KEY)
        if (mounted) restoreTool(values[OPEN_TOOL_KEY])
      } catch (error) {
        console.error(error)
      }
    })()
    return () => { mounted = false }
  }, [])

  const selectTool = (tool: Tool | null) => {
    choseTool.current = true
    setAnimated(true)
    showTool(tool)
    void chrome.storage.local.set({ [OPEN_TOOL_KEY]: tool }).catch(console.error)
  }

  const closeTool = () => {
    if (activeTool) toolButtons.current[activeTool]?.focus()
    selectTool(null)
  }

  const onFeedbackMessage = useEffectEvent((event: MessageEvent) => {
    if (
      event.origin === FEEDBACK_URL.origin &&
      event.source === feedbackFrame.current?.contentWindow &&
      event.data === "shipped-feedback:close"
    ) feedbackDialog.current?.close()
  })
  useEffect(() => {
    const listener = (event: MessageEvent) => onFeedbackMessage(event)
    window.addEventListener("message", listener)
    return () => window.removeEventListener("message", listener)
  }, [])

  return (
    <>
      <div className={cn("relative z-10 flex w-11 shrink-0 flex-col items-center bg-background", sidebarSide === "left" ? "border-r" : "border-l")}>
        <div className="flex h-14 w-full items-center justify-center border-b">
          <img src="/icons/48.png" width={24} height={24} alt={activeTool ? "" : "Paperwork"} />
        </div>
        <div className="grid gap-1 py-2">
          {tools.map(({ id, title, icon }) => (
            <IconButton
              key={id}
              ref={(button) => {
                if (button) toolButtons.current[id] = button
              }}
              type="button"
              icon={icon}
              label={t(title)}
              side={tooltipSide}
              aria-controls="paperwork-tool"
              aria-expanded={activeTool === id}
              className={cn(activeTool === id && "bg-accent text-accent-foreground")}
              onClick={() => {
                if (activeTool === id) closeTool()
                else selectTool(id)
              }}
            />
          ))}
        </div>
        <div className="mt-auto grid gap-1 pb-2">
          <IconButton
            icon={MessageSquare}
            type="button"
            label={t("feedback.title")}
            side={tooltipSide}
            aria-controls="paperwork-feedback"
            aria-haspopup="dialog"
            onClick={() => {
              feedbackDialog.current?.showModal()
              setFeedbackOpen(true)
            }}
          />
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("extension.openToolkit")}
                  className={buttonVariants({ variant: "ghost", size: "icon" })}
                />
              }
            >
              <ExternalLink aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent side={tooltipSide}>{t("extension.openToolkit")}</TooltipContent>
          </Tooltip>
        </div>
      </div>
      {/* Hidden rather than removed when closed, so edits and their history stay. */}
      <aside
        id="paperwork-tool"
        className={cn("flex shrink-0 flex-col bg-background", sidebarSide === "left" ? "border-r" : "border-l")}
        inert={!activeTool}
        data-animated={animated || undefined}
        aria-labelledby="paperwork-tool-title"
      >
        <header className="flex h-14 shrink-0 items-center justify-between border-b pr-2 pl-4">
          <h1 className="text-sm font-semibold">Paperwork</h1>
          <IconButton icon={sidebarSide === "left" ? PanelLeftClose : PanelRightClose} label={t("extension.close")} onClick={closeTool} />
        </header>
        <h2 id="paperwork-tool-title" className="shrink-0 px-4 pt-3 pb-2 text-sm font-medium">
          {selectedTool && t(selectedTool.title)}
        </h2>
        <div className={cn("flex min-h-0 flex-1 flex-col", shownTool !== "organize" && "hidden")}>
          {error ? (
            <p role="alert" className="p-4 text-sm text-muted-foreground">{error}</p>
          ) : opened ? (
            <PageEditor {...opened} reader={reader} ref={organized} shortcuts={!feedbackOpen && (!activeTool || activeTool === "organize")} />
          ) : (
            <div className="grid flex-1 place-items-center"><Spinner /></div>
          )}
        </div>
        {watermarkOpened && (
          <div className={cn("min-h-0 flex-1 overflow-y-auto", shownTool !== "watermark" && "hidden")}>
            <Suspense fallback={<div className="grid place-items-center p-4"><Spinner /></div>}>
              <WatermarkPanel
                reader={reader}
                ref={closeWatermarkPreview}
                source={async () => {
                  const document = organized.current
                  return document
                    ? { bytes: await document.build(), pageCount: document.pageCount }
                    : { bytes, pageCount: opened?.pdf.pageCount }
                }}
              />
            </Suspense>
          </div>
        )}
      </aside>
      <dialog
        ref={feedbackDialog}
        id="paperwork-feedback"
        aria-label={t("feedback.title")}
        closedby="any"
        onClose={() => setFeedbackOpen(false)}
        className="m-auto h-[min(44rem,calc(100dvh-2rem))] w-[min(27.5rem,calc(100vw-2rem))] flex-col rounded-xl bg-card text-card-foreground shadow-2xl ring-1 ring-border open:flex backdrop:bg-black/50"
      >
        {feedbackOpen && (
          <iframe
            ref={feedbackFrame}
            src={FEEDBACK_URL.href}
            title={t("feedback.title")}
            referrerPolicy="no-referrer"
            className="feedback-frame block min-h-0 flex-1 border-0"
          />
        )}
      </dialog>
    </>
  )
}

function PageEditor({
  pdf, arranger, reader, ref, shortcuts,
}: OpenDocument & { reader: Reader; ref: Ref<OrganizedDocument>; shortcuts: boolean }) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [original] = useState(() => originalPages(pdf.pageCount))
  const [history, dispatch] = useReducer(historyReducer, { past: [], present: original, future: [] })
  const pages = history.present
  const [selection, setSelected] = useState<Selection>(NONE)
  const [saved, setSaved] = useState(original)
  /** The page last clicked, where a Shift+click starts from. */
  const anchor = useRef<number>(undefined)
  const shown = useRef(original)
  const warned = useRef(false)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  // Undo can bring back a page that was selected when it was deleted, or take one away.
  const selected: Selection = new Set(pages.map(({ index }) => index).filter((index) => selection.has(index)))
  const unsaved = pages !== saved

  const build = (version: Pages) => (version === original ? Promise.resolve(pdf.bytes) : arranger.arrange(version))

  useImperativeHandle(ref, () => ({ pageCount: pages.length, build: () => build(pages) }))

  const updateReader = useEffectEvent(async (version: Pages, isCurrent: () => boolean) => {
    try {
      const bytes = await build(version)
      if (!isCurrent()) return
      const before = shown.current
      shown.current = version
      if (reader.touched && !warned.current) {
        warned.current = true
        toast.info(t("extension.notCarriedOver"), { duration: 10_000 })
      }
      // Without Chrome's own thumbnails, which would repeat the panel's.
      await reader.show(bytes, `page=${firstChange(before, version)}&navpanes=0`, version)
    } catch (error) {
      if (isCurrent()) toast.error(errorMessage(t, error))
    }
  })

  useEffect(() => reader.label(original), [reader, original])
  useEffect(() => {
    if (reader.restore(pages)) {
      shown.current = pages
      return
    }
    let current = true
    const timer = setTimeout(() => void updateReader(pages, () => current), UPDATE_DELAY)
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [reader, pages])

  useEffect(() => {
    if (!unsaved) return
    const ask = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener("beforeunload", ask)
    return () => window.removeEventListener("beforeunload", ask)
  }, [unsaved])

  const run = async (task: () => Promise<void>) => {
    setBusy(true)
    try {
      await task()
    } catch (error) {
      toast.error(errorMessage(t, error))
    } finally {
      setBusy(false)
    }
  }

  const edit = (next: Pages) => dispatch({ type: "edit", pages: next })

  const removePages = (targets: Selection) => {
    if (!targets.size) return
    if (targets.size >= pages.length) toast.warning(t("tools.organize.keepOne"))
    else edit(remove(pages, targets))
  }

  const toggle = (index: number, extend: boolean) => {
    const next = new Set(selected)
    if (extend && anchor.current !== undefined) range(pages, anchor.current, index).forEach((page) => next.add(page))
    else if (!next.delete(index)) next.add(index)
    anchor.current = index
    setSelected(next)
  }

  const save = () =>
    run(async () => {
      downloadPdf(await build(pages), outputName(reader.name, "edited"))
      setSaved(pages)
      if (reader.touched) toast.info(t("extension.notSaved"), { duration: 10_000 })
    })

  const extract = () =>
    run(async () => {
      const chosen = pages.filter(({ index }) => selected.has(index))
      downloadPdf(await arranger.arrange(chosen), outputName(reader.name, "extracted"))
    })

  const onShortcut = useEffectEvent((event: KeyboardEvent) => {
    const command = event.ctrlKey || event.metaKey
    const key = event.key.toLowerCase()
    if (key === "delete" || key === "backspace") removePages(selected)
    else if (key === "escape") setSelected(NONE)
    else if (command && key === "a") setSelected(new Set(pages.map(({ index }) => index)))
    else if (command && (key === "y" || (key === "z" && event.shiftKey))) dispatch({ type: "redo" })
    else if (command && key === "z") dispatch({ type: "undo" })
    else if (command && key === "s") {
      if (unsaved && !busy) void save()
    } else return
    event.preventDefault()
  })
  useEffect(() => {
    if (!shortcuts) return
    const listener = (event: KeyboardEvent) => onShortcut(event)
    window.addEventListener("keydown", listener)
    return () => window.removeEventListener("keydown", listener)
  }, [shortcuts])

  const none = selected.size === 0
  return (
    <>
      <div className="grid shrink-0 gap-1 border-b p-2">
        <div className="flex items-center justify-between gap-2 pl-2 text-xs text-muted-foreground">
          <span aria-live="polite">
            {none ? t("tools.organize.selectHint") : t("common.selectedCount", { count: selected.size })}
          </span>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setSelected(none ? new Set(pages.map(({ index }) => index)) : NONE)}
          >
            {none ? t("common.selectAll") : t("common.selectNone")}
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <IconButton
            icon={RotateCcw}
            label={t("tools.organize.rotateLeft")}
            disabled={none}
            onClick={() => edit(rotate(pages, selected, -90))}
          />
          <IconButton
            icon={RotateCw}
            label={t("tools.organize.rotateRight")}
            disabled={none}
            onClick={() => edit(rotate(pages, selected, 90))}
          />
          <IconButton
            icon={Trash2}
            label={t("common.delete")}
            disabled={none}
            onClick={() => removePages(selected)}
          />
          <Button variant="ghost" className="ml-auto" disabled={none || busy} onClick={() => void extract()}>
            <FileOutput />
            {t("extension.extract")}
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={({ active, over }) => {
            if (over) edit(move(pages, fromId(active.id), fromId(over.id), selected))
          }}
        >
          <SortableContext items={pages.map(({ index }) => toId(index))} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-2 gap-2">
              {pages.map((page, position) => (
                <PageTile
                  key={page.index}
                  pdf={pdf}
                  page={page}
                  position={position}
                  selected={selected.has(page.index)}
                  onToggle={(extend) => toggle(page.index, extend)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <footer className="flex shrink-0 items-center gap-1 border-t p-2">
        <IconButton
          icon={Undo2}
          label={t("editor.undo")}
          side="top"
          disabled={!history.past.length}
          onClick={() => dispatch({ type: "undo" })}
        />
        <IconButton
          icon={Redo2}
          label={t("editor.redo")}
          side="top"
          disabled={!history.future.length}
          onClick={() => dispatch({ type: "redo" })}
        />
        <Button className="ml-auto" disabled={!unsaved || busy} onClick={() => void save()}>
          {busy ? <Spinner className="size-4 text-current" /> : <Download />}
          {t("common.save")}
        </Button>
      </footer>
    </>
  )
}

// dnd-kit treats an id of 0 as missing, so page indices become strings.
const toId = (index: number) => `page-${index}`
const fromId = (id: string | number) => Number(String(id).slice("page-".length))

function PageTile({
  pdf,
  page,
  position,
  selected,
  onToggle,
}: {
  pdf: LoadedPdf
  page: ArrangedPage
  position: number
  selected: boolean
  onToggle: (extend: boolean) => void
}) {
  const { t } = useTranslation()
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: toId(page.index),
  })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "flex cursor-grab touch-none flex-col items-center gap-2 rounded-lg border bg-card p-2 select-none active:cursor-grabbing",
        selected && "border-primary ring-2 ring-primary/30",
        isDragging && "z-10 opacity-80 shadow-lg"
      )}
      {...attributes}
      {...listeners}
      onClick={(event) => onToggle(event.shiftKey)}
    >
      <PageThumbnail
        doc={pdf.doc}
        index={page.index}
        box={116}
        size={pdf.pageSizes[page.index]}
        rotation={page.rotation}
      />
      <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
        <Checkbox
          checked={selected}
          onChange={() => onToggle(false)}
          label={t("common.selectPage", { n: position + 1 })}
        />
        <span className="tabular-nums">
          {position + 1}
          {page.index !== position && (
            <span className="opacity-60"> ({t("tools.organize.was", { n: page.index + 1 })})</span>
          )}
        </span>
      </div>
    </div>
  )
}
