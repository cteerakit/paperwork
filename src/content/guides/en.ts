import type { ArticleBody } from "../articles.ts"

/** How-to guides, by path. Each covers one tool on every kind of device. */
export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Some devices can join PDFs on their own, and others need a tool. Here’s the quickest way on each, starting with one that works everywhere.",
    steps: {
      title: "Merge PDFs in any browser",
      items: [
        "Open Merge PDFs and choose all the files you want to combine.",
        "Drag the files into the order they should appear.",
        "To leave pages out, enter the ones you want next to a file, such as 1-3, 5.",
        "Choose Merge PDFs, then open the download and check the order.",
      ],
    },
    sections: [
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. In File Explorer, hold Ctrl to select several PDFs, then drag them all onto the page at once.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can do simple merges. Open the first PDF, choose View > Thumbnails, then use Edit > Insert > Page from File to add another one. Drag the thumbnails to reorder pages. Work on a copy, so your original stays as it was.",
          "The browser steps are easier when you have many files or need only some pages from each.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Open Merge PDFs in Safari and tap to choose files. In the file picker, tap each PDF you want, then Open. Look for the merged PDF in the Downloads folder of the Files app.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Open Merge PDFs in Chrome. In the file picker, press and hold the first PDF, then tap the others to select them together. The result is saved to your Downloads folder.",
        ],
      },
      {
        title: "Common problems",
        paragraphs: [
          "A file won’t open: it may have a password. Unlock it first, then merge the unlocked copy.",
          "The pages have different sizes: that’s normal. Merging keeps each page as it was, so A4 and Letter pages can sit side by side.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I merge a Word document with a PDF?",
        answer:
          "Save the Word document as a PDF first, from Word or another editor, then merge the two PDFs.",
      },
      {
        question: "Will the merged file be very large?",
        answer:
          "It’s roughly the size of the originals added together. If that’s too much, run it through Compress PDF afterwards.",
      },
    ],
  },

  "/guides/split-pdf": {
    intro:
      "Break a long PDF into chapters, equal parts or single pages. It works the same way on any device, and your original stays in one piece.",
    steps: {
      title: "Split a PDF in any browser",
      items: [
        "Open Split PDF and choose your file.",
        "Choose By page ranges to pick pages, Every few pages for equal parts, or Every page for single pages.",
        "For ranges, type the pages you want. Each comma starts a new file.",
        "Check the list of files you’ll get, then create them.",
        "Open the download. Several files arrive together in a ZIP.",
      ],
    },
    sections: [
      {
        title: "Page ranges you can copy",
        paragraphs: [
          "5 gives you one file with only page 5.",
          "1-3, 4-10 gives you two files: pages 1 to 3, and pages 4 to 10.",
          "8- gives you one file from page 8 to the end.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. To open a ZIP, right-click it in File Explorer and choose Extract All. For one set of pages, you can also print the PDF, pick Microsoft Print to PDF as the printer and enter the pages, though links and bookmarks are lost that way.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "In Preview, choose View > Thumbnails, then drag a page thumbnail to the desktop to save it as its own PDF. For many pages or equal parts, the browser steps are faster. Double-click a ZIP to open it.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Tap the downloaded ZIP in the Files app to unpack it into a folder.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. Then open the ZIP from your Downloads folder with your phone’s file manager to extract the PDFs.",
        ],
      },
    ],
    faq: [
      {
        question: "Which number do I enter if the printed page numbers differ?",
        answer:
          "Enter the position in the file, not the printed number. If a report has a cover and a contents page before page 1, the printed page 1 is page 3 in the file.",
      },
      {
        question: "How do I remove pages instead of extracting them?",
        answer:
          "Use Delete PDF pages. Pick the pages you don’t want, and the rest downloads as one PDF.",
      },
    ],
  },

  "/guides/compress-pdf": {
    intro:
      "Compression mostly means shrinking the pictures inside a PDF. Choose the gentlest level that gets you under your limit.",
    steps: {
      title: "Compress a PDF in any browser",
      items: [
        "Open Compress PDF and choose your file.",
        "Keep Recommended selected and choose Compress.",
        "Compare the size before and after.",
        "If it’s still too large, try Custom with a smaller image size, then Strong.",
        "Download the result and check the smallest text before you send it.",
      ],
    },
    sections: [
      {
        title: "Which level to use",
        paragraphs: [
          "Light removes unused data and doesn’t change how the pages look. Recommended also scales down large photos. Custom lets you set the image size and quality. Strong turns whole pages into pictures, so text can’t be selected any more.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. If you still have the Word document, you can also save it as a PDF again and choose the Minimum size option.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview has a built-in option: choose File > Export, open the Quartz Filter menu and choose Reduce File Size. Check how the pictures look afterwards. To set the image size and quality yourself, use Custom in the steps above.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. If the PDF is in an email, save it to the Files app first. Very large scans need a lot of memory, so switch to a computer if the page reloads.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome, then share the smaller file from your Downloads folder. For new scans, lower the quality in your scanning app and you may not need to compress at all.",
        ],
      },
    ],
    faq: [
      {
        question: "Why does my PDF stay the same size?",
        answer:
          "It’s probably text only, or already compressed. Paperwork tells you when there’s nothing to gain. Strong may still help if you don’t need selectable text.",
      },
      {
        question: "Can I compress the same PDF twice?",
        answer:
          "You can, but each pass lowers image quality and saves less. Go back to the original and choose a stronger level instead.",
      },
    ],
  },

  "/guides/sign-pdf": {
    intro:
      "You can sign a form and send it back in a couple of minutes, without a printer. This guide covers visible signatures, the kind you’d write with a pen.",
    steps: {
      title: "Sign a PDF in any browser",
      items: [
        "Open Sign and choose the PDF.",
        "Draw your signature, type your name, or upload a picture of your signature.",
        "Choose Place on page, then drag and resize it to fit the line.",
        "Place it again wherever else you need to sign.",
        "Choose Save, then open the download and check every signature.",
      ],
    },
    sections: [
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. A mouse makes shaky signatures, so on a computer without a touchscreen, type your name or upload a picture instead. You can also sign with the drawing pen in Microsoft Edge’s PDF reader.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can sign too. Click the Show Markup Toolbar button, then Sign, and create a signature with your trackpad, your camera, or an iPhone or iPad. Drag it into place. Use whichever already has your saved signature.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Open Sign in Safari and draw with your finger or Apple Pencil. Turn the phone sideways for more room. You can also use Apple’s Markup on a PDF: tap the Markup button, then Add, then Add Signature.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Open Sign in Chrome and draw with your finger or a stylus. The signed PDF is saved to your Downloads folder, ready to attach to an email.",
        ],
      },
      {
        title: "Will it be accepted?",
        paragraphs: [
          "Many everyday forms accept a visible signature. Some contracts and government documents need a certificate-based digital signature, which Paperwork doesn’t create. If you’re not sure, ask the person who sent the form.",
        ],
      },
    ],
    faq: [
      {
        question: "How do I sign with a photo of my signature?",
        answer:
          "Sign on plain white paper with a dark pen, photograph it in good light and crop it closely. A PNG with the background removed looks best, since a white box can cover the line you’re signing on.",
      },
      {
        question: "Can two people sign the same PDF?",
        answer:
          "Yes, one after the other. Sign it, save it, and send the saved file to the next person to add theirs.",
      },
    ],
  },

  "/guides/annotate-pdf": {
    intro:
      "Review a draft, mark up lecture notes or type into a form that has no fields. The main thing is choosing a kind of note your reader will actually see.",
    steps: {
      title: "Annotate a PDF in any browser",
      items: [
        "Open Annotate and choose your PDF.",
        "Pick a tool, such as Text, Highlight, Pen, Arrow, Image or Sticky note.",
        "Click or drag on the page to add it.",
        "Select it to change its style, size or position.",
        "Choose Save to download a copy with your annotations.",
      ],
    },
    sections: [
      {
        title: "Text on the page or a comment?",
        paragraphs: [
          "Use Text for anything that must be seen or printed, because it becomes part of the page. Use Sticky note for remarks to a reviewer. Those are saved as PDF comments, which show in a comments panel and may not print.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Microsoft Edge can highlight, add comments and draw on PDFs, which is handy for quick reading notes. Use the steps above for shapes, images, or text placed anywhere on the page.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "In Preview, click the Show Markup Toolbar button to add highlights, shapes and text boxes. The browser steps always save a new file, so your original stays clean.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari, with a finger or Apple Pencil. For quick drawing, you can also use Apple’s Markup on the PDF.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. Zoom in before you draw or place small text, then zoom out to check the whole page.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I continue later?",
        answer:
          "Yes. Paperwork keeps unsaved annotations in your browser for 7 days. Open the same PDF in the same browser and they come back.",
      },
      {
        question: "Can I change an annotation after saving?",
        answer:
          "Text, shapes and drawings become part of the page, so they can’t be moved in the saved copy. Keep your original in case you need to start again.",
      },
    ],
  },

  "/guides/reorder-pdf-pages": {
    intro:
      "A scan came out back to front, or a page landed in the wrong chapter. Drag the pages into place and save a new copy.",
    steps: {
      title: "Reorder pages in any browser",
      items: [
        "Open Organize pages and choose your PDF. Every page appears as a thumbnail.",
        "Drag pages into the right order.",
        "Rotate or delete any page that needs it while you’re there.",
        "Choose Save to download the new PDF.",
      ],
    },
    sections: [
      {
        title: "Add pages as well as move them",
        paragraphs: [
          "Insert a blank page, for example so that a chapter starts on the right-hand side when printed. You can also insert the pages of another PDF, or duplicate a page that’s already there. Reset takes you back to the original.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. Make the window as wide as you can, so more thumbnails fit on each row and you drag shorter distances.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can do this too. Choose View > Thumbnails and drag pages to move them. To add pages, choose Edit > Insert. Duplicate the file first, so you can go back.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Turn the phone sideways to see more pages in each row.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. For long documents, a tablet or a computer shows more pages at a time and makes dragging easier.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the printed page numbers change?",
        answer:
          "No. Numbers printed on the pages are part of their content and move with them. Reorder first, then add new numbers with Page numbers if you need them.",
      },
      {
        question: "Does this change my original file?",
        answer:
          "No. You get a new PDF, and your original stays as it was. Make sure you send the new one.",
      },
    ],
  },

  "/guides/rotate-pdf": {
    intro:
      "Turning the page in a PDF reader often changes only your own view. To fix it for everyone, the rotation has to be saved in the file.",
    steps: {
      title: "Rotate a PDF in any browser",
      items: [
        "Open Rotate PDF and choose your file.",
        "To turn every page, choose Rotate left or Rotate right.",
        "To turn only some, click those pages first, or use the arrows on a single page.",
        "Choose Save, then open the download to check it.",
      ],
    },
    sections: [
      {
        title: "Sideways or upside down?",
        paragraphs: [
          "Each click turns a page by a quarter. If the top of the text is on the left, rotate right once. If it’s on the right, rotate left once. For an upside-down page, rotate twice in either direction.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. If a PDF looks right on your screen but the other person sees it sideways, you probably turned the view and not the file.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can rotate pages: choose View > Thumbnails, select the pages, then use the Rotate button in the toolbar and save. Use the browser steps if you’d like to keep the original untouched.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Lock the screen orientation first, so the page doesn’t turn along with your phone while you’re checking it.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. If auto-rotate is on, turn it off while you check which way the pages face.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I straighten a slightly crooked scan?",
        answer:
          "No. Pages turn in steps of 90 degrees. For a page that’s a few degrees off, scan it again or use a scanning app that straightens pages.",
      },
      {
        question: "Why do only some pages print sideways?",
        answer:
          "The document probably mixes portrait and landscape pages. Printers usually handle that on their own, so check the orientation setting in the print window before you rotate anything.",
      },
    ],
  },

  "/guides/delete-pdf-pages": {
    intro:
      "Blank scans, cover sheets, pages meant for someone else: take them out before you send the file.",
    steps: {
      title: "Delete pages in any browser",
      items: [
        "Open Delete PDF pages and choose your file.",
        "Click the pages you want to remove, or type their numbers, such as 2, 5-8.",
        "Check the marked pages, then choose the Delete button.",
        "Open the download and look through it once before you share it.",
      ],
    },
    sections: [
      {
        title: "Removing private pages",
        paragraphs: [
          "Deleting works on whole pages. If a page has both things to share and things to hide, use Redact PDF to remove only the sensitive text.",
          "Check the rest of the document too. A table of contents, a summary or a bookmark can still mention what was on the pages you removed.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. You could also print only the pages you want to Microsoft Print to PDF, but links and bookmarks are lost that way.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "In Preview, choose View > Thumbnails, select a page and press Delete. Work on a copy of the file, so you can get the page back.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. In a long document, typing the page numbers is quicker than scrolling to each page.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. The new file has “pages-deleted” in its name, so you can tell it apart from the original when you attach it.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I get a deleted page back?",
        answer:
          "Not from the new file. Your original isn’t changed, so keep it until you’re sure you don’t need it.",
      },
      {
        question: "Should I delete or extract?",
        answer:
          "Delete when you want to keep most of the document. If you need only a few pages from a long one, Extract PDF pages is quicker.",
      },
    ],
  },

  "/guides/extract-pdf-pages": {
    intro:
      "When someone needs two pages of an 80-page report, send them two pages. The rest of the document stays with you.",
    steps: {
      title: "Extract pages in any browser",
      items: [
        "Open Extract PDF pages and choose your file.",
        "Click the pages you want, or type their numbers, such as 1-3, 5.",
        "Choose the Extract button. The pages download together as one PDF.",
        "Open the new file to check that nothing is missing.",
      ],
    },
    sections: [
      {
        title: "Page ranges you can copy",
        paragraphs: [
          "4 takes only page 4.",
          "1-3, 7 takes pages 1, 2, 3 and 7.",
          "10- takes everything from page 10 to the end.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in Edge, Chrome or Firefox. The other common way, printing chosen pages to Microsoft Print to PDF, works too but loses links and bookmarks.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "In Preview, choose View > Thumbnails, then drag a page thumbnail to the desktop to save it as its own PDF. For pages from different parts of a long document, the browser steps are easier.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari, then share the new PDF from the Files app.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. Look for the file with “extracted” in its name in your Downloads folder.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I change the order of the extracted pages?",
        answer:
          "They keep the order of the original. To rearrange them, choose Continue in… and pick Organize pages.",
      },
      {
        question: "What’s the difference between extracting and splitting?",
        answer:
          "Extracting gives you one PDF with the pages you picked. Splitting divides a document into several files.",
      },
    ],
  },

  "/guides/remove-pdf-password": {
    intro:
      "Bank statements and payslips often arrive locked. If you know the password, you can save a copy that opens without it.",
    steps: {
      title: "Remove a password in any browser",
      items: [
        "Open Unlock PDF and choose the protected file.",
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
          "Want a password that’s easier to remember instead? Open the file in Protect PDF, enter the current password, and set a new one.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in your browser. The copy has “unlocked” in its name, so it’s easy to tell from the original.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Use the steps above in your browser. To check the result, open the copy in Preview. It shouldn’t ask for a password.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "If the PDF is in an email, save it to the Files app first. Then use the steps above in Safari.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Download the PDF from your email or bank app first. Then use the steps above in Chrome.",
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

  "/guides/password-protect-pdf": {
    intro:
      "A password keeps a PDF closed to people who don’t have it, even if the email goes to the wrong person. How well it works depends on the password you choose.",
    steps: {
      title: "Add a password in any browser",
      items: [
        "Open Protect PDF and choose your file.",
        "Enter a new password, then enter it again to confirm.",
        "Choose Protect PDF and download the protected copy.",
        "Open the copy to check that it asks for the password.",
      ],
    },
    sections: [
      {
        title: "Choose and share the password well",
        paragraphs: [
          "Use a long password, such as four or five unrelated words. Avoid birthdays, phone numbers and ID numbers, which are easy to guess.",
          "Send the password a different way from the file. If you email the PDF, tell the other person the password by phone or in a chat app. Save it in your password manager, because Paperwork can’t recover a forgotten password.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. If you’re starting from a Word document, Word can also encrypt the PDF with a password when you save it, under the PDF options.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "In Preview, choose File > Export and click Permissions. Select Require Password To Open Document, enter the passwords, then choose Apply and Save. The browser steps need only one password.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Save the password in your password manager before you leave the page.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. Send the copy with “protected” in its name, not the original.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I stop people from printing or copying?",
        answer:
          "Paperwork sets a password for opening the file. It has no settings for print or copy restrictions, which some PDF readers ignore anyway.",
      },
      {
        question: "How do I change the password later?",
        answer:
          "Open the protected file in Protect PDF, enter the current password, and set a new one. Copies you’ve already sent keep the old password.",
      },
    ],
  },

  "/guides/remove-pdf-metadata": {
    intro:
      "A PDF can say more than its pages show, such as who wrote it, when, and with which app. Clear that before you publish a file or send it to someone you don’t know.",
    steps: {
      title: "Remove metadata in any browser",
      items: [
        "Open Remove hidden info and choose your file.",
        "If the PDF has a password, enter it.",
        "Choose Remove hidden info.",
        "Download the copy and share that one, not the original.",
      ],
    },
    sections: [
      {
        title: "What is removed and what stays",
        paragraphs: [
          "The copy has no document properties, XMP metadata, bookmarks, tags, scripts or attached files. Page content, links and form fields stay.",
          "Anything you can see on a page stays too, including names in headers and footers. Use Redact PDF to remove text. Check the file name as well, since it can give away a name or a date.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above in your browser. To check the result, open the copy in a PDF reader that shows document properties and look for an author or title.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Use the steps above in your browser. To check the result, open the copy in Preview and choose Tools > Show Inspector.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Share the copy with “cleaned” in its name.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. Share the copy with “cleaned” in its name.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the copy still have a password?",
        answer:
          "No. If the original had one, the copy opens without it. Add a new password in Protect PDF if you need one.",
      },
      {
        question: "Why keep the original?",
        answer:
          "The copy loses its bookmarks and its tags, which help screen readers follow the document. A certificate-based digital signature can also become invalid.",
      },
    ],
  },

  "/guides/redact-pdf": {
    intro:
      "Drawing a black box over text often only hides it. The words can still be in the file, where anyone can copy them. Proper redaction removes them.",
    steps: {
      title: "Redact text in any browser",
      items: [
        "Open Redact PDF and choose your file.",
        "Drag across the text you want to remove, then choose Redact selected text.",
        "To catch every mention, search for a name or number, or use quick find for emails, phone numbers and card numbers.",
        "Turn on Remove hidden information to clear document properties, bookmarks and attached files too.",
        "Review every page, then choose Save redacted PDF.",
      ],
    },
    sections: [
      {
        title: "Check the result before you share it",
        steps: [
          "Open the redacted file, not the original.",
          "Press Ctrl+F, or Command+F on a Mac, and search for the words you removed.",
          "Select the text around a black bar, copy it, and paste it into a note. The removed words shouldn’t appear.",
          "Look for the same details in headers, footers, pictures and the file name.",
        ],
      },
      {
        title: "Scanned pages and pictures",
        paragraphs: [
          "Redact PDF works on real, selectable text. It can’t remove words that are part of a picture, such as a scan or a photo of an ID card. For those, black out the area in an image editor, export a flat image, and make a new PDF from it.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. Don’t use the pen or highlighter in a PDF reader to hide text. They draw on top and can leave the words in place.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Use the steps above in Safari or another browser. A black rectangle from a shape tool is only a cover, so don’t rely on one to hide text.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Don’t hide text with the Markup pen, even when the line looks solid. Searching is easier than selecting text by hand on a small screen.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. For legal or medical documents, do the final check on a larger screen, where missed details are easier to spot.",
        ],
      },
    ],
    faq: [
      {
        question: "Can redaction be undone?",
        answer:
          "Not in the saved file, because the text is no longer there. Keep your original somewhere safe in case you need it.",
      },
      {
        question: "Does the length of the black bar give anything away?",
        answer:
          "It can hint at how long a word was. If that matters, redact some of the surrounding text as well.",
      },
    ],
  },

  "/guides/watermark-pdf": {
    intro:
      "A watermark tells readers what they’re looking at: a draft, a confidential copy, or your work. It should be easy to notice and easy to read through.",
    steps: {
      title: "Add a watermark in any browser",
      items: [
        "Open Watermark and choose your PDF.",
        "Choose Text and type your wording, or Image or logo and pick a file.",
        "For text, choose Center for one watermark or Repeat to fill the page.",
        "Adjust how it looks while you watch the preview.",
        "Choose the pages to mark, then choose Add watermark.",
      ],
    },
    sections: [
      {
        title: "Settings that stay readable",
        paragraphs: [
          "Keep the opacity low enough to read the document through the watermark, and check it on the page with the most text. Gray works on most documents. Red stands out more for DRAFT or VOID.",
          "Choose Repeat when you want it to be harder to crop out. Choose Center for a cleaner look. For a logo, use a PNG with a transparent background and place it in a corner.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. If you have the Word document, you can also add a watermark from Word’s Design tab before you save it as a PDF.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Use the steps above. You can add a text box to a single page in Preview, but for the same mark on every page, the browser steps are quicker.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Save your logo to Photos or the Files app first, so you can pick it when asked.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. The preview is small on a phone, so open the finished PDF and zoom in before you send it.",
        ],
      },
    ],
    faq: [
      {
        question: "Can someone remove the watermark?",
        answer:
          "A determined person with editing software can. A watermark discourages misuse and labels the file, but doesn’t protect it. Add a password if you need to control who opens it.",
      },
      {
        question: "Can I put each recipient’s name on their copy?",
        answer:
          "Yes, one copy at a time. Add a watermark with the first name, download it, then start again from the original with the next name.",
      },
    ],
  },

  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Page numbers make a long PDF easier to discuss and to put back in order after printing. Add them last, when the page order is final.",
    steps: {
      title: "Number pages in any browser",
      items: [
        "Open Page numbers and choose your PDF.",
        "Choose a position, such as bottom center.",
        "Set the format. {n} is the page number and {total} is the last number.",
        "Set the first number and the range of pages to number.",
        "Choose Add page numbers and check the first and last pages.",
      ],
    },
    sections: [
      {
        title: "Formats you can copy",
        paragraphs: [
          "{n} gives you 1, 2, 3.",
          "Page {n} of {total} gives you Page 1 of 10.",
          "Appendix A-{n} gives you Appendix A-1.",
        ],
      },
      {
        title: "Skip the cover page",
        paragraphs: [
          "Enter 2- as the page range and start at 1. The cover stays clean, and the second page becomes page 1. With a cover and a contents page, use 3- instead.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. If you have the Word document, add the numbers there with Insert > Page Number and save it as a PDF again, so they match the document’s style.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Use the steps above in Safari or another browser. If the document came from Pages or Word, adding the numbers there and exporting again works too.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. The curly brackets in {n} are on the keyboard’s symbols page: tap 123, then #+=. Or keep the format that’s already filled in.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. If a number lands on top of the text, switch to another position or make the font smaller.",
        ],
      },
    ],
    faq: [
      {
        question: "How do I number several PDFs as one set?",
        answer:
          "Merge them first, then number the merged file. To keep them separate, start each file at the number after the previous file’s last page.",
      },
      {
        question: "Can I remove page numbers I added?",
        answer:
          "Not from the saved copy. Go back to the version without numbers, so keep your original.",
      },
    ],
  },

  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Pictures of pages are useful for slides, chat apps and websites that don’t accept PDFs. Choose the format by what’s on the page.",
    steps: {
      title: "Convert a PDF to images in any browser",
      items: [
        "Open PDF to images and choose your file.",
        "Choose PNG for text and graphics, or JPG for photos.",
        "Pick 72, 150 or 300 dpi.",
        "Enter the pages you need, or leave the field empty for all of them.",
        "Choose Convert to images. Several pages download as a ZIP file.",
      ],
    },
    sections: [
      {
        title: "Which settings to use",
        paragraphs: [
          "For a slide or a document: PNG at 150 dpi. For printing: PNG or JPG at 300 dpi. For a chat or a small preview: JPG at 72 or 150 dpi.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. For a single page at screen quality, you can also take a screenshot with Windows+Shift+S, but it will look soft when enlarged or printed.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can export as an image: choose File > Export, then pick a type from the Format menu. Use the browser steps when you want many pages at once as separate files.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari. Convert one page to get an image directly, which you can share from the Files app. Several pages arrive as a ZIP, so tap it to unpack.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome. If the page warns about memory, convert fewer pages at a time or choose a lower resolution.",
        ],
      },
    ],
    faq: [
      {
        question: "Why is the text blurry?",
        answer:
          "The resolution is too low for how large you’re showing it. Convert again at 300 dpi instead of enlarging the image.",
      },
      {
        question: "Can I turn the images back into a PDF?",
        answer:
          "Yes, with Images to PDF, but the text will be part of the pictures and no longer selectable. Keep the original PDF.",
      },
    ],
  },

  "/guides/images-to-pdf": {
    intro:
      "One PDF is easier to send, print and file than twelve separate photos. Here’s how to make one with the pages in the right order.",
    steps: {
      title: "Make a PDF from photos in any browser",
      items: [
        "Open Images to PDF and choose your photos.",
        "Drag them into order. Each photo becomes a page.",
        "Choose A4 or Letter for printing, or Same as image for viewing on a screen.",
        "Choose a margin, then choose Create PDF.",
      ],
    },
    sections: [
      {
        title: "Prepare your photos",
        paragraphs: [
          "Crop and rotate photos in your gallery app first. It takes a few seconds each, and makes the difference between a pile of snapshots and something that looks scanned.",
          "If the finished PDF is too large to send, choose Continue in… and pick Compress PDF.",
        ],
      },
      {
        title: "On Windows",
        paragraphs: [
          "Use the steps above. You can also select pictures in File Explorer, print them, and pick Microsoft Print to PDF as the printer, but you get less control over the order and page layout.",
        ],
      },
      {
        title: "On Mac",
        paragraphs: [
          "Preview can convert an image: choose File > Export, then PDF from the Format menu. To combine many photos and set one page size for all of them, use the browser steps.",
        ],
      },
      {
        title: "On iPhone and iPad",
        paragraphs: [
          "Use the steps above in Safari, which can open the HEIC photos iPhones take. If you’re capturing paper, the document scanner in the Notes app straightens pages for you.",
        ],
      },
      {
        title: "On Android",
        paragraphs: [
          "Use the steps above in Chrome and pick the photos from your gallery. If your phone saves HEIC photos, switch its camera to JPG, or convert them first.",
        ],
      },
    ],
    faq: [
      {
        question: "Why won’t my HEIC photo open?",
        answer:
          "Most browsers other than Safari can’t read HEIC. Open Images to PDF in Safari, or save the photo as a JPG first.",
      },
      {
        question: "Can I add more photos later?",
        answer:
          "Yes. Make a second PDF from the new photos, then join the two with Merge PDFs.",
      },
    ],
  },
}
