/**
 * Usage counts the app sends to its own Worker (worker/index.ts), which stores them in Workers
 * Analytics Engine. An event says what happened, in which tool and language, and whether Paperwork
 * runs in a browser tab or as the installed app. It never carries file names, file contents, page
 * text, cookies or an identifier, so events can't be tied to a person or to each other.
 *
 * Shared by the app and the Worker, so it has no browser or Worker dependencies.
 */

export const EVENT_ENDPOINT = "/api/event"

export const EVENT_NAMES = [
  /** A tool page opened. */
  "tool_opened",
  /** Files were picked or dropped into a tool; `count` is how many. */
  "file_added",
  /** A tool produced its result. */
  "task_completed",
  /** A result was saved: automatically after a task, or again with Download. */
  "download",
  /** The browser installed Paperwork as an app. */
  "app_installed",
  /** The installed app received PDFs from the system; `source` says how. */
  "app_launched",
] as const

export type EventName = (typeof EVENT_NAMES)[number]

export const PLATFORMS = ["browser", "installed"] as const
export type Platform = (typeof PLATFORMS)[number]

/** How PDFs reached the installed app: "Open with" from the system, or the share sheet. */
export const LAUNCH_SOURCES = ["open_with", "share"] as const
export type LaunchSource = (typeof LAUNCH_SOURCES)[number]

export interface EventPayload {
  event: EventName
  /** The tool's id from src/tools/registry.ts, when the event happened in a tool. */
  tool?: string
  language: string
  platform: Platform
  source?: LaunchSource
  count?: number
}

/** Upper bound for `count`, so one bad request can't inflate the totals. */
export const MAX_COUNT = 100

const TOOL_ID = /^[a-zA-Z]{1,24}$/

const isOneOf = <T extends string>(values: readonly T[], value: unknown): value is T =>
  typeof value === "string" && (values as readonly string[]).includes(value)

/** Checks an event received from a browser; anything unexpected is rejected rather than stored. */
export function parseEvent(value: unknown, languages: readonly string[]): EventPayload | null {
  if (typeof value !== "object" || value === null) return null
  const { event, tool, language, platform, source, count } = value as Record<string, unknown>
  if (!isOneOf(EVENT_NAMES, event) || !isOneOf(languages, language) || !isOneOf(PLATFORMS, platform)) return null
  if (tool !== undefined && (typeof tool !== "string" || !TOOL_ID.test(tool))) return null
  if (source !== undefined && !isOneOf(LAUNCH_SOURCES, source)) return null
  if (count !== undefined && (!Number.isInteger(count) || (count as number) < 1 || (count as number) > MAX_COUNT))
    return null
  return {
    event,
    language,
    platform,
    ...(tool !== undefined && { tool }),
    ...(source !== undefined && { source }),
    ...(count !== undefined && { count: count as number }),
  }
}
