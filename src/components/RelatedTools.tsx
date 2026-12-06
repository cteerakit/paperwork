import { useTranslation } from "react-i18next"
import { Link } from "@/lib/routing"
import { TOOLS, type ToolInfo } from "@/tools/registry"

export const RELATED_TOOLS = {
  merge: ["split", "organize", "compress", "fromImages"],
  split: ["extractPages", "deletePages", "merge", "organize"],
  compress: ["merge", "split", "fromImages", "toImages"],
  toImages: ["fromImages", "split", "compress", "organize"],
  fromImages: ["toImages", "merge", "compress", "organize"],
  sign: ["annotate", "watermark", "protect", "compress"],
  annotate: ["sign", "redact", "watermark", "organize"],
  organize: ["rotate", "deletePages", "extractPages", "merge"],
  rotate: ["organize", "deletePages", "merge", "compress"],
  deletePages: ["extractPages", "organize", "rotate", "split"],
  extractPages: ["split", "deletePages", "merge", "organize"],
  unlock: ["protect", "removeMetadata", "merge", "compress"],
  protect: ["unlock", "redact", "removeMetadata", "sign"],
  removeMetadata: ["redact", "protect", "unlock", "compress"],
  redact: ["removeMetadata", "protect", "annotate", "split"],
  watermark: ["sign", "annotate", "pageNumbers", "protect"],
  pageNumbers: ["organize", "merge", "watermark", "split"],
} as const satisfies Record<ToolInfo["id"], readonly ToolInfo["id"][]>

const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]))

export function RelatedTools({ tools }: { tools: readonly ToolInfo["id"][] }) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t("seo.related")}>
      <h2 className="text-lg font-semibold">{t("seo.related")}</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {tools.map((id) => {
          const { path, icon: Icon, accent } = TOOL_BY_ID.get(id)!
          return (
            <li key={id}>
              <Link
                to={path}
                className="flex h-full items-start gap-3 rounded-xl border bg-card p-3.5 transition-colors hover:border-foreground/20 hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span
                  className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg ${accent}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">
                    {t(`tools.${id}.title`)}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                    {t(`tools.${id}.description`)}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
