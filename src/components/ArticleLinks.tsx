import type { ArticleInfo } from "@/content/articles"
import { Link } from "@/lib/routing"

/** Links to English-only articles; show it on English pages only. */
export function ArticleLinks({
  title,
  articles,
}: {
  title: string
  articles: ArticleInfo[]
}) {
  if (!articles.length) return null
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {articles.map(({ path, name }) => (
          <li key={path} className="min-w-0">
            <Link
              to={path}
              className="rounded-sm underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
