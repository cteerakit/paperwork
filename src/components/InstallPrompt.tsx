import { useEffect, useState, useSyncExternalStore } from "react"
import { useTranslation } from "react-i18next"
import { ArrowUpRight, ShareIcon, XIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { MICROSOFT_STORE_URL } from "@/lib/appStores"
import { dismiss, getInstallMethod, install, subscribe } from "@/lib/installPrompt"

/** Waits this long after the page opens, so the offer doesn't greet the visitor before the page does. */
const DELAY = 4000

/**
 * Recommends an install option after the visitor's second finished task.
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
  const useMicrosoftStore = method === "microsoftStore"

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
            {useMicrosoftStore ? t("getApp.windows") : t("install.title")}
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
            ) : useMicrosoftStore ? (
              t("getApp.windowsDescription")
            ) : (
              t("install.description")
            )}
          </p>
        </div>
      </div>
      {method === "prompt" || useMicrosoftStore ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {useMicrosoftStore ? (
            <a
              className={buttonVariants()}
              href={MICROSOFT_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft Store
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <Button disabled={busy} onClick={() => void onInstall()}>
              {t("install.install")}
            </Button>
          )}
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
