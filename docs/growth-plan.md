# Growth plan: overtake iLovePDF

Goal: make paperwork.tools the PDF tool people search for, recommend and return to. iLovePDF wins on
breadth (≈25 tools), domain age and backlinks. We win on **privacy (files never leave the device)**,
**no limits or account**, **speed**, **offline/installable**, and **real non-Latin script support**.
Every item below either closes their lead or pushes our edge.

**How to track:** tick a box (`- [x]`) when done and update the progress table. Owner tags:
`[me]` = you (accounts, money, outreach, judgment), `[claude]` = I can build it in the repo,
`[both]` = I prepare, you ship/approve. Ask me "update the growth plan" and I'll re-count.

## Progress

| Phase | Done | Total |
| --- | --- | --- |
| 0. Measure | 6 | 9 |
| 1. Win search | 8 | 16 |
| 2. Close the tool gap | 2 | 13 |
| 3. Distribution | 0 | 14 |
| 4. Retention & virality | 1 | 9 |
| 5. Mobile stores | 0 | 7 |
| **Total** | **17** | **68** |

### North-star metrics (fill in monthly)

| Month | Organic visits | Tasks completed | Returning users % | Referring domains | Indexed pages |
| --- | --- | --- | --- | --- | --- |
| baseline | | | | | |

---

## Phase 0 — Measure (week 1). You can't grow what you don't count

- [x] `[me]` Verify paperwork.tools in Google Search Console and Bing Webmaster Tools; submit the sitemap
- [x] `[me]` Register with Yandex Webmaster and Naver Search Advisor (ko) — cheap wins for our locales. Naver sitemap submitted; Yandex sitemap still to submit (their tool was under maintenance 2026-12-07)
- [x] `[both]` Pick privacy-friendly analytics — Cloudflare Web Analytics only (cookieless, injected at the edge). GA4/Zaraz dropped 2026-12-06: Zaraz's GA4 sets a 1-year cookie even with Consent Mode denied
- [x] `[claude]` Add cookieless custom events via our Worker + Workers Analytics Engine: `tool_opened`, `file_added`, `task_completed`, `download`, per tool and language (no file names or contents). Dataset is set up; counting starts with the next deploy. See [analytics.md](analytics.md)
- [x] `[claude]` Track install (PWA `appinstalled`) and share-target/open-with launches
- [ ] `[me]` Record the baseline row in the metrics table above
- [x] `[claude]` Run a Lighthouse/Core Web Vitals pass on home + every tool page; fix anything under 90 (2026-12-07: all 17 pages now 95–100 Performance, 100 Accessibility/Best Practices/SEO, ~1.0s LCP)
- [ ] `[me]` Pull iLovePDF's top keywords per tool (Ahrefs/Semrush free tier or Search Console of competitors via Similarweb) into a sheet
- [ ] `[me]` Set a monthly 30-minute review on your calendar to fill the metrics table

## Phase 1 — Win search (weeks 1–8). Where ~70% of PDF-tool traffic comes from

Keyword pages
- [x] `[claude]` Add intent landing pages that map to existing tools: "compress PDF to 100KB / 1MB / for email", "merge PDF without uploading", "sign PDF free no account", "remove password from PDF", "JPG to PDF", "PDF to PNG"
- [x] `[claude]` Add "PDF tools offline" and "private PDF editor" pages — keywords iLovePDF can't honestly target
- [x] `[claude]` Write "Paperwork vs iLovePDF / Smallpdf / Adobe Acrobat online" comparison pages (factual, dated)
- [x] `[claude]` Add a "How to …" guide per tool (Windows/Mac/iPhone/Android variants) with HowTo + FAQ structured data
- [ ] `[me]` Review every comparison claim for accuracy before it ships

Technical SEO
- [x] `[claude]` Audit structured data: `SoftwareApplication`, `FAQPage`, `HowTo`, `BreadcrumbList` on every tool page in every language
- [x] `[claude]` Internal linking: "related tools" block on each tool page and each guide
- [x] `[claude]` Extend `pnpm check:seo` to catch missing hreflang pairs, duplicate titles and thin pages
- [x] `[claude]` Per-tool OG images (tool name + language) instead of one shared `og.png`
- [ ] `[me]` Watch Search Console coverage weekly for 4 weeks; send me any "crawled – not indexed" URLs

Languages (iLovePDF has 25+; each language is a new search market)
- [ ] `[both]` Add Italian, Polish, Turkish, Dutch, Russian/Ukrainian, Arabic (RTL), Hindi, Chinese (zh-CN, zh-TW)
- [ ] `[me]` Get a native speaker to spot-check the top 3 pages per new language
- [x] `[claude]` Translate the 9 landing pages into all 10 other languages
- [x] `[claude]` Translate the 17 guides and the guides page into all 10 other languages
- [ ] `[me]` Get native speakers to spot-check the translated landing pages and guides, including the Windows, Word and macOS menu names
- [ ] `[claude]` Localize slugs where search volume differs (e.g. `/es/unir-pdf` vs `/es/merge`) with redirects

Backlinks
- [ ] `[me]` List Paperwork on AlternativeTo (as alternative to iLovePDF/Smallpdf), Product Hunt alternatives, SaaSHub, Slant
- [ ] `[me]` Pitch "privacy-first PDF tools" lists: university IT/library guides, journalist security guides, privacy blogs (target 20 outreach emails)
- [ ] `[me]` Get into awesome-lists on GitHub (awesome-privacy, awesome-selfhosted-adjacent, awesome-pdf)

