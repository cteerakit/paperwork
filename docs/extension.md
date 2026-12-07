# Chrome extension

Paperwork adds an **Organize pages** tool beside Chrome's PDF reader. Click it below the Paperwork
icon to open the thumbnail panel, where you can reorder, rotate, delete and extract pages. Each edit
appears in the reader. Requires Chrome 151 or newer.

Use **Watermark** to download a copy with a text watermark on all or selected pages. The download
includes your current changes from **Organize pages**.
Choose **Preview** to see the watermarked pages in Chrome’s reader before downloading, and
**Back to document** to return to the previous view.

## Day to day

```sh
pnpm build:extension   # into dist-extension/
```

Then `chrome://extensions` → Developer mode → **Load unpacked** → `dist-extension`. After a rebuild,
press the reload arrow there and reopen the PDF. Set **Sidebar position** in the toolbar popup to move
Paperwork to the left or right of the reader. New PDF tabs remember whether the sidebar was closed
or which PDF tool was open. The button in Chrome's toolbar turns the extension off and on for PDFs
opened afterwards. Its popup also links to the website and to the extension's Chrome Web Store reviews. The
review link uses the installed extension's id, so it works only for copies installed from the store.

## How it works

1. Chrome hands PDFs to `viewer.html` instead of its reader (`mime_types_handler` in
   `extension/public/manifest.json`). The address bar keeps the PDF's address. This covers local files,
   pages behind a login and PDFs made by a form, without access to any website.
2. `src/extension/viewer.ts` reads the PDF and puts it in a frame, which Chrome fills with its own
   reader (`reader.ts`). If that fails, Chrome takes the PDF back.
3. The panel (`Panel.tsx`) loads after that, and pdf.js only when it's opened. Edits are lists of pages
   (`pageEdits.ts`); a worker builds the PDF (`arrangePages` in `src/lib/pdf/pages.ts`).

Things that look odd but are needed:

- **The service worker** (`extension/public/reader-sw.js`) gives the reader an address that ends in the
  file's name. With a blob address, the reader shows and saves a random id. It must not control
  `viewer.html`: Chrome's PDF stream can't be read through a service worker.
- **The `downloads` permission** is for the Download button in Chrome's reader. It requests that
  address again without the service worker, which fails, so `reader.ts` replaces that download.
- **Chrome's edits are invisible to us.** Text, drawings and form entries made in Chrome's reader can't
  be read. An edit therefore starts from a PDF without them, but the old reader stays open, hidden, and
  Undo brings it back as it was.

The `storage` permission saves the sidebar position and open tool in the Chrome profile.

PDF processing stays local, and `analyticsStub.ts` replaces the website's usage counts. Opening
**Feedback** loads Paperwork's hosted Shipped form in a dialog without passing it the PDF or its URL.

## Known limits

- The tab shows the PDF's address rather than its name.
- Clicking a thumbnail can't scroll the reader, and the reader can't tell us which page is on screen.
- PDFs open once fully downloaded, not while downloading.
- Password-protected PDFs open as usual, but their pages can't be changed.
- Form fields stop working in a PDF with pages deleted or extracted (as on the website).
- PDFs embedded in web pages are left to Chrome.
- If another PDF extension is installed later, Chrome uses that one.

## Before publishing

- Bump `version` in the manifest, build, and zip the contents of `dist-extension`.
- Store listing, screenshots, the reason for `downloads` (above), and a section on the website's privacy
  page.
