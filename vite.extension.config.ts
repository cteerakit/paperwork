import { cp } from "node:fs/promises"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

const path = (file: string) => resolve(import.meta.dirname, file)
const outDir = path("dist-extension")

function pdfAssets(): Plugin {
  return {
    name: "paperwork-extension-pdf-assets",
    async closeBundle() {
      await Promise.all([
        cp(path("public/pdfjs"), resolve(outDir, "pdfjs"), { recursive: true }),
        cp(path("public/fonts"), resolve(outDir, "fonts"), { recursive: true }),
      ])
    },
  }
}

// `pnpm build:extension` builds the Chrome extension into dist-extension/. See docs/extension.md.
export default defineConfig({
  root: path("extension"),
  build: {
    outDir,
    emptyOutDir: true,
    target: "chrome151",
    rolldownOptions: { input: [path("extension/viewer.html"), path("extension/popup.html")] },
  },
  define: { __NATIVE_APP__: "false" },
  plugins: [react(), tailwindcss(), pdfAssets()],
  resolve: {
    alias: [
      { find: "@/lib/analytics", replacement: path("src/extension/analyticsStub.ts") },
      { find: "@", replacement: path("src") },
    ],
  },
})
