import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** False while prerendering and hydrating, then true. For UI that only exists in the browser. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
