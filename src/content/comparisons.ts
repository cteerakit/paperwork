import type { ArticleBody } from "./articles.ts"

/**
 * Comparisons with other services. Every claim about another service must come from one of its own
 * pages, listed in `sources`. Leave out what those pages don't say. When you re-check them, update
 * `checked`, which the page shows.
 */
const CHECKED = "2026-12-07"

const PAPERWORK = {
  files: "Processed in your browser. Files are never uploaded.",
  price: "Free. There’s no paid plan.",
  limits: "No limit on tasks or file size set by Paperwork. Very large files can exceed your device’s memory.",
  account: "None. There are no accounts.",
  offline: "Yes, in the browser or installed, after the first visit finishes loading.",
  ads: "No ads.",
  word: "No.",
  ocr: "No.",
  signatures: "Visible signature only. No certificate-based signatures or signing requests.",
}

const checkUploads =
  "You don’t have to take our word for it. Open Paperwork, wait for it to finish loading, disconnect from the internet, and use a tool. It still works, because the processing happens on your device."

export const COMPARISONS: Record<string, ArticleBody> = {
  "/paperwork-vs-ilovepdf": {
    intro:
      "The main difference is where the work happens. iLovePDF’s website processes files on its servers and offers far more tools. Paperwork does fewer things, but does them on your device, for free.",
    comparison: {
      other: "iLovePDF",
      checked: CHECKED,
      rows: [
        {
          label: "Where files are processed",
          paperwork: PAPERWORK.files,
          other:
            "The website sends files to iLovePDF’s servers and deletes them within 2 hours. Signed documents are kept for 5 years. The desktop app keeps files on your computer.",
        },
        {
          label: "Price",
          paperwork: PAPERWORK.price,
          other: "Free plan. Premium is US$7 a month, or US$48 a year.",
        },
        {
          label: "Free limits",
          paperwork: PAPERWORK.limits,
          other:
            "Set per tool. For example, Merge takes 25 files and 100 MB per task, and Compress takes 2 files and 200 MB.",
        },
        {
          label: "Ads",
          paperwork: PAPERWORK.ads,
          other: "An ad-free experience is listed as a Premium feature.",
        },
        {
          label: "Offline use",
          paperwork: PAPERWORK.offline,
          other: "With the desktop app for Windows and Mac.",
        },
        {
          label: "PDF to Word",
          paperwork: PAPERWORK.word,
          other: "Yes, on the free plan. Converting scans with OCR needs Premium.",
        },
        {
          label: "Text recognition (OCR)",
          paperwork: PAPERWORK.ocr,
          other: "Yes. Advanced OCR needs Premium.",
        },
        {
          label: "Signatures",
          paperwork: PAPERWORK.signatures,
          other: "Sign PDF is on the free plan. Advanced electronic signatures need a paid plan.",
        },
      ],
      sources: [
        { label: "iLovePDF pricing", url: "https://www.ilovepdf.com/pricing" },
        { label: "iLovePDF security", url: "https://www.ilovepdf.com/help/security" },
        { label: "iLovePDF Desktop", url: "https://www.ilovepdf.com/desktop" },
      ],
    },
    sections: [
      {
        title: "Choose Paperwork if",
        paragraphs: [
          "Your documents are private, such as contracts, ID cards, medical records or client files, and you’d rather not send them to anyone’s server, even for two hours.",
          "You want to merge, split, compress, sign, annotate, redact or protect PDFs without counting files per task, seeing ads or paying.",
        ],
      },
      {
        title: "Choose iLovePDF if",
        paragraphs: [
          "You need to convert between PDF and Word, Excel or PowerPoint, recognize text in scans, or ask other people to sign. Paperwork doesn’t do these.",
          "You want its tools but not the upload? iLovePDF says files stay on your computer when you use its desktop app.",
        ],
      },
      { title: "Check the privacy claim yourself", paragraphs: [checkUploads] },
    ],
    faq: [
      {
        question: "Is Paperwork a free alternative to iLovePDF?",
        answer:
          "For merging, splitting, compressing, signing, annotating, redacting, watermarking, numbering and protecting PDFs, and converting to and from images, yes. It doesn’t convert Office documents or recognize text in scans.",
      },
      {
        question: "Does iLovePDF upload my files?",
        answer:
          "On its website, yes. iLovePDF says files travel encrypted to its servers and are deleted within 2 hours. It says files stay on your computer in its desktop app.",
      },
    ],
  },

  "/paperwork-vs-smallpdf": {
    intro:
      "Smallpdf is a broad document service with a limited free tier and paid plans. Paperwork is a smaller, free set of tools that runs on your device. Which one fits depends on whether you need conversions or privacy more.",
    comparison: {
      other: "Smallpdf",
      checked: CHECKED,
      rows: [
        {
          label: "Where files are processed",
          paperwork: PAPERWORK.files,
          other: "On Smallpdf’s servers, which remove files after one hour for most tools.",
        },
        {
          label: "Price",
          paperwork: PAPERWORK.price,
          other: "Limited free tier, with paid plans for more.",
        },
        {
          label: "Free limits",
          paperwork: PAPERWORK.limits,
          other: "Its help page lists up to 2 conversions per day.",
        },
        {
          label: "Account",
          paperwork: PAPERWORK.account,
          other: "Not needed to compress a PDF. A free trial of Pro needs payment details.",
        },
        {
          label: "Offline use",
          paperwork: PAPERWORK.offline,
          other: "With the Windows desktop app, which its help page lists under Pro.",
        },
        {
          label: "PDF to Word",
          paperwork: PAPERWORK.word,
          other: "Yes.",
        },
        {
          label: "Text recognition (OCR)",
          paperwork: PAPERWORK.ocr,
          other: "Yes, with Pro.",
        },
        {
          label: "Signatures",
          paperwork: PAPERWORK.signatures,
          other: "Sign PDF tool and signing requests. Digital signatures are listed under Pro.",
        },
      ],
      sources: [
        { label: "Smallpdf help", url: "https://smallpdf.com/support" },
        { label: "Smallpdf Compress PDF", url: "https://smallpdf.com/compress-pdf" },
        { label: "Smallpdf Desktop", url: "https://smallpdf.com/desktop" },
      ],
    },
    sections: [
      {
        title: "Choose Paperwork if",
        paragraphs: [
          "You have more than a couple of PDFs to get through today. Paperwork has no daily limit, because your own device does the work.",
          "You can’t send the document to another company, or don’t want to. With Paperwork there’s no upload, so there’s nothing to delete afterwards.",
        ],
      },
      {
        title: "Choose Smallpdf if",
        paragraphs: [
          "You need PDF to Word, text recognition for scans, or signatures collected from other people, and a paid plan is worth it for you.",
          "Your company needs a supplier with formal certification. Smallpdf says it’s ISO 27001 certified. Paperwork is a personal project and has no certifications.",
        ],
      },
      { title: "Check the privacy claim yourself", paragraphs: [checkUploads] },
    ],
    faq: [
      {
        question: "Is there a Smallpdf alternative without a daily limit?",
        answer:
          "Paperwork has no daily limit on any of its tools. It covers merging, splitting, compressing, signing, annotating, redacting and protecting PDFs, but not Office conversion or OCR.",
      },
      {
        question: "How long does Smallpdf keep files?",
        answer:
          "Smallpdf says it removes files from its servers after one hour for most tools. Pro users can also choose to keep files in its storage.",
      },
    ],
  },

  "/paperwork-vs-adobe-acrobat-online": {
    intro:
      "Adobe’s free online tools are a way into Acrobat, the most complete PDF software there is. Paperwork covers the everyday jobs without a server, a sign-in or a subscription.",
    comparison: {
      other: "Adobe Acrobat online",
      checked: CHECKED,
      rows: [
        {
          label: "Where files are processed",
          paperwork: PAPERWORK.files,
          other: "On Adobe’s servers. Files are deleted unless you sign in to save them.",
        },
        {
          label: "Price",
          paperwork: PAPERWORK.price,
          other:
            "Free with limited use. On an annual plan billed monthly, Acrobat Standard is US$14.99 a month and Pro is US$19.99 a month.",
        },
        {
          label: "Free limits",
          paperwork: PAPERWORK.limits,
          other:
            "Merge takes up to 100 files and 1,500 pages. Compress takes files up to 2 GB, with unlimited use on paid plans.",
        },
        {
          label: "Account",
          paperwork: PAPERWORK.account,
          other:
            "Not needed to merge and download. Sign in to save or share files, or to reorganize pages after merging.",
        },
        {
          label: "Offline use",
          paperwork: PAPERWORK.offline,
          other:
            "The online tools use Adobe’s servers. Adobe says the Acrobat desktop app keeps files on your device when compressing.",
        },
        {
          label: "PDF to Word",
          paperwork: PAPERWORK.word,
          other: "Yes, free to try online and included in paid plans.",
        },
        {
          label: "Text recognition (OCR)",
          paperwork: PAPERWORK.ocr,
          other: "Free to try online. Turning scans into editable PDFs is listed for Pro.",
        },
        {
          label: "Editing existing text",
          paperwork: "No. You can add text, but not change what’s there.",
          other: "Included in paid plans, starting with Standard.",
        },
      ],
      sources: [
        { label: "Acrobat online tools", url: "https://www.adobe.com/acrobat/online.html" },
        { label: "Adobe Merge PDFs", url: "https://www.adobe.com/acrobat/online/merge-pdf.html" },
        { label: "Adobe Compress PDF", url: "https://www.adobe.com/acrobat/online/compress-pdf.html" },
        { label: "Acrobat pricing", url: "https://www.adobe.com/acrobat/pricing.html" },
      ],
    },
    sections: [
      {
        title: "Choose Paperwork if",
        paragraphs: [
          "You want to finish a small job, such as combining two files or signing a form, without signing in or sending the document to a server.",
          "You’d pay for Acrobat only to merge, split, compress, protect or redact now and then. Paperwork does those for free.",
        ],
      },
      {
        title: "Choose Adobe Acrobat if",
        paragraphs: [
          "You need to change the existing text of a PDF, turn scans into editable documents, export to Word or Excel, or encrypt with certificates. Those are Acrobat’s strengths, and Paperwork doesn’t do them.",
        ],
      },
      { title: "Check the privacy claim yourself", paragraphs: [checkUploads] },
    ],
    faq: [
      {
        question: "Can I edit a PDF without Adobe Acrobat?",
        answer:
          "It depends on the edit. Paperwork can add text, images, highlights, shapes, signatures and page numbers, and rearrange or remove pages. To rewrite text that’s already in the PDF, you need an editor such as Acrobat, or the original document.",
      },
      {
        question: "Do Adobe’s online PDF tools upload my file?",
        answer:
          "Yes. Adobe says your file is handled by its servers, and deleted unless you sign in to save it.",
      },
    ],
  },
}
