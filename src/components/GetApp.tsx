import { ArrowUpRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import { MICROSOFT_STORE_URL } from "@/lib/appStores"

const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/paperwork-pdf-page-tools/fjnjdmnpfgdmgpdeaplkffdpcmmiihob"

/**
 * Links to the Windows app and the Chrome extension. The Windows app is this website in its own
 * window, so the section shows only in a browser tab. CSS decides that, to match the prerendered page.
 */
export function GetApp() {
  const { t } = useTranslation()
  const apps = [
    {
      href: MICROSOFT_STORE_URL,
      logo: "/brands/windows.svg",
      title: t("getApp.windows"),
      description: t("getApp.windowsDescription"),
      store: "Microsoft Store",
    },
    {
      href: CHROME_WEB_STORE_URL,
      logo: "/brands/chrome.svg",
      title: t("getApp.chrome"),
      description: t("getApp.chromeDescription"),
      store: t("getApp.chromeStore"),
    },
  ]

  return (
    <section
      aria-labelledby="get-app-title"
      className="mt-14 hidden [@media(display-mode:browser)]:block"
    >
      <h2 id="get-app-title" className="text-center text-xl font-semibold tracking-tight text-balance">
        {t("getApp.title")}
      </h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {apps.map(({ href, logo, title, description, store }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-4 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:p-5"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-black/10 bg-white">
              <img src={logo} alt="" width={24} height={24} />
            </span>
            <span className="flex min-w-0 flex-col items-start">
              <span className="font-medium">{title}</span>
              <span className="mt-1 text-sm text-muted-foreground">{description}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium">
                {store}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
