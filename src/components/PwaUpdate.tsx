import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useRegisterSW } from "virtual:pwa-register/react"
import { Button } from "@/components/ui/button"

export function PwaUpdate() {
  const { t } = useTranslation()
  const [registration, setRegistration] = useState<ServiceWorkerRegistration>()
  const [updating, setUpdating] = useState(false)
  const [failed, setFailed] = useState(false)
  const {
    needRefresh: [needRefresh, setNeedRefresh],
  } = useRegisterSW({
    onRegisteredSW(_url, registered) {
      setRegistration(registered)
    },
  })

  useEffect(() => {
    if (!registration) return
    const check = () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        void registration.update().catch(() => {
          // A failed network check leaves the working offline app available.
        })
      }
    }
    check()
    const interval = window.setInterval(check, 60 * 60 * 1000)
    document.addEventListener("visibilitychange", check)
    window.addEventListener("online", check)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", check)
      window.removeEventListener("online", check)
    }
  }, [registration])

  async function update() {
    setUpdating(true)
    setFailed(false)
    try {
      const current =
        registration ?? (await navigator.serviceWorker.getRegistration())
      const waiting = current?.waiting
      // No waiting worker: another tab already activated it, so a reload loads the new version.
      if (!waiting) {
        window.location.reload()
        return
      }
      // The plugin only reloads when this page was already controlled at load time. A first visit
      // or a hard refresh leaves it uncontrolled, so reload ourselves once the new worker is live.
      let finished = false
      let timer = 0
      const cleanup = () => {
        window.clearTimeout(timer)
        waiting.removeEventListener("statechange", onStateChange)
        navigator.serviceWorker.removeEventListener("controllerchange", reload)
      }
      const reload = () => {
        if (finished) return
        finished = true
        cleanup()
        window.location.reload()
      }
      const onStateChange = () => {
        if (waiting.state === "activated" || waiting.state === "redundant") {
          reload()
        }
      }
      waiting.addEventListener("statechange", onStateChange)
      navigator.serviceWorker.addEventListener("controllerchange", reload, {
        once: true,
      })
      if (waiting.state === "activated" || waiting.state === "redundant") {
        reload()
        return
      }
      waiting.postMessage({ type: "SKIP_WAITING" })
      // Give the worker 10s to begin activating; if it is already activating (cleaning up old
      // caches), allow more time before reporting an error.
      const fail = () => {
        if (finished) return
        finished = true
        cleanup()
        setFailed(true)
        setUpdating(false)
      }
      timer = window.setTimeout(() => {
        if (finished) return
        if (waiting.state === "activating") {
          timer = window.setTimeout(fail, 20_000)
          return
        }
        fail()
      }, 10_000)
    } catch {
      setFailed(true)
      setUpdating(false)
    }
  }

  if (!needRefresh) return null

  return (
    <aside
      role="status"
      className="rounded-xl border bg-background p-4 shadow-lg"
    >
      <p className="font-semibold">{t("pwa.title")}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {t("pwa.description")}
      </p>
      {failed && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {t("pwa.error")}
        </p>
      )}
      <div className="mt-3 flex gap-2">
        <Button disabled={updating} onClick={() => void update()}>
          {t("pwa.update")}
        </Button>
        <Button
          variant="outline"
          disabled={updating}
          onClick={() => setNeedRefresh(false)}
        >
          {t("pwa.later")}
        </Button>
      </div>
    </aside>
  )
}
