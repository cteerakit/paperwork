# Usage counts

The website counts how its tools are used, without cookies or identifiers. The app sends small
events to `/api/event` (`src/lib/analytics.ts`); the Worker (`worker/index.ts`) checks them against
`src/lib/events.ts` and writes them to the Workers Analytics Engine dataset `paperwork_events`.
The iOS and Android apps send nothing. The privacy page (`privacy.analytics` in the locales)
describes exactly this; update it whenever an event or column changes.

## Events

| Event | When |
| --- | --- |
| `tool_opened` | A tool page opens |
| `file_added` | Files are picked or dropped into a tool (`double1` = how many) |
| `task_completed` | A tool produces its result |
| `download` | A result is saved (automatically after a task, or with Download again) |
| `app_installed` | The browser installs the app (our offer or the browser's menu) |
| `app_launched` | The installed app receives PDFs (`blob5` = `open_with` or `share`) |

## Columns

| Column | Holds |
| --- | --- |
| `index1`, `blob1` | Event name |
| `blob2` | Tool id (`merge`, `split`, …), empty outside a tool |
| `blob3` | Interface language (`en`, `th`, …) |
| `blob4` | `browser` or `installed` |
| `blob5` | Launch source, for `app_launched` |
| `blob6` | Country (from Cloudflare) |
| `double1` | Count (1, or the number of files) |

Until December 2026, `unlock`, `protect` and `removeMetadata` were one tool, counted as `security`.

Only append columns; never reorder them, or old rows change meaning.

## Setup

Nothing to do beyond deploying: the `EVENTS` binding is in `cloudflare.config.ts`, and the dataset
`paperwork_events` exists (created 2026-12-06). It holds one test row with the tool `setupTest`; ignore it.

## Reading the counts

Query with the [SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/)
(an API token with Account Analytics: Read). Analytics Engine samples at high volume, so always
weight by `_sample_interval`.

Tasks completed per tool, last 30 days:

```sql
SELECT blob2 AS tool, SUM(_sample_interval * double1) AS tasks
FROM paperwork_events
WHERE blob1 = 'task_completed' AND timestamp > NOW() - INTERVAL '30' DAY
GROUP BY tool
ORDER BY tasks DESC
```

Events per language, last 30 days:

```sql
SELECT blob3 AS language, blob1 AS event, SUM(_sample_interval * double1) AS total
FROM paperwork_events
WHERE timestamp > NOW() - INTERVAL '30' DAY
GROUP BY language, event
ORDER BY language, total DESC
```
