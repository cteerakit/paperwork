import en from "../i18n/locales/en.json" with { type: "json" }

/** Looks up a string by key, such as "seo.tools.merge.step1". */
export type Translate = (key: string) => string

/** A tool with a guide under "seo.tools" in each locale. */
export type GuideTool = keyof typeof en.seo.tools

export const isGuideTool = (key: string): key is GuideTool =>
  Object.hasOwn(en.seo.tools, key)

const STEPS = ["step1", "step2", "step3"] as const

/**
 * A tool's how-to steps and questions in one language. The page shows them and the structured data
 * repeats them, so both read from here. The questions are the q1, q2, … keys of its "faq" strings.
 */
export function toolGuide(tool: GuideTool, t: Translate) {
  const prefix = `seo.tools.${tool}`
  return {
    steps: STEPS.map((step) => t(`${prefix}.${step}`)),
    faq: Object.keys(en.seo.tools[tool].faq)
      .filter((key) => key.startsWith("q"))
      .map((key) => ({
        question: t(`${prefix}.faq.${key}`),
        answer: t(`${prefix}.faq.a${key.slice(1)}`),
      })),
  }
}
