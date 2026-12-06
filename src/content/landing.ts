import type { ArticleBody } from "./articles.ts"

/** Landing pages for what people search for, by path. The tool itself sits above this text. */
export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Job portals, visa forms and exam sites often cap uploads at 100 KB. Compress your PDF here, on your own device, and check the new size before you download.",
    steps: {
      title: "How to get a PDF under 100 KB",
      items: [
        "Choose your PDF. Its current size appears next to the file name.",
        "Start with Recommended. If the PDF is mostly text, that may be enough.",
        "Still over 100 KB? Choose Custom, set the largest image side to about 800 px and the quality to about 40%, and compress again.",
        "If the size barely changes, choose Strong, which turns each page into a picture.",
        "Compare Before and After, then download when the result is under 100 KB.",
      ],
    },
    sections: [
      {
        title: "Is 100 KB realistic for your file?",
        paragraphs: [
          "The limit covers the whole file, so the number of pages matters most. One page can use all 100 KB, but ten pages get only 10 KB each, which is very little for a scan.",
          "A few pages of plain text usually fit. A one-page scan often fits with Custom. A long scanned document won’t fit while staying readable. Paperwork can’t aim for an exact size, so try a setting, read the result and adjust.",
        ],
      },
      {
        title: "Still too big?",
        paragraphs: [
          "Send fewer pages. Use Extract PDF pages to keep only the pages the form asks for.",
          "Scan again at a lower setting. Black and white or grayscale at 150 dpi makes a much smaller file than color at 300 dpi.",
          "If you have the original document, export it to PDF again instead of scanning a printout. Real text takes far less space than a picture of text.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I compress a PDF to exactly 100 KB?",
        answer:
          "Not to an exact number. Upload forms only need the file to be under the limit, so aim for anything below 100 KB. Paperwork shows the size before you download.",
      },
      {
        question: "Will my document still be readable?",
        answer:
          "Open the result and zoom in on the smallest text before you send it. If it’s blurry, raise the image size in Custom or send fewer pages.",
      },
      {
        question: "Is it safe to compress an ID card or certificate here?",
        answer:
          "Your file is processed in your browser and isn’t uploaded to Paperwork. It only leaves your device when you send it to the site that asked for it.",
      },
    ],
  },

  "/compress-pdf-to-1mb": {
    intro:
      "A 1 MB limit is common on application forms and company portals. Most reports and short scans can get there without becoming hard to read.",
    steps: {
      title: "How to get a PDF under 1 MB",
      items: [
        "Choose the PDF you want to shrink.",
        "Keep Recommended selected and choose Compress. Photos are scaled down, and text stays selectable.",
        "Check the size under After. If it’s still over 1 MB, choose Custom and lower the largest image side to about 1,000 px.",
        "Use Strong as the last step, if you don’t need to select or search the text.",
        "Download the smaller PDF.",
      ],
    },
    sections: [
      {
        title: "What makes a PDF larger than 1 MB",
        paragraphs: [
          "It’s nearly always pictures. A single phone photo can be several megabytes, while a page of text is usually a few dozen kilobytes. Embedded fonts add a little more.",
          "That’s why a 40-page text report may already be under 1 MB while a 3-page scan is over 10 MB, and why the scan is the one that shrinks well.",
        ],
      },
      {
        title: "Keep the text selectable",
        paragraphs: [
          "Light, Recommended and Custom only touch images and unused data, so you can still select, search and copy text. Strong replaces each page with a picture. Avoid it for CVs, since the systems that read them need real text.",
          "Recommended and Custom work on photos stored as JPEG. If a scan was saved in another format, they may change little, and Strong is the option that works.",
        ],
      },
    ],
    faq: [
      {
        question: "How many pages fit in 1 MB?",
        answer:
          "It depends on the content. Dozens of text pages can fit, while scanned pages might take 100 to 300 KB each, so expect somewhere between three and ten.",
      },
      {
        question: "Why didn’t my PDF get smaller?",
        answer:
          "It may already be optimized, or its size may come from fonts and graphics instead of photos. Try Strong, or split the document into parts.",
      },
      {
        question: "Does compressing add a watermark?",
        answer: "No. Paperwork doesn’t add watermarks or branding to your files.",
      },
    ],
  },

  "/compress-pdf-for-email": {
    intro:
      "When an email bounces because the attachment is too large, the PDF usually contains photos or scans at a much higher resolution than anyone needs on a screen.",
    steps: {
      title: "How to make a PDF small enough to email",
      items: [
        "Choose the PDF that’s too large to send.",
        "Keep Recommended selected and choose Compress.",
        "Compare the size before and after. Aim for well under the limit, not just below it.",
        "Download the smaller PDF and attach it to your email.",
      ],
    },
    sections: [
      {
        title: "What size should you aim for?",
        paragraphs: [
          "Many email services accept attachments of about 20 to 25 MB, but company mail servers are often stricter, and the recipient’s limit counts as well as yours.",
          "Attachments also grow by about a third when they’re encoded for email, so an 18 MB PDF takes up around 24 MB. Under 10 MB is a safe target, and under 5 MB is kinder to people reading on a phone.",
        ],
      },
      {
        title: "If it’s still too large",
        paragraphs: [
          "Use Split PDF to send the document in two or three emails, or only the pages that matter.",
          "You could also share a link from a cloud drive. For a confidential document, add a password in Unlock and protect PDF first, and send the password separately.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the PDF still print well?",
        answer:
          "Recommended keeps images up to 1,600 pixels on the longest side, which is fine for office printing. For a brochure or large photos, send the original through a file link instead.",
      },
      {
        question: "Can I zip the PDF instead?",
        answer:
          "It rarely helps. The contents of a PDF are normally compressed already, so a ZIP file ends up about the same size.",
      },
      {
        question: "Can I do this on my phone?",
        answer:
          "Yes. Open this page in your phone’s browser, pick the PDF from your files, compress it, then attach the downloaded copy.",
      },
    ],
  },

  "/merge-pdf-without-uploading": {
    intro:
      "Many online PDF mergers copy your files to a server first. This one runs inside your browser, so your documents stay where they are.",
    steps: {
      title: "How to merge PDFs on your own device",
      items: [
        "Choose two or more PDFs, or drop them onto the page.",
        "Drag the files into the order you want.",
        "To use only part of a file, enter its pages, such as 1-3, 5.",
        "Choose Merge PDFs. The combined file downloads straight away.",
      ],
    },
    sections: [
      {
        title: "How can a website merge files without uploading them?",
        paragraphs: [
          "When you open this page, your browser downloads the code that merges PDFs. When you choose files, that code reads them from your disk into your browser’s memory, builds the new PDF there, and saves it back to your device.",
          "Paperwork’s security policy also tells your browser which addresses the page’s code may connect to: Paperwork itself, and Cloudflare’s cookieless page-view counter. Your documents are sent to neither.",
        ],
      },
      {
        title: "Check it yourself",
        steps: [
          "Open this page and wait until it has finished loading.",
          "Turn off Wi-Fi, or switch to airplane mode.",
          "Merge two PDFs. It works, because no server is involved.",
        ],
      },
      {
        title: "When this matters",
        paragraphs: [
          "Contracts, payslips, medical records, bank statements and client files may be covered by confidentiality rules that don’t allow sending them to an outside service. Keeping the work on your device avoids that question. If you’re bound by a policy at work, check it first.",
        ],
      },
    ],
    faq: [
      {
        question: "Is there a limit on how many PDFs I can merge?",
        answer:
          "Paperwork doesn’t set one. The practical limit is your device’s memory, so a phone will struggle with very large files sooner than a computer.",
      },
      {
        question: "Does Paperwork see my file names?",
        answer:
          "No. Paperwork counts that a merge happened, with the language and country, but never file names or contents. The Privacy page lists everything that’s counted.",
      },
      {
        question: "Can I see the source code?",
        answer: "Yes. Paperwork’s code is public on GitHub, linked at the bottom of every page.",
      },
    ],
  },

  "/sign-pdf-free-no-account": {
    intro:
      "Someone sent you a form to sign and return. You shouldn’t need an account, a trial or a printer for that.",
    steps: {
      title: "How to sign a PDF without an account",
      items: [
        "Choose the PDF you need to sign.",
        "Draw your signature, type your name, or upload a picture of your signature.",
        "Choose Place on page, then drag the signature into position and resize it.",
        "Go to any other page that needs a signature or initials and place it again.",
        "Choose Save to download the signed PDF, then send it back.",
      ],
    },
    sections: [
      {
        title: "What “free” means here",
        paragraphs: [
          "There’s no signing limit, no watermark, and no step at the end that asks for an email address or a card. Paperwork has no accounts and no paid plan.",
          "Your document and signature stay on your device. Signatures you save for next time are stored in your browser, and you can delete them on the Privacy page.",
        ],
      },
      {
        title: "When you need something else",
        paragraphs: [
          "Paperwork places a visible signature on the page. It doesn’t verify who signed, record an audit trail, or collect signatures from other people.",
          "That’s enough for many everyday forms, but rules differ by country and by document. If the other side asks for a digital, qualified or certificate-based signature, use a signing service that provides one.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I also fill in the date and my name?",
        answer:
          "Yes. After signing, choose Continue in… and pick Annotate to type text anywhere on the page. You can also do it the other way round.",
      },
      {
        question: "How do I make a drawn signature look better?",
        answer:
          "Draw on a phone or tablet with your finger or a stylus instead of a mouse. Or sign on white paper, take a photo, remove the background, and upload it as a PNG.",
      },
      {
        question: "Can someone move my signature after I save?",
        answer:
          "The signature becomes part of the page instead of a loose annotation. Like any visible signature, though, someone with PDF editing software could still alter the file.",
      },
    ],
  },

  "/remove-password-from-pdf": {
    intro:
      "Bank statements and payslips often arrive locked. If you know the password, you can save a copy that opens without it.",
    steps: {
      title: "How to remove a password from a PDF",
      items: [
        "Keep Unlock PDF selected and choose the protected file.",
        "Enter the current password.",
        "Choose Unlock PDF.",
        "Download the copy and check that it opens without a password.",
      ],
    },
    sections: [
      {
        title: "You need the password",
        paragraphs: [
          "Paperwork opens the file with the password you enter, the same way a PDF reader does, then saves an unprotected copy. It doesn’t guess, crack or recover passwords.",
          "Don’t have it? Look in the email or letter that came with the file, since banks and employers often explain how the password is formed. Otherwise, ask the sender for a new copy. Only unlock documents you’re allowed to.",
        ],
      },
      {
        title: "Before you store the unlocked copy",
        paragraphs: [
          "Anyone who gets the new file can open it. Keep it somewhere protected, such as an encrypted disk or a password manager that stores files, and keep the original too.",
          "Want a password that’s easier to remember instead? Choose Protect PDF, enter the current password, and set a new one.",
        ],
      },
    ],
    faq: [
      {
        question: "The PDF opens without a password but won’t let me print or copy. Can this help?",
        answer:
          "Such a file has editing restrictions set by an owner password. Try it with the password field empty. If that fails, you need the owner password.",
      },
      {
        question: "Is it safe to enter my password here?",
        answer:
          "The password is used inside your browser to open the file. It isn’t sent to Paperwork or saved.",
      },
      {
        question: "Does unlocking change the document?",
        answer:
          "The pages stay the same. If the document carries a certificate-based digital signature, saving a new copy can make it invalid, so keep the original.",
      },
    ],
  },

  "/jpg-to-pdf": {
    intro:
      "Turn receipts, homework, ID photos or a stack of scans into one tidy PDF that anyone can open and print.",
    steps: {
      title: "How to convert JPG to PDF",
      items: [
        "Choose one or more JPG images, or drop them onto the page.",
        "Drag them into order. Each image becomes one page.",
        "Choose a page size: A4, Letter, or the same size as each image.",
        "Set the margin, then choose Create PDF to download it.",
      ],
    },
    sections: [
      {
        title: "Which page size to choose",
        paragraphs: [
          "Choose A4 or Letter for anything that will be printed or filed with other documents. Landscape photos get a landscape page, so nothing is cropped.",
          "Choose Same as image for screenshots, artwork or photos that will only be viewed on a screen. With no margin, the picture fills the page.",
        ],
      },
      {
        title: "Get a cleaner result from phone photos",
        paragraphs: [
          "Photograph documents from directly above, in even light, with the paper filling the frame. Crop each photo in your gallery app before converting.",
          "Photos from a modern phone make large PDFs. Once the PDF is ready, choose Continue in… and pick Compress PDF to shrink it.",
        ],
      },
    ],
    faq: [
      {
        question: "Does it work with PNG, WebP or HEIC?",
        answer:
          "PNG and WebP work in every modern browser, and you can mix them with JPGs. HEIC photos from an iPhone open in Safari. In other browsers, convert them to JPG first.",
      },
      {
        question: "How many images can I combine?",
        answer:
          "Paperwork doesn’t set a limit. If your device slows down with many large photos, make two PDFs and join them with Merge PDFs.",
      },
      {
        question: "Can I add images to a PDF I already have?",
        answer:
          "Yes. Convert the images here, then use Merge PDFs to add them before or after your document, or Organize pages to insert them in the middle.",
      },
    ],
  },

  "/pdf-to-png": {
    intro:
      "PNG keeps text, charts and line art crisp, which makes it the right choice for slides, websites and documentation.",
    steps: {
      title: "How to convert PDF to PNG",
      items: [
        "Choose the PDF you want to convert.",
        "Keep PNG selected and pick a resolution: 72, 150 or 300 dpi.",
        "Enter the pages you need, such as 1-3, 5, or leave the field empty for all of them.",
        "Choose Convert to images. One page downloads as a PNG, several as a ZIP file.",
      ],
    },
    sections: [
      {
        title: "Pick a resolution",
        paragraphs: [
          "An A4 page is about 595 × 842 pixels at 72 dpi, 1,240 × 1,754 at 150 dpi, and 2,480 × 3,508 at 300 dpi. Paperwork shows the size for your document before you convert.",
          "Use 150 dpi for slides and documents, and 300 dpi for print or for cropping in on a detail. 72 dpi is enough for small previews.",
        ],
      },
      {
        title: "PNG or JPG?",
        paragraphs: [
          "PNG is lossless, so edges and small text stay clean, but a page full of photos makes a large file. JPG is much smaller for photos and slightly softens sharp edges. You can switch to JPG above and set its quality.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the PNG have a transparent background?",
        answer: "No. Pages are drawn on white, the way they look in a PDF reader.",
      },
      {
        question: "Can I take just one picture out of the PDF?",
        answer:
          "This tool converts whole pages. Export the page at 300 dpi, then crop the picture in any image editor.",
      },
      {
        question: "Is my PDF uploaded to be converted?",
        answer: "No. Your browser draws the pages and saves the images on your device.",
      },
    ],
  },

  "/private-pdf-editor": {
    intro:
      "Mark up a PDF without giving a copy to anyone. Add text, highlights, images, shapes and comments above, then save the result to your device.",
    steps: {
      title: "How to edit a PDF privately",
      items: [
        "Choose a PDF. It opens in your browser and isn’t uploaded.",
        "Pick a tool, such as Text, Highlight, Image or Sticky note, and add it to the page.",
        "Select anything you’ve added to move, resize or restyle it.",
        "Choose Save to download the edited PDF. Your original stays unchanged.",
      ],
    },
    sections: [
      {
        title: "What you can and can’t edit",
        paragraphs: [
          "You can add to a page: typed text in many scripts, highlights, drawings, shapes, images, signatures and comments. With the other tools you can reorder or delete pages, add page numbers, and permanently redact text.",
          "You can’t rewrite the sentences already in the PDF. To fix a typo in the original text, change the source document and export it again, or use a full PDF editor installed on your computer.",
        ],
      },
      {
        title: "What “private” means here",
        paragraphs: [
          "Your PDF is opened, edited and saved by code running in your browser. There’s no account and no cloud storage. Paperwork counts basic usage, such as that a tool was opened, without cookies, file names or file contents.",
          "To protect you from losing work, unsaved annotations are kept in your browser for 7 days. On a shared computer, use a private window, or clear them on the Privacy page when you’re done.",
        ],
      },
      {
        title: "Test it with the internet off",
        paragraphs: [
          "Load this page, disconnect, then open and edit a PDF. An editor that relied on a server would stop working. This one doesn’t.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I hide text by drawing a black box over it?",
        answer:
          "No. A box only covers the text, which can still be copied from underneath. Use Redact PDF, which removes the text from the file.",
      },
      {
        question: "Does the edited PDF contain hidden information about me?",
        answer:
          "PDFs can carry properties such as an author name. To share a clean copy, open Unlock and protect PDF and choose Remove hidden info.",
      },
      {
        question: "Do I need to install anything?",
        answer:
          "No. It runs in a modern browser on a computer, tablet or phone. You can install it as an app if you want it in its own window.",
      },
    ],
  },

  "/offline-pdf-tools": {
    intro:
      "Planes, trains, hotel Wi-Fi and locked-down offices: Paperwork keeps working without a connection, because your device does the work.",
    steps: {
      title: "How to set up Paperwork for offline use",
      items: [
        "Open paperwork.tools in your browser while you’re online.",
        "Leave it open for a minute so the tools and fonts can finish downloading.",
        "Install it if you’d like an app icon. This step is optional.",
        "Switch to airplane mode and try a tool, so you know it’s ready before you travel.",
      ],
    },
    sections: [
      {
        title: "Install it as an app",
        paragraphs: [
          "Windows, Linux and ChromeOS: in Chrome or Edge, use the install icon in the address bar or the Install option in the browser menu.",
          "Mac: in Safari, choose File > Add to Dock. Chrome and Edge also offer to install it.",
          "iPhone and iPad: in Safari, tap Share, then Add to Home Screen.",
          "Android: in Chrome, open the menu and choose Install or Add to Home screen.",
        ],
      },
      {
        title: "What works offline",
        paragraphs: [
          "Every PDF tool does: merge, split, compress, sign, annotate, organize, rotate, protect, unlock, redact, watermark, number pages, and convert to and from images.",
          "There’s one exception to plan for. Fonts for adding Chinese, Japanese and Korean text are large, so they download the first time you use them. Use each one once while you’re online. The feedback form also needs a connection.",
        ],
      },
      {
        title: "Why it isn’t a big download",
        paragraphs: [
          "Paperwork is a web app that your browser stores on your device. There’s no installer to run and usually no administrator rights to ask for. It updates itself the next time you’re online.",
        ],
      },
    ],
    faq: [
      {
        question: "Will it stay available offline?",
        answer:
          "Yes, until you clear your browser’s data for the site. Browsers can also remove data for sites you haven’t used in a long time, so open it once before a trip.",
      },
      {
        question: "Does it work offline in a private window?",
        answer:
          "Only while that window stays open. Private windows delete stored data when you close them, so use a normal window or install the app.",
      },
      {
        question: "Is the offline version limited?",
        answer: "No. It’s the same app with the same tools, and it’s free.",
      },
    ],
  },
}
