import { useEffect, useState, useSyncExternalStore } from "react"
import { useTranslation } from "react-i18next"
import { ShareIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { dismiss, getInstallMethod, install, subscribe } from "@/lib/installPrompt"

/** Waits this long after the page opens, so the offer doesn't greet the visitor before the page does. */
const DELAY = 4000

/**
 * Offers to install Paperwork as an app, once per browser and only after the visitor's second finished
 * task: dismissing it, or installing, hides it for good. It never shows in the installed app, and in
 * Chrome and Edge only while the app isn't installed.
 */
export function InstallPrompt() {
  const { t } = useTranslation()
  const method = useSyncExternalStore(subscribe, getInstallMethod, () => null)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), DELAY)
    return () => window.clearTimeout(timer)
  }, [])

  if (!ready || !method) return null

  async function onInstall() {
    setBusy(true)
    try {
      await install()
    } finally {
      setBusy(false)
    }
  }

  return (
    <aside
      aria-labelledby="install-prompt-title"
      className="relative rounded-xl border bg-background p-4 pr-10 shadow-lg"
    >
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-2 right-2"
        aria-label={t("install.dismiss")}
        onClick={dismiss}
      >
        <XIcon />
      </Button>
      <div className="flex gap-3">
        <img src="/pwa-192.png" alt="" className="size-10 shrink-0 rounded-lg" />
        <div>
          <p id="install-prompt-title" className="font-semibold">
            {t("install.title")}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {method === "ios" ? (
              <>
                {t("install.iosBefore")}
                <ShareIcon
                  aria-label={t("install.share")}
                  className="mx-1 inline size-4 align-text-bottom text-foreground"
                />
                {t("install.iosAfter")}
              </>
            ) : method === "macSafari" ? (
              t("install.macSafari")
            ) : (
              t("install.description")
            )}
          </p>
        </div>
      </div>
      {method === "prompt" ? (
        <div className="mt-3 flex gap-2">
          <Button disabled={busy} onClick={() => void onInstall()}>
            {t("install.install")}
          </Button>
          <Button variant="outline" disabled={busy} onClick={dismiss}>
            {t("install.noThanks")}
          </Button>
        </div>
      ) : (
        <div className="mt-3">
          <Button variant="outline" onClick={dismiss}>
            {t("install.gotIt")}
          </Button>
        </div>
      )}
    </aside>
  )
}
