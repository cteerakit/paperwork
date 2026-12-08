import { MessageSquarePlus, ShieldCheck } from "lucide-react"
import { useTranslation } from "react-i18next"
import { GetApp } from "@/components/GetApp"
import { ToolFilter, useToolFilter } from "@/components/ToolFilter"
import { Link } from "@/lib/routing"
import { TOOLS } from "./registry"
import { preloadTool } from "./loaders"

const toolCardClassName =
  "rounded-xl border bg-card p-4 break-words transition-all sm:p-5 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

export function Home() {
  const { t } = useTranslation()
  const [filter, setFilter] = useToolFilter()
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t(__NATIVE_APP__ ? "home.titleApp" : "home.title")}</h1>
        <p className="mt-3 text-muted-foreground text-pretty">{t("home.subtitle")}</p>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="size-4" />
          {t("common.privacy")}
        </p>
      </div>

      <ToolFilter value={filter} onChange={setFilter} />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {TOOLS.filter(({ category }) => filter === "all" || category === filter).map(({ id, path, icon: Icon, accent }) => (
          <Link
            key={id}
            to={path}
            onPointerEnter={() => preloadTool(id)}
            onFocus={() => preloadTool(id)}
            onTouchStart={() => preloadTool(id)}
            className={toolCardClassName}
          >
            <div className={`grid size-10 place-items-center rounded-lg ${accent}`}>
              <Icon className="size-5" />
            </div>
            <h2 className="mt-4 font-medium">{t(`tools.${id}.title`)}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(`tools.${id}.description`)}</p>
          </Link>
        ))}
        <button
          type="button"
          onClick={() => window.ShippedFeedback?.open()}
          className={`${toolCardClassName} flex cursor-pointer flex-col items-start border-dashed text-left`}
        >
          <span className="grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
            <MessageSquarePlus aria-hidden="true" className="size-5" />
          </span>
          <span className="mt-4 font-medium">{t("home.suggestToolTitle")}</span>
          <span className="mt-1 text-sm text-muted-foreground">{t("home.suggestToolDescription")}</span>
        </button>
      </div>

      {!__NATIVE_APP__ && <GetApp />}
    </div>
  )
}