## Phase 2 — Close the tool gap (weeks 3–12). Each tool = new keyword cluster

Highest search volume first:
- [ ] `[claude]` PDF to Word (DOCX)
- [ ] `[claude]` Word / Excel / PowerPoint to PDF
- [x] `[claude]` Rotate PDF (standalone page — huge volume even if Organize does it)
- [x] `[claude]` Delete pages / Extract pages (standalone pages)
- [x] `[claude]` Unlock / Protect / Remove metadata (split from one page; `/remove-password-from-pdf` now redirects to `/unlock`)
- [ ] `[claude]` Edit PDF text
- [ ] `[claude]` OCR PDF (searchable PDF, Tesseract in WASM)
- [ ] `[claude]` PDF to JPG/PNG already exists → add PDF to text, PDF to Excel
- [ ] `[claude]` HTML / URL to PDF (may need a server — decide privacy story first)
- [ ] `[claude]` Repair PDF, PDF/A convert
- [ ] `[claude]` Compare PDFs
- [ ] `[claude]` Crop PDF, Flatten PDF, Fill forms
- [ ] `[me]` Decide which tools may never run locally and whether to skip them or label them clearly
- [ ] `[claude]` Batch mode (many files at once) — iLovePDF gates this behind Premium; ours is free

## Phase 3 — Distribution (weeks 4–16)

Launches
- [ ] `[me]` Product Hunt launch (prepare GIFs, tagline: "PDF tools that never upload your files")
- [ ] `[me]` Show HN post focused on the tech (pdfium WASM, offline, text shaping)
- [ ] `[me]` Reddit: r/privacy, r/selfhosted, r/productivity, r/Teachers, r/LawFirm, local-language subs (r/Thailand etc.) — value posts, not ads
- [ ] `[both]` Write a launch blog post / changelog story I can draft and you edit

Communities & channels
- [ ] `[me]` Answer "how do I compress/merge/sign a PDF" questions on Quora, Stack Exchange (Super User), Pantip (th), Naver Q&A (ko)
- [ ] `[me]` Short demo videos per tool for YouTube Shorts / TikTok / Reels ("sign a PDF on iPhone in 10s, no upload")
- [ ] `[claude]` Generate screen recordings / scripts for those videos
- [ ] `[me]` Contact 5 privacy/productivity YouTubers or newsletters for a mention

Integrations (be where people already are)
- [x] `[both]` Chrome extension that adds page tools to Chrome's own PDF reader. Built (reorder, rotate, delete, extract; see [extension.md](extension.md)); [published](https://chromewebstore.google.com/detail/paperwork-pdf-page-tools/fjnjdmnpfgdmgpdeaplkffdpcmmiihob)
- [ ] `[claude]` Windows "Send to" / macOS share via installed PWA file handling — document it on a page
- [x] `[both]` Publish to Microsoft Store (PWA, see [microsoft-store.md](microsoft-store.md)); [published](https://apps.microsoft.com/detail/9p2fwctf8fn8)
- [ ] `[claude]` Embeddable "Powered by Paperwork" widget or API docs for developers
- [ ] `[me]` Approach schools/NGOs/law clinics that can't upload client files to cloud tools — offer a free deployment note
- [ ] `[claude]` Make a self-hostable Docker image (big credibility + GitHub stars + backlinks)

## Phase 4 — Retention & virality (ongoing)

- [ ] `[claude]` "Next step" suggestions after each task (merged → compress? sign?) to raise tasks per visit
- [x] `[claude]` Prompt to install the app after the 2nd completed task (not before)
- [ ] `[claude]` Remember recent tools on the home page (local only)
- [ ] `[claude]` Shareable "made with Paperwork" link option on the success screen (opt-in, no tracking)
- [ ] `[claude]` Keyboard shortcuts + drag-from-desktop polish; measure time-to-download
- [ ] `[me]` Read every feedback submission weekly; tag top 3 requests
- [ ] `[claude]` Ship the top request each month and announce it in the changelog
- [ ] `[me]` Ask happy users (feedback form) for a review on Product Hunt / app stores / Trustpilot
- [ ] `[both]` Decide monetization that doesn't hurt growth (donations, Pro for batch/huge files, teams) — keep core free

## Phase 5 — Mobile stores (weeks 6–12)

- [ ] `[me]` Publish Android app to Google Play
- [ ] `[me]` Publish iOS app to the App Store
- [ ] `[claude]` ASO: localized store titles/keywords/descriptions for all languages
- [ ] `[claude]` Store screenshots per language (generated from the app)
- [ ] `[claude]` Share-sheet / "Open in" extensions so Paperwork appears when users share a PDF
- [ ] `[me]` Ask early users for ratings (in-app review prompt after 3 successful tasks)
- [ ] `[me]` Track installs, ratings and keyword rank monthly

---

## Milestones

| By | Target |
| --- | --- |
| Month 1 | Analytics live, Search Console clean, 10 new landing pages, 5 directory listings |
| Month 3 | 20+ tools, 15+ languages, Product Hunt + HN launched, 50 referring domains |
| Month 6 | Ranking top 10 for "private/offline PDF" terms in 5 languages, mobile apps live |
| Month 12 | Top 3 for long-tail tool keywords in at least 3 non-English markets; then go after head terms |

Realistic note: iLovePDF gets ~200M visits/month and has a decade of backlinks. We overtake by
winning niches first — privacy, offline, non-Latin languages, mobile share-sheet — then widening.
