import { describe, expect, it } from "vitest"
import { parseEvent } from "@/lib/events"
import { noteTaskCompleted, tasksCompleted, TASKS_BEFORE_OFFER } from "@/lib/installPrompt"
import { handleEvent, type AnalyticsEngineDataset } from "../worker/index"

const LANGUAGES = ["en", "th"]
const valid = { event: "task_completed", tool: "merge", language: "th", platform: "browser" }

describe("usage events", () => {
  it("accepts the events the app sends", () => {
    expect(parseEvent(valid, LANGUAGES)).toEqual(valid)
    expect(
      parseEvent({ event: "app_launched", language: "en", platform: "installed", source: "share", count: 3 }, LANGUAGES)
    ).toEqual({ event: "app_launched", language: "en", platform: "installed", source: "share", count: 3 })
  })

  it("rejects anything else rather than storing it", () => {
    expect(parseEvent(null, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, event: "page_view" }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, language: "xx" }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, platform: "desktop" }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, tool: "report.pdf" }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, source: "email" }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, count: 0 }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, count: 1.5 }, LANGUAGES)).toBeNull()
    expect(parseEvent({ ...valid, count: 1000 }, LANGUAGES)).toBeNull()
  })

  it("keeps only known fields", () => {
    expect(parseEvent({ ...valid, fileName: "secret.pdf" }, LANGUAGES)).toEqual(valid)
  })
})

describe("event endpoint", () => {
  const ORIGIN = "https://paperwork.tools"
  const post = (body: unknown, headers: Record<string, string> = { Origin: ORIGIN }) =>
    new Request(`${ORIGIN}/api/event`, {
      method: "POST",
      headers,
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  const dataset = () => {
    const points: Parameters<AnalyticsEngineDataset["writeDataPoint"]>[0][] = []
    return { points, EVENTS: { writeDataPoint: (point) => void points.push(point) } as AnalyticsEngineDataset }
  }

  it("stores a valid event as one data point", async () => {
    const { points, EVENTS } = dataset()
    const response = await handleEvent(post(valid), { EVENTS })
    expect(response.status).toBe(204)
    expect(points).toEqual([
      { indexes: ["task_completed"], blobs: ["task_completed", "merge", "th", "browser", "", ""], doubles: [1] },
    ])
  })

  it("refuses other sites, other methods and malformed bodies", async () => {
    const { points, EVENTS } = dataset()
    expect((await handleEvent(post(valid, { Origin: "https://example.com" }), { EVENTS })).status).toBe(403)
    expect((await handleEvent(post(valid, {}), { EVENTS })).status).toBe(403)
    expect((await handleEvent(new Request(`${ORIGIN}/api/event`), { EVENTS })).status).toBe(405)
    expect((await handleEvent(post("not json"), { EVENTS })).status).toBe(400)
    expect((await handleEvent(post({ ...valid, event: "x" }), { EVENTS })).status).toBe(400)
    expect((await handleEvent(post("x".repeat(2000)), { EVENTS })).status).toBe(413)
    expect(points).toHaveLength(0)
  })

  it("accepts and drops events without the Analytics Engine binding", async () => {
    expect((await handleEvent(post(valid), {})).status).toBe(204)
  })
})

describe("install offer timing", () => {
  it("waits for the second finished task and stops counting there", () => {
    expect(tasksCompleted()).toBe(0)
    noteTaskCompleted()
    expect(tasksCompleted()).toBe(1)
    for (let i = 0; i < 5; i++) noteTaskCompleted()
    expect(tasksCompleted()).toBe(TASKS_BEFORE_OFFER)
  })
})
