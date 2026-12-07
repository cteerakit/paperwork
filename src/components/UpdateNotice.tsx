import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { useFormat } from "@/hooks/useFormat"

/** Offers a new version of the app. Shared by the website (PwaUpdate) and the desktop app (DesktopUpdate). */
export function UpdateNotice({
  updating,
  progress,
  failed,
  onUpdate,
  onLater,
}: {
  updating: boolean
  /** How much of the update has downloaded, from 0 to 1, when that is known. */
  progress?: number
  failed: boolean
  onUpdate: () => void
  onLater: () => void
}) {
  const { t } = useTranslation()
  const { percent } = useFormat()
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
      <div className="mt-3 flex items-center gap-2">
        <Button disabled={updating} onClick={onUpdate}>
          {t("pwa.update")}
        </Button>
        <Button variant="outline" disabled={updating} onClick={onLater}>
          {t("pwa.later")}
        </Button>
        {/* Not announced: a screen reader would read out every step. */}
        {updating && progress !== undefined && (
          <span aria-hidden="true" className="ml-auto text-sm text-muted-foreground tabular-nums">
            {percent(progress)}
          </span>
        )}
      </div>
    </aside>
  )
}
