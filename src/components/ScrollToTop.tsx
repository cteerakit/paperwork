import { useLayoutEffect } from "react"
import { useRouteLanguage } from "@/lib/routing"

export function ScrollToTop() {
  // The path without its language: switching languages keeps your place on the page.
  const { path } = useRouteLanguage()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [path])

  return null
}
