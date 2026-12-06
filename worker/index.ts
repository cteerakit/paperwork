/**
 * The site's Worker. Static files are served by Workers Static Assets before this runs; only
 * /api/* reaches it (`runWorkerFirst` in cloudflare.config.ts).
 *
 * POST /api/event stores one usage count (see src/lib/events.ts) in Workers Analytics Engine. Each
 * data point holds the event, tool, language, platform, launch source and the visitor's country
 * from Cloudflare. No IP address, user agent, cookie or identifier is stored.
 */
import { EVENT_ENDPOINT, parseEvent } from "../src/lib/events"
import { LANGUAGES } from "../src/i18n/languages"

/** The part of Workers Analytics Engine this Worker uses. */
export interface AnalyticsEngineDataset {
  writeDataPoint(point: { indexes?: string[]; blobs?: string[]; doubles?: number[] }): void
}

export interface WorkerEnv {
  /** Optional so that events are accepted and dropped where the binding is absent, such as in tests. */
  EVENTS?: AnalyticsEngineDataset
}

const LANGUAGE_CODES = LANGUAGES.map(({ code }) => code)

/** A real event is under 200 bytes. */
const MAX_BODY = 1024

const empty = (status: number, headers?: HeadersInit) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store", ...headers } })

export async function handleEvent(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== "POST") return empty(405, { Allow: "POST" })
  // Only the site's own pages may send events. Browsers always send Origin on a POST from a page.
  const origin = request.headers.get("Origin")
  if (origin !== new URL(request.url).origin) return empty(403)
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY) return empty(413)
  const body = await request.text()
  if (body.length > MAX_BODY) return empty(413)

  let data: unknown
  try {
    data = JSON.parse(body)
  } catch {
    return empty(400)
  }
  const event = parseEvent(data, LANGUAGE_CODES)
  if (!event) return empty(400)

  const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? ""
  env.EVENTS?.writeDataPoint({
    indexes: [event.event],
    // Column order is the dataset's schema (blob1…blob6, double1): append, never reorder.
    blobs: [event.event, event.tool ?? "", event.language, event.platform, event.source ?? "", country],
    doubles: [event.count ?? 1],
  })
  return empty(204)
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (new URL(request.url).pathname === EVENT_ENDPOINT) return handleEvent(request, env)
    return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } })
  },
}
