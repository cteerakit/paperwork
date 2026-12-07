import { ExternalLink, LayoutGrid, ShieldCheck, Star, type LucideIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import { useTranslation } from "react-i18next"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { i18nReady } from "@/i18n"
import { SITE_URL } from "@/lib/social"
import { cn } from "@/lib/utils"
import { saveSidebarSide, watchSidebarSide, type SidebarSide } from "./sidebarSide"

const PDF = "application/pdf"

/** The store gives the published extension its own id, so this only leads somewhere once installed from there. */
const REVIEW_URL = `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`

/** A small drawing of the reader with Paperwork on one side. */
function ReaderSketch({ side }: { side: SidebarSide }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex h-14 w-full overflow-hidden rounded-md bg-background", side === "right" && "flex-row-reverse")}
    >
      <span className="grid w-1/4 content-start gap-1 bg-foreground/15 p-1.5 transition-colors group-has-checked:bg-primary">
        <span className="h-2 rounded-[2px] bg-background/60" />
        <span className="h-2 rounded-[2px] bg-background/60" />
        <span className="h-2 rounded-[2px] bg-background/60" />
      </span>
      <span className="flex flex-1 justify-center pt-2">
        <span className="grid w-9 content-start gap-1 rounded-t-[2px] bg-foreground/80 p-1.5">
          <span className="h-0.5 w-2/3 bg-background/60" />
          <span className="h-0.5 bg-background/30" />
          <span className="h-0.5 bg-background/30" />
          <span className="h-0.5 bg-background/30" />
        </span>
      </span>
    </span>
  )
}

function LinkRow({ href, icon: Icon, title, hint }: { href: string; icon: LucideIcon; title: string; hint: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-lg px-2 py-2 outline-none hover:bg-card focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-xs text-muted-foreground">{hint}</span>
      </span>
      <ExternalLink aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground" />
    </a>
  )
}

/** The toolbar button's menu: settings for the panel, and links to the website and the store. */
function Popup() {
  const { t } = useTranslation()
  const [enabled, setEnabled] = useState<boolean>()
  const [side, setSide] = useState<SidebarSide>()
  const [savingSide, setSavingSide] = useState(false)
  const [sideError, setSideError] = useState(false)

  useEffect(() => watchSidebarSide(setSide, (error) => {
    console.error(error)
    setSide("left")
    setSideError(true)
  }), [])

  const changeSide = async (next: SidebarSide) => {
    setSavingSide(true)
    setSideError(false)
    try {
      await saveSidebarSide(next)
      setSide(next)
    } catch (error) {
      console.error(error)
      setSideError(true)
    } finally {
      setSavingSide(false)
    }
  }

  useEffect(() => {
    void chrome.mimeHandler.getMimeHandlerOptions(PDF).then((options) => setEnabled(options.enabled ?? true))
  }, [])

  const change = async (next: boolean) => {
    setEnabled(next)
    try {
      await chrome.mimeHandler.setMimeHandlerOptions(PDF, { enabled: next })
    } catch (error) {
      console.error(error)
      setEnabled(!next)
    }
  }

  return (
    <main>
      <header className="flex items-center gap-2.5 px-4 pt-4 pb-4">
        <img src="/icons/48.png" width={24} height={24} alt="" />
        <h1 className="text-base font-semibold">Paperwork</h1>
      </header>

      <div className="grid gap-5 px-4 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="grid gap-1">
            <Label htmlFor="enabled" className="leading-snug">{t("extension.enabled")}</Label>
            <p id="enabled-hint" className="text-xs text-muted-foreground">{t("extension.enabledHint")}</p>
          </div>
          <Switch
            id="enabled"
            aria-describedby="enabled-hint"
            className="mt-0.5"
            checked={enabled ?? true}
            disabled={enabled === undefined}
            onCheckedChange={(next) => void change(next)}
          />
        </div>

        <fieldset disabled={side === undefined || savingSide} className="min-w-0">
          <legend className="mb-2 text-sm font-medium">{t("extension.sidebarSide")}</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["left", "right"] as const).map((option) => (
              <label
                key={option}
                className="group grid cursor-pointer gap-1.5 rounded-lg bg-card p-1.5 text-center text-xs text-muted-foreground ring-1 ring-border transition-colors hover:text-foreground has-checked:text-foreground has-checked:ring-2 has-checked:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  name="sidebar-side"
                  value={option}
                  checked={side === option}
                  onChange={() => void changeSide(option)}
                  className="sr-only"
                />
                <ReaderSketch side={option} />
                {t(`extension.side.${option}`)}
              </label>
            ))}
          </div>
          {sideError && <p role="alert" className="mt-2 text-xs text-destructive">{t("errors.generic")}</p>}
        </fieldset>
      </div>

      <nav aria-label="Paperwork" className="grid border-t p-2">
        <LinkRow href={SITE_URL} icon={LayoutGrid} title={t("extension.openToolkit")} hint={t("extension.openToolkitHint")} />
        <LinkRow href={REVIEW_URL} icon={Star} title={t("extension.review")} hint={t("extension.reviewHint")} />
      </nav>

      <p className="flex items-center gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />
        {t("common.privacy")}
      </p>
    </main>
  )
}

await i18nReady
createRoot(document.getElementById("root")!).render(<Popup />)
