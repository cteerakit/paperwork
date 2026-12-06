import { bindings, defineConfig } from "cf/config"

export default defineConfig({
  accountId: "abacddc84809ae90bc41554d996120ca",
  worker: {
    name: "paperwork",
    compatibilityDate: "2026-10-23",
    // Only /api/* runs the Worker (usage counts); every other request is a static file.
    entrypoint: "./worker/index.ts",
    env: {
      // Workers Analytics Engine; the dataset is created on the first write.
      EVENTS: bindings.analyticsEngineDataset({ name: "paperwork_events" }),
    },
    assets: {
      notFoundHandling: "404-page",
      htmlHandling: "drop-trailing-slash",
      runWorkerFirst: ["/api/*"],
    },
  },
})
