import { ArrowLeft, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { ArticleLinks } from "@/components/ArticleLinks"
import { RELATED_TOOLS, RelatedTools } from "@/components/RelatedTools"
import { ToolLayout } from "@/components/ToolLayout"
import { ToolWorkspace } from "@/components/ToolWorkspace"
import { buttonVariants } from "@/components/ui/button"
import {
  articleLabels,
  articlesIn,
  HUB_PATH,
  relatedArticles,
  type ArticleBody,
  type ArticleInfo,
} from "@/content/articles"
import { getLoadedArticle, loadArticle } from "@/content/load"
import { Link, useRouteLanguage } from "@/lib/routing"
import { TOOLS } from "@/tools/registry"

const linkClassName =
  "rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"

/**
 * A page from src/content. Comparisons are English only, so the labels that only they show are
 * written here instead of in the locale files.
 */
export function Article({ article }: { article: ArticleInfo }) {
  const { t } = useTranslation()
  const { language } = useRouteLanguage()
  const { heading, description } = articleLabels(article, (key) => t(key))
  const [body, setBody] = useState(() => getLoadedArticle(article, language))
  useEffect(() => {
    let active = true
    void loadArticle(article, language).then((loaded) => {
      if (active) setBody(loaded)
    })
    return () => {
      active = false
    }
  }, [article, language])

  // A landing page is the tool itself, under the words people searched for.
  if (article.kind === "landing" && article.tool)
    return (
      <ToolLayout
        tool={article.tool}
        title={heading}
        description={body?.intro ?? description}
        guide={
          <div className="mx-auto mt-12 max-w-3xl border-t pt-8 text-sm">
            {body && <ArticleText article={article} body={body} />}
          </div>
        }
      >
        <ToolWorkspace id={article.tool} />
      </ToolLayout>
    )

  const underGuides = article.kind === "guide" || article.kind === "comparison"
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <Link
        to={underGuides ? HUB_PATH : "/"}
        className={`inline-flex items-center gap-1.5 text-sm text-muted-foreground ${linkClassName}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {underGuides ? t("seo.allGuides") : t("common.allTools")}
      </Link>
      <header className="mt-8 mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-4 text-lg leading-8 text-pretty text-muted-foreground">
          {body?.intro ?? description}
        </p>
        {article.tool && <OpenTool tool={article.tool} />}
      </header>
      {article.kind === "hub" ? (
        <AllArticles />
      ) : (
        body && <ArticleText article={article} body={body} />
      )}
    </article>
  )
}

function OpenTool({ tool }: { tool: NonNullable<ArticleInfo["tool"]> }) {
  const { t } = useTranslation()
  const { path } = TOOLS.find(({ id }) => id === tool)!
  return (
    <Link to={path} className={buttonVariants({ className: "mt-6" })}>
      {t("seo.openTool", { tool: t(`tools.${tool}.title`) })}
      <ArrowRight aria-hidden="true" />
    </Link>
  )
}

function AllArticles() {
  const { t } = useTranslation()
  const { language } = useRouteLanguage()
  const articles = articlesIn(language)
  const groups = [
    { kind: "guide", title: t("seo.guidesTitle") },
    { kind: "landing", title: t("seo.landingTitle") },
    { kind: "comparison", title: "Comparisons" },
  ]
  return (
    <div className="space-y-10">
      {groups.map(({ kind, title }) => (
        <ArticleLinks
          key={kind}
          title={title}
          articles={articles.filter((article) => article.kind === kind)}
        />
      ))}
    </div>
  )
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
      {items.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}

function ArticleText({
  article,
  body,
}: {
  article: ArticleInfo
  body: ArticleBody
}) {
  const { t } = useTranslation()
  const { language } = useRouteLanguage()
  const { steps, comparison, sections, faq } = body
  return (
    <div className="space-y-8 leading-7">
      {comparison && <Comparison {...comparison} />}
      {steps && (
        <section>
          <h2 className="text-lg font-semibold">{steps.title}</h2>
          <Steps items={steps.items} />
        </section>
      )}
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="text-lg font-semibold">{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-2 text-muted-foreground">
              {paragraph}
            </p>
          ))}
          {section.steps && <Steps items={section.steps} />}
        </section>
      ))}
      <section>
        <h2 className="text-lg font-semibold">{t("seo.faqTitle")}</h2>
        <div className="mt-3 space-y-4">
          {faq.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-medium">{question}</h3>
              <p className="mt-1 text-muted-foreground">{answer}</p>
            </div>
          ))}
        </div>
      </section>
      <RelatedTools
        tools={
          article.tool
            ? RELATED_TOOLS[article.tool]
            : ["merge", "compress", "sign", "redact"]
        }
      />
      <ArticleLinks
        title={t("seo.keepReading")}
        articles={relatedArticles(article, language)}
      />
    </div>
  )
}

const cellClassName = "block px-4 pb-3 align-top sm:table-cell sm:border-t sm:py-3"

/** A table on wide screens. On phones each row stacks, with the service's name above its text. */
function Comparison({
  other,
  checked,
  rows,
  sources,
}: NonNullable<ArticleBody["comparison"]>) {
  const date = new Date(checked).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  })
  return (
    <section>
      <h2 className="text-lg font-semibold">At a glance</h2>
      {/* Stacking changes the table's display, which hides it from screen readers without roles. */}
      <div className="mt-3 overflow-hidden rounded-xl border">
        <table
          role="table"
          className="block w-full text-left text-sm leading-6 sm:table"
        >
          <thead
            role="rowgroup"
            className="sr-only sm:not-sr-only sm:table-header-group"
          >
            <tr role="row" className="bg-muted/50">
              <th role="columnheader" scope="col" className="w-1/5 px-4 py-3">
                <span className="sr-only">Feature</span>
              </th>
              <th
                role="columnheader"
                scope="col"
                className="w-2/5 px-4 py-3 font-semibold"
              >
                Paperwork
              </th>
              <th
                role="columnheader"
                scope="col"
                className="w-2/5 px-4 py-3 font-semibold"
              >
                {other}
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="block sm:table-row-group">
            {rows.map((row) => (
              <tr
                key={row.label}
                role="row"
                className="block border-t first:border-t-0 sm:table-row"
              >
                <th
                  role="rowheader"
                  scope="row"
                  className="block px-4 pt-3 pb-2 align-top font-medium sm:table-cell sm:border-t sm:py-3"
                >
                  {row.label}
                </th>
                <td role="cell" className={cellClassName}>
                  <span
                    aria-hidden="true"
                    className="block text-xs font-medium sm:hidden"
                  >
                    Paperwork
                  </span>
                  {row.paperwork}
                </td>
                <td
                  role="cell"
                  className={`${cellClassName} text-muted-foreground`}
                >
                  <span
                    aria-hidden="true"
                    className="block text-xs font-medium sm:hidden"
                  >
                    {other}
                  </span>
                  {row.other}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        We make Paperwork, so check the details that matter to you. Information
        about {other} comes from its own pages, read on{" "}
        <time dateTime={checked}>{date}</time>, and may have changed since.
        Paperwork isn’t affiliated with {other}. Sources:{" "}
        {sources.map(({ label, url }, index) => (
          <span key={url}>
            {index > 0 && ", "}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 ${linkClassName}`}
            >
              {label}
            </a>
          </span>
        ))}
        .
      </p>
    </section>
  )
}
