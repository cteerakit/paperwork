import { useTranslation } from "react-i18next"
import { CHANGELOG, groupChangelogByDate } from "@/lib/changelog"
import { cn } from "@/lib/utils"

const CHANGELOG_DAYS = groupChangelogByDate(CHANGELOG)

/** Passes the list's tag and text columns down, so text lines up across every release. */
const COLUMNS = "col-span-full grid grid-cols-subgrid"

export function Changelog() {
  const { t, i18n } = useTranslation()
  const formatDate = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
    dateStyle: "long",
    timeZone: "UTC",
  })

  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <header className="text-center">
        <p className="text-sm font-medium text-muted-foreground">
          {t("footer.changelog")}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t("changelog.title")}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {t("changelog.subtitle")}
        </p>
      </header>

      <ol className="mt-12 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-10">
        {CHANGELOG_DAYS.map((day) => (
          <li key={day.date} className={COLUMNS}>
            <section
              aria-labelledby={`release-${day.date}`}
              className={cn(COLUMNS, "rounded-2xl border bg-card p-6 shadow-sm sm:p-8")}
            >
              <time
                id={`release-${day.date}`}
                dateTime={day.date}
                className="col-span-full text-sm font-medium text-muted-foreground"
              >
                {formatDate.format(new Date(day.date))}
              </time>
              <div className={cn(COLUMNS, "mt-1 divide-y divide-border")}>
                {day.entries.map((entry) => (
                  <div key={entry.id} className={cn(COLUMNS, "py-6 first:pt-0 last:pb-0")}>
                    <h2
                      id={`release-${entry.id}`}
                      className="col-span-full text-xl font-semibold tracking-tight"
                    >
                      {t(`changelog.entries.${entry.id}.title`)}
                    </h2>
                    <ul className={cn(COLUMNS, "mt-5 gap-y-3 text-sm leading-6")}>
                      {entry.items.map(({ key, type }) => (
                        <li key={key} className={cn(COLUMNS, "items-start")}>
                          <span
                            className={cn(
                              "mt-0.5 justify-self-start rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
                              type === "new"
                                ? "bg-primary/10 text-primary"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {t(`changelog.types.${type}`)}
                          </span>
                          <span>
                            {t(`changelog.entries.${entry.id}.items.${key}`)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </li>
        ))}
      </ol>
    </article>
  )
}
