import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import type { ArticleBody } from "@/content/articles"
import { loadArticle } from "@/content/load"
import { useRouteLanguage } from "@/lib/routing"
import {
  isIndexable,
  pageLinks,
  pageText,
  socialPage,
  socialTags,
  structuredDataJson,
} from "@/lib/social"

export function PageMetadata() {
  const { language, path } = useRouteLanguage()
  const { t, i18n } = useTranslation()
  useEffect(() => {
    let active = true
    const page = socialPage(path, language)
    // The strings follow the URL; until a language's strings load, the page keeps English text.
    const text =
      page.key && i18n.resolvedLanguage === language
        ? pageText(page, {
            meta: {
              [page.key]: {
                title: t(`meta.${page.key}.title`),
                description: t(`meta.${page.key}.description`),
              },
            },
          })
        : pageText(page)
    document.title = text.title

    for (const link of document.querySelectorAll(
      'link[rel="canonical"], link[rel="alternate"][hreflang]'
    ))
      link.remove()
    for (const { rel, href, hreflang } of pageLinks(page, language)) {
      const link = document.createElement("link")
      link.rel = rel
      link.href = href
      if (hreflang) link.hreflang = hreflang
      document.head.appendChild(link)
    }

    const structuredData = document.getElementById("structured-data")
    if (!isIndexable(page)) structuredData?.remove()
    // Until the language's strings load, keep the prerendered data, which is already in that language.
    else if (i18n.resolvedLanguage === language) {
      const write = (body?: ArticleBody) => {
        if (!active) return
        const script = structuredData ?? document.createElement("script")
        script.id = "structured-data"
        script.setAttribute("type", "application/ld+json")
        script.textContent = structuredDataJson(page, language, (key) => t(key), body)
        if (!structuredData) document.head.appendChild(script)
      }
      if ("article" in page) void loadArticle(page.article).then(write, () => {})
      else write()
    }

    for (const tag of socialTags(page, language, text)) {
      const attribute = "property" in tag ? "property" : "name"
      const key = "property" in tag ? tag.property : tag.name
      const existing = document.querySelector(`meta[${attribute}="${key}"]`)
      const meta = existing ?? document.createElement("meta")
      meta.setAttribute(attribute, key)
      meta.setAttribute("content", tag.content)
      if (!existing) document.head.appendChild(meta)
    }
    return () => {
      active = false
    }
  }, [path, language, t, i18n.resolvedLanguage])
  return null
}
