/**
 * Stands in for `virtual:pwa-register/react` in the native app build (see vite.config.ts). The app
 * ships its files inside the package and updates through the app stores, so there is no service
 * worker to register and never an update to offer. Callers are type-checked against the real hook.
 */
import { useState } from "react"

export function useRegisterSW() {
  return {
    needRefresh: useState(false),
    offlineReady: useState(false),
    updateServiceWorker: async () => {},
  }
}
