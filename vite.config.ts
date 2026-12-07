import { rm } from "node:fs/promises"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import type { Plugin } from "vite"
import { defineConfig } from "vitest/config"
import { cloudflare } from "@cloudflare/vite-plugin"
import { VitePWA } from "vite-plugin-pwa"
import { socialMetadata } from "./scripts/social-metadata.ts"
import { ARTICLE_PAGES, pageLanguages, SOCIAL_PAGES } from "./src/lib/social.ts"
import { LANGUAGES, localizedPath } from "./src/i18n/languages.ts"
import { MOVED_PAGES } from "./src/lib/movedPages.ts"

/** Website-only files in public/ that the apps don't ship: hosting headers, PWA icons and screenshots, social image. */
const WEB_ONLY_FILES = [
  "_headers",
  "_redirects",
  "naverb5bc4b939527c153028391eef1582122.html",
  "og.png",
  "share-target-sw.js",
  "apple-touch-icon.png",
  "pwa-192.png",
  "pwa-512.png",
  "pwa-maskable-512.png",
  "screenshots",
  "shortcuts",
]

/** index.html and output for the apps: edge to edge, without the website's metadata and files. */
function nativeApp(): Plugin {
  let outDir = ""
  return {
    name: "paperwork-native-app",
    apply: "build",
    configResolved: (config) => void (outDir = config.build.outDir),
    transformIndexHtml: (html) =>
      html
        .replace(
          'content="width=device-width, initial-scale=1.0"',
          'content="width=device-width, initial-scale=1.0, viewport-fit=cover"'
        )
        .replace(/\s*<link rel="apple-touch-icon"[^>]*>/, "")
        .replace("<!-- social-metadata -->", ""),
    closeBundle: () =>
      Promise.all(
        WEB_ONLY_FILES.map((file) => rm(resolve(outDir, file), { force: true, recursive: true }))
      ).then(() => {}),
  }
}

