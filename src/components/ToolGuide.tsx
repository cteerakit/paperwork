import { useTranslation } from "react-i18next"
import { ArticleLinks } from "@/components/ArticleLinks"
import { RELATED_TOOLS, RelatedTools } from "@/components/RelatedTools"
import { ARTICLES } from "@/content/articles"
import { DEFAULT_LANGUAGE } from "@/i18n/languages"
import { useRouteLanguage } from "@/lib/routing"
import { toolGuide } from "@/lib/toolGuide"
import type { ToolInfo } from "@/tools/registry"

export function ToolGuide({ tool }: { tool: ToolInfo["id"] }) {
  const { t } = useTranslation()
  const { language } = useRouteLanguage()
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
      <RelatedTools tools={RELATED_TOOLS[tool]} />
      {!__NATIVE_APP__ && language === DEFAULT_LANGUAGE && (
        <ArticleLinks
          title="Guides for this tool"
          articles={ARTICLES.filter((article) => article.tool === tool)}
        />
      )}
    </section>
  )
}
