# Microsoft Store listing

The Store version is the website, packaged as an installed web app (PWA) with
[PWABuilder](https://www.pwabuilder.com). This page has everything
[Partner Center](https://partner.microsoft.com/dashboard) asks for, ready to paste.

Deploying the website updates the app too. A new package is only needed when its name, icon, or the
file types it opens change.

## Name

"Paperwork" is taken, and the Store also has a "Paperwork PDF Editor" by another developer, so stay clear
of "Paperwork PDF". Names to try, in order:

1. Paperwork.tools
2. Paperwork Tools

Reserve it under **Apps and games → New product → MSIX or PWA app**. Only Partner Center can tell
whether a name is free. The reserved name is what the Store shows; the app itself still says Paperwork.

## Package

1. In Partner Center, open **Product management → Product identity** and copy the Package ID, Publisher ID
   and publisher display name. None of them are secret.
2. Deploy the website, so PWABuilder reads the current manifest.
3. On [pwabuilder.com](https://www.pwabuilder.com), enter `https://paperwork.tools`, then choose
   **Package For Stores → Windows**.
4. Paste the three values exactly, and set the app name to the reserved name. Generate the package.
5. Unzip the download and run `install.ps1` from it to install the app on this PC. Then check:
   - it opens in its own window, with the right name and icon
   - right-click a PDF → **Open with** lists it, and the PDF opens in the app
   - right-click its taskbar icon to see Merge PDFs, Compress PDF, Sign and Organize pages
   - after it has been open online for a minute, it starts and edits a PDF offline
   - Save puts the file where you expect
6. Uninstall the test copy, then upload both the `.msixbundle` and the `.classic.appxbundle`.

Keep only **Windows 10/11 Desktop** ticked under device families.

## Pricing and availability

- **Markets:** all
- **Visibility:** public
- **Price:** free, no trial

## Properties

- **Category:** Utilities & tools
- **Privacy policy URL:** https://paperwork.tools/privacy
- **Website:** https://paperwork.tools
- **Support contact:** https://shipped.tools/feedback-widget/pcgALWgkYiQB

**Does the product access, collect or transmit personal information?** Yes. The feedback form has optional
name and email fields, and the privacy policy covers it. PDFs are never sent.

Leave the product declarations about purchases and accessibility testing unticked.

## Age ratings

Choose the utility/productivity type and answer truthfully. The answers should all be no: no violence,
sexual content, gambling, purchases, location sharing, or chatting with or sharing content with other users. The feedback form
reaches only the developer.

## Store listing (English)

Add only English at first. Every listing language needs its own translated description.

**Description**

```text
Everyday PDF tools that keep your documents on your device. Merge, split, compress, sign and edit PDFs without uploading them, and without an account.

ORGANIZE
• Merge several PDFs into one
• Split a PDF into separate files
• Reorder, rotate, delete and extract pages

EDIT AND SIGN
• Draw, type or upload your signature and place it on the page
• Add text, highlights, shapes, drawings and comments
• Add a watermark or page numbers

CONVERT AND COMPRESS
• Make a PDF smaller for email and upload
• Save pages as PNG or JPG images
• Turn photos and scans into a PDF

PROTECT
• Permanently remove sensitive text and cover it with black bars
• Add a password, or remove one from a PDF you can open
• Remove hidden information such as the author and title

PRIVATE
Your PDFs are opened and edited on your device. They are never uploaded. There are no ads. If you choose to send feedback, only what you enter or attach in the form is sent.

WORKS OFFLINE
Connect to the internet the first time you open the app. Once it has finished loading, the PDF tools work without a connection. Chinese, Japanese and Korean fonts for adding text download the first time you use them.

GOOD TO KNOW
• Saving makes a new copy. Keep your original.
• Very large PDFs depend on how much memory your device has.

Available in English, Deutsch, Español, Français, Bahasa Indonesia, 日本語, 한국어, Português, ไทย, Tiếng Việt and 中文.
```

**What's new in this version:** leave empty for the first submission

**Product features** (one per box)

```text
Merge, split and reorder PDFs
Compress PDFs for email and upload
Sign with a drawn, typed or uploaded signature
Add text, highlights, shapes and comments
Permanently redact sensitive text
Convert PDF pages to images, and images to PDF
Add or remove a password
Add watermarks and page numbers
Your files never leave your device
Works offline after the first launch
```

**Short description**

```text
Merge, split, compress, sign and edit PDFs on your own device. No uploads and no account.
```

**Search terms** (seven at most)

```text
pdf
merge pdf
compress pdf
sign pdf
split pdf
edit pdf
redact pdf
```

**Copyright and trademark info, additional license terms, developed by:** leave empty

**Graphics**, in `design/microsoft-store/`:

| Field | File | Caption |
| --- | --- | --- |
| Desktop screenshot 1 | `screenshot-1-organize.png` | Reorder, rotate and delete pages |
| Desktop screenshot 2 | `screenshot-2-sign.png` | Draw your signature and place it on the page |
| Desktop screenshot 3 | `screenshot-3-compress.png` | Make a PDF small enough to email |
| Desktop screenshot 4 | `screenshot-4-redact.png` | Permanently remove sensitive text |
| Desktop screenshot 5 | `screenshot-5-annotate.png` | Add text, highlights and shapes |
| Desktop screenshot 6 | `screenshot-6-all-tools.png` | All your PDF tools in one place, in light or dark |
| 1:1 app tile icon | `tile-300.png` | |
| 16:9 super hero art | `hero-3840x2160.png` | |

The screenshots show the real app with a made-up document. Four of them are also in
`public/screenshots/`, for the browser's install dialog. Retake both when the tools change. The hero art can't
contain the app's name or other text. `node scripts/generate-pwa-icons.mjs` draws the tile.

## Submission options

**Publishing:** choose "Don't publish until I select Publish now" to pick the launch moment.

**Why `runFullTrust`**, if it asks. PWABuilder's packages declare it, and the upload warning about it can be
ignored:

```text
This is a Progressive Web App packaged with Microsoft's PWABuilder. The capability is used by the package's launcher to install and open the web app with Microsoft Edge. The app runs no other native code.
```

**Notes for certification**

```text
No account is needed. All PDF tools are free.

The first launch needs an internet connection. The app is a Progressive Web App from https://paperwork.tools, which we own.

1. Choose a tool, such as Organize pages, and select any PDF.
2. Make a change, then click Save. The edited copy is downloaded and the original stays as it was.
3. To test opening files, right-click a PDF in File Explorer, choose Open with, and select this app.

PDFs are processed on the device and never uploaded.
```

## Before submitting

- [ ] Reserve the name
- [ ] Deploy the website, then check that https://paperwork.tools/manifest.webmanifest lists `shortcuts` and
      `screenshots`
- [ ] Make the package and test it on a PC
- [ ] Upload the packages, paste the fields above and submit

Review usually takes one to two business days.

## After it's published

- Add the store link to the website and [growth-plan.md](growth-plan.md).
- Visits from the Store app arrive with the referrer `app-info://platform/microsoft-store` on first launch.

## Submissions

| Package version | Date | Changes | Status |
| --- | --- | --- | --- |
| | | First release | Draft |
