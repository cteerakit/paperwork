import { useTranslation } from "react-i18next"
import { useLocation } from "react-router"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useHydrated } from "@/hooks/useHydrated"
import { useNavigate, useRouteLanguage } from "@/lib/routing"
import { TOOL_CATEGORIES, type ToolCategory } from "@/tools/registry"

type Filter = ToolCategory | "all"

const FILTERS: readonly Filter[] = ["all", ...TOOL_CATEGORIES]

/**
 * The chosen category, kept in the history entry so Back from a tool returns to the same list.
 * Pages are prerendered with every tool, so a restored choice applies only after hydration.
 */
export function useToolFilter() {
  const { state, search } = useLocation()
  const { path } = useRouteLanguage()
  const navigate = useNavigate()
  const hydrated = useHydrated()
  const saved = (state as { toolFilter?: unknown } | null)?.toolFilter
  const filter: Filter =
    (hydrated && FILTERS.find((value) => value === saved)) || "all"
  const setFilter = (toolFilter: Filter) =>
    void navigate(`${path}${search}`, {
      replace: true,
      state: { ...state, toolFilter },
    })
  return [filter, setFilter] as const
}

/** Chips that narrow a list of tools to one category. */
export function ToolFilter({
  value,
  onChange,
}: {
  value: Filter
  onChange: (value: Filter) => void
}) {
  const { t } = useTranslation()
  return (
    <ToggleGroup
      variant="outline"
      size="lg"
      aria-label={t("toolFilter.label")}
      value={[value]}
      // Pressing the chosen chip again would leave nothing chosen; keep it.
      onValueChange={([next]) => next && onChange(next as Filter)}
      className="mx-auto mt-8 w-full flex-wrap justify-center"
    >
      {FILTERS.map((filter) => (
        <ToggleGroupItem
          key={filter}
          value={filter}
          className="rounded-full px-4 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {t(`toolFilter.${filter}`)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