// `vite build --mode native` builds the iOS and Android app (Capacitor) into dist-native/: a plain
// single-page app without the Cloudflare worker, prerendered pages or service worker, since the app
// ships its files inside the package.
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const native = mode === "native"
  return {
    build: native ? { outDir: "dist-native", emptyOutDir: true } : undefined,
    // Replaced in place (not imported), so native-only code and its imports drop out of the website.
    define: { __NATIVE_APP__: JSON.stringify(native) },
    plugins: native
      ? [react(), tailwindcss(), nativeApp()]
      : [
          react(),
          tailwindcss(),
          cloudflare(),
          socialMetadata(),
          VitePWA({
            outDir: ".cloudflare/output/v0/workers/default/assets",
            registerType: "prompt",
            injectRegister: false,
            includeAssets: ["favicon.svg", "apple-touch-icon.png"],
            manifest: {
              id: "/",
              name: "Paperwork — PDF tools",
              short_name: "Paperwork",
              description:
                "Private PDF tools. Merge, split, sign, and edit on your device.",
              lang: "en",
              start_url: "/",
              scope: "/",
              display: "standalone",
              theme_color: "#059669",
              background_color: "#ecfdf5",
              // Installed app: opens PDFs from the OS, and takes part in the share sheet. Both land on /open.
              file_handlers: [
                { action: "/open", accept: { "application/pdf": [".pdf"] } },
              ],
              share_target: {
                action: "/open",
                method: "POST",
                enctype: "multipart/form-data",
                params: {
                  files: [{ name: "pdf", accept: ["application/pdf", ".pdf"] }],
                },
              },
              launch_handler: { client_mode: "focus-existing" },
              categories: ["productivity", "utilities"],
              // Right-click menu of the installed app's icon.
              shortcuts: [
                { name: "Merge PDFs", url: "/merge", icon: "merge" },
                { name: "Compress PDF", url: "/compress", icon: "compress" },
                { name: "Sign", url: "/sign", icon: "sign" },
                { name: "Organize pages", url: "/organize", icon: "organize" },
              ].map(({ name, url, icon }) => ({
                name,
                url,
                icons: [
                  {
                    src: `/shortcuts/${icon}.png`,
                    sizes: "192x192",
                    type: "image/png",
                  },
                ],
              })),
              // Shown in the browser's install dialog.
              screenshots: [
                { file: "organize", label: "Reorder, rotate and delete pages" },
                { file: "sign", label: "Draw, type or upload your signature" },
                { file: "compress", label: "Make a PDF smaller" },
                { file: "annotate", label: "Add text, highlights and shapes" },
              ].map(({ file, label }) => ({
                src: `/screenshots/${file}.png`,
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "wide" as const,
                label,
              })),
              icons: [
                { src: "/pwa-192.png", sizes: "192x192", type: "image/png" },
                { src: "/pwa-512.png", sizes: "512x512", type: "image/png" },
                {
                  src: "/pwa-maskable-512.png",
                  sizes: "512x512",
                  type: "image/png",
                  purpose: "maskable",
                },
              ],
            },
            workbox: {
              // Bundle Workbox into sw.js so message listeners and importScripts run synchronously at top level.
              inlineWorkboxRuntime: true,
              globPatterns: [
                "**/*.{js,css,html,wasm,woff,woff2,ttf,bcmap,pfb,icc}",
              ],
              // Prerendered subpage HTML is for SEO/first-paint; offline navigations use root index.html.
              // Keeping those ~200 files out of precache avoids slow sequential cache cleanup on update.
              globIgnores: [
                "**/node_modules/**/*",
                "naver*.html",
                "404.html",
                "*/**/*.html",
              ],
              maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
              navigateFallbackDenylist: [/^\/api(?:\/|$)/],
              // Answers the share target's POST to /open (see public/share-target-sw.js).
              importScripts: ["share-target-sw.js"],
              // Every page in each of its languages (/merge, /th/merge, /th, /jpg-to-pdf).
              navigateFallbackAllowlist: [
                ...[...SOCIAL_PAGES, ...ARTICLE_PAGES].flatMap((page) =>
                  pageLanguages(page).map(({ code }) =>
                    localizedPath(page.path, code)
                  )
                ),
                // Old addresses too, so they still lead to the right page offline (see src/main.tsx).
                ...["/open", ...Object.keys(MOVED_PAGES)].flatMap((path) =>
                  LANGUAGES.map(({ code }) => localizedPath(path, code))
                ),
              ].map(
                (path) =>
                  new RegExp(`^${path === "/" ? "/" : `${path}/?`}(?:\\?.*)?$`)
              ),
              runtimeCaching: [
                {
                  urlPattern: ({ url, sameOrigin }) =>
                    sameOrigin &&
                    /^\/fonts\/NotoSans(?:SC|TC|JP|KR)-.*\.otf$/.test(
                      url.pathname
                    ),
                  handler: "CacheFirst",
                  options: {
                    cacheName: "paperwork-cjk-fonts",
                    cacheableResponse: { statuses: [200] },
                    expiration: {
                      maxEntries: 8,
                      maxAgeSeconds: 365 * 24 * 60 * 60,
                    },
                  },
                },
              ],
            },
          }),
        ],
    resolve: {
      alias: {
        "@": resolve(import.meta.dirname, "./src"),
        // No service worker in the native app; the update prompt gets a stub that never fires.
        ...(native && {
          "virtual:pwa-register/react": resolve(
            import.meta.dirname,
            "./src/lib/platform/pwaRegisterStub.ts"
          ),
        }),
      },
    },
    optimizeDeps: {
      // Only the website's page, not the HTML of the extension and of other builds.
      entries: ["index.html"],
      // harfbuzzjs locates its .wasm via import.meta.url, which pre-bundling would break.
      exclude: ["harfbuzzjs"],
    },
    test: {
      include: ["tests/**/*.test.ts"],
      setupFiles: ["tests/setup.ts"],
      testTimeout: 30000,
    },
  }
})
