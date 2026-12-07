# Chrome Web Store listing

Everything the [developer dashboard](https://chrome.google.com/webstore/devconsole) asks for, in its
order, ready to paste. Keep it in step with the extension: a listing or disclosure that doesn't match the
code gets rejected. How the extension works is in [extension.md](extension.md).

## Package

The store takes the name and summary from `extension/public/manifest.json`:

- **Name:** Paperwork: PDF page tools
- **Summary** (132 characters at most): Reorder, rotate, delete, extract and watermark PDF pages right
  where you read them. Your files never leave your device.

Google's [branding rules](https://developer.chrome.com/docs/webstore/branding) don't allow its
trademarks in an extension's name, so keep "Chrome" out of it. The description may say "for Google
Chrome™" with the attribution line at its end.

To make the ZIP, with `manifest.json` at its top level:

```powershell
pnpm build:extension
New-Item -ItemType Directory -Force tmp
Compress-Archive dist-extension/* tmp/paperwork-extension-0.1.0.zip
```

Each later upload needs a higher `version` in the manifest.

## Store listing

**Description**

```text
Paperwork adds page tools beside your PDF, so you can fix a document without leaving the tab you're reading it in.

ORGANIZE PAGES
• Drag pages into a new order
• Rotate pages that are sideways or upside down
• Delete pages you don't need
• Extract selected pages into a new PDF
• Undo and redo any change

Each change appears in the PDF straight away. Save downloads an edited copy; your original stays as it was.

ADD A WATERMARK
• Write your own text, such as DRAFT or CONFIDENTIAL
• Choose its color, size, opacity and angle
• Place it once in the center or repeat it across the page
• Apply it to every page or only the ones you list
• Preview the result before you download it

HOW TO USE IT
1. Open any PDF in a browser tab, from the web or from your computer.
2. Click Organize pages or Watermark in the narrow bar beside it.
3. Make your changes, then click Save or Download.

Click the Paperwork button in the toolbar to move the bar to the left or right, or to turn the page tools off.

PRIVATE
Your PDFs are opened and edited on your device. They are never uploaded. There is no account, no ads and no usage tracking. If you choose to send feedback, only what you enter or attach in the form is submitted.

WHY IT ASKS TO MANAGE DOWNLOADS
This makes the PDF reader's own download button save your document under its proper name. Paperwork doesn't look at or change your other downloads.

GOOD TO KNOW
• Pages of password-protected PDFs can't be changed.
• Text, drawings and form entries you add in the PDF reader itself aren't carried over to edited pages. Undo brings them back.
• Form fields stop working in a copy with pages deleted or extracted.
• PDFs shown inside another web page open as usual, without the page tools.

Available in English, Deutsch, Español, Français, Bahasa Indonesia, 日本語, 한국어, Português, ไทย, Tiếng Việt and 中文.

Questions or ideas? Use the Feedback button in the bar, or visit https://paperwork.tools

For Google Chrome™ 151 or newer. Google Chrome is a trademark of Google LLC. Use of this trademark is subject to Google Permissions.
```

**Category:** Tools

**Language:** English. The interface is translated, but the listing isn't: the store offers other
languages only for extensions with a `_locales` folder, which this one doesn't have.

**Graphics**, in `design/chrome-web-store/`:

| Field | File |
| --- | --- |
| Store icon | `store-icon-128.png` (with the margin the store asks for) |
| Screenshot 1 | `screenshot-1-organize.png` |
| Screenshot 2 | `screenshot-2-reorder.png` |
| Screenshot 3 | `screenshot-3-watermark.png` |
| Screenshot 4 | `screenshot-4-right-side.png` |
| Small promo tile | `promo-small-440x280.png` |
| Marquee promo tile | `promo-marquee-1400x560.png` |

The screenshots show the real extension in Chrome 158 with a made-up document. Retake them when the
panel changes.

**Official URL:** paperwork.tools, if it's offered (the site has to be verified in Search Console with
the same Google account)

**Homepage URL:** https://paperwork.tools

**Support URL:** https://shipped.tools/feedback-widget/pcgALWgkYiQB

**Mature content:** No

## Privacy

**Single purpose**

```text
Paperwork adds page tools beside PDFs opened in a browser tab, so people can reorder, rotate, delete, extract and watermark the pages of the PDF they are viewing.
```

**Why `downloads`**

```text
Makes the Download button in Chrome's built-in PDF reader work while the extension is displaying the PDF. The reader requests the document from an address inside the extension that only exists in the open tab, so that download fails. The extension listens for new downloads, acts only on ones whose address starts with its own chrome-extension:// origin and /document/, cancels and removes that failed entry, and downloads the same PDF from memory under its proper file name. All other downloads are ignored: they are not changed, stored or sent anywhere.
```

**Why `storage`**

```text
Saves two interface settings on the device with chrome.storage.local: whether the sidebar is on the left or right, and which tool (Organize pages, Watermark or none) was last open, so the next PDF opens the same way. No document content, file names or web addresses are stored.
```

There are no host permissions to explain. If the form asks about `mime_types_handler`:

```text
Opens PDFs in the extension's page, which shows Chrome's own PDF reader with the page tools beside it. This is the extension's single purpose. It is limited to application/pdf, and the user can turn it off from the toolbar button. If a PDF can't be opened, it is handed back to Chrome.
```

**Remote code:** No, I am not using remote code. All scripts and WebAssembly are in the package. The
feedback form is a web page in a frame, loaded only when opened, and can't run code in the extension.

**Data usage.** Tick only:

- [x] **Personally identifiable information**: the feedback form has optional name and email fields.

Leave the rest unticked. PDFs and their addresses are used only on the device and never sent, and there
are no usage counts. The privacy policy still covers that local use, as the store requires.

Tick all three certifications. They are true of the extension: data isn't sold or passed to third
parties outside the approved uses, isn't used for anything unrelated to the single purpose, and isn't
used to judge creditworthiness. Shipped handles feedback only to deliver it.

**Privacy policy URL:** https://paperwork.tools/privacy

Its "Chrome extension" section has to be live before submitting.

## Distribution

- **Payments:** free of charge
- **Visibility:** Public
- **Regions:** All regions

## Test instructions

```text
No account is needed. Requires Chrome 151 or newer.

1. Open any PDF in a tab. The Paperwork bar appears beside the PDF reader. If another PDF extension was installed later, Chrome uses that one instead, so turn it off first.
2. Click "Organize pages" (first icon). Drag a thumbnail to reorder; click thumbnails to select them, then rotate, delete or extract. The reader updates after each change. "Save" downloads the edited copy.
3. Click "Watermark" (second icon), enter text and click "Preview", then "Download".
4. To see why "downloads" is needed, click the download button in the PDF reader's own toolbar. The file is saved under its proper name.
5. The toolbar button opens settings: turn the page tools off, or move the bar to the other side. Both settings are kept on the device.
```

## Before submitting

- [ ] Deploy the website, then check that https://paperwork.tools/privacy has a "Chrome extension" section
- [ ] Set the publisher name and verify the contact email in the dashboard's account settings
- [ ] Answer the trader question there (for the EU); a trader's contact details are shown publicly
- [ ] Upload the ZIP, paste the fields above and submit

Untick automatic publishing to choose the launch moment; an approved version waits up to 30 days.

## After it's published

- Add the store link to the website and [growth-plan.md](growth-plan.md).
- Check **Rate Paperwork** in the toolbar popup, which only works in the store version.

## Submissions

| Version | Date | Changes | Status |
| --- | --- | --- | --- |
| 0.1.0 | | First release | Draft |
