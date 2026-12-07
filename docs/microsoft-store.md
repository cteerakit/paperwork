# Microsoft Store listing

The Store version is the website as an installed web app (PWA): a small package that has Microsoft Edge open
it in its own window. This page has everything [Partner Center](https://partner.microsoft.com/dashboard)
asks for, ready to paste.

Deploying the website updates the app too. A new package is only needed when its name, icon, or the
file types it opens change.

## Name

**Paperwork: PDF Reader and Editor**, reserved in Partner Center. "Paperwork" alone was taken. The Store and the
Start menu show the full name; the app itself still says Paperwork.

If the review objects to descriptive words in the name, reserve a shorter one such as Paperwork.tools, change
`APP_NAME` in `scripts/build-store-package.mjs`, and build again.

## Package

On Windows, with the Windows SDK installed:

```powershell
node scripts/build-store-package.mjs 1.0.0
```

Upload `dist-store/Paperwork-1.0.0.msixbundle`. It isn't signed; the Store signs it. Each later upload needs a
higher version.

The script has the identity values from **Product management → Product identity**, and writes the same kind
of package as [PWABuilder](https://www.pwabuilder.com), whose Windows packaging
[broke in December 2026](https://github.com/pwa-builder/PWABuilder/issues/6698). PWABuilder also makes a
"classic" package for Windows 10 versions older than 2004. This one needs version 2004 or newer.

To try it on this PC first, turn on Developer Mode in Windows settings, then:

```powershell
Add-AppxPackage -Register dist-store/package/AppxManifest.xml
```

Check that:

- it opens in its own window, with the right name and icon
- right-click a PDF → **Open with** lists it. Edge asks before opening the file, then the app shows it
- after it has been open online for a minute, it starts and edits a PDF offline
- Save puts the file where you expect

Remove it again before installing the Store version:

```powershell
Get-AppxPackage TeerakitChantrakul.PaperworkPDFReaderandEditor | Remove-AppxPackage
```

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

**Why `runFullTrust`**, if it asks. Packages that open in Edge need it, so the upload warning about it is
expected:

```text
This is a Progressive Web App that uses the Hosted App Model with Microsoft Edge as its host. Edge's PWA host runs with full trust, so the package has to declare this capability. The package contains only icons and a manifest, and no native code of its own.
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

- [x] Reserve the name
- [ ] Deploy the website, then check that https://paperwork.tools/manifest.webmanifest lists `shortcuts` and
      `screenshots`
- [ ] Build the package and test it on a PC
- [ ] Upload the package, paste the fields above and submit

Review usually takes one to two business days.

## After it's published

- Add the store link to the website and [growth-plan.md](growth-plan.md).
- Visits from the Store app arrive with the referrer `app-info://platform/microsoft-store` on first launch.

## Submissions

| Package version | Date | Changes | Status |
| --- | --- | --- | --- |
| 1.0.0 | | First release | Draft |
