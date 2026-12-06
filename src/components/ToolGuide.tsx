import { useTranslation } from "react-i18next"
import { Link } from "@/lib/routing"
import { toolGuide } from "@/lib/toolGuide"
import { TOOLS, type ToolInfo } from "@/tools/registry"

const related = {
  merge: ["split", "organize", "compress"],
  split: ["merge", "organize", "redact"],
  compress: ["merge", "split", "organize"],
  toImages: ["split", "compress", "organize"],
  fromImages: ["merge", "compress", "organize"],
  sign: ["annotate", "watermark", "security"],
  annotate: ["sign", "redact", "watermark"],
  organize: ["merge", "split", "pageNumbers"],
  security: ["redact", "sign", "watermark"],
  redact: ["security", "annotate", "split"],
  watermark: ["sign", "annotate", "pageNumbers"],
  pageNumbers: ["organize", "merge", "watermark"],
} satisfies Record<ToolInfo["id"], ToolInfo["id"][]>

export function ToolGuide({ tool }: { tool: ToolInfo["id"] }) {
  const { t } = useTranslation()
  const { steps, faq } = toolGuide(tool, (key) => t(key))
  return (
    <section className="mx-auto mt-12 max-w-3xl space-y-6 border-t pt-8 text-sm leading-7">
      <div>
        <h2 className="text-lg font-semibold">{t("seo.howTo")}</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div>
        <h2 className="text-lg font-semibold">{t("seo.limitations")}</h2>
        <p className="mt-2 text-muted-foreground">
          {t(`seo.tools.${tool}.limitation`)}
        </p>
      </div>
      <div>
        <h2 className="text-lg font-semibold">{t("seo.faqTitle")}</h2>
        <div className="mt-3 space-y-4">
          {faq.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-medium">{question}</h3>
              <p className="mt-1 text-muted-foreground">{answer}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-lg font-semibold">{t("seo.privacyTitle")}</h2>
        <p className="mt-2 text-muted-foreground">{t("seo.privacy")}</p>
      </div>
      <nav aria-label={t("seo.related")}>
        <h2 className="text-lg font-semibold">{t("seo.related")}</h2>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {TOOLS.filter(({ id }) =>
            related[tool].some((other) => other === id)
          ).map(({ id, path }) => (
            <li key={id}>
              <Link
                to={path}
                className="underline underline-offset-4 hover:text-muted-foreground"
              >
                {t(`tools.${id}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
