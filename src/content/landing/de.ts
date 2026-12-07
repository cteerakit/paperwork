import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Jobportale, Visumsformulare und Prüfungsseiten begrenzen Uploads oft auf 100 KB. Komprimiere dein PDF hier auf deinem eigenen Gerät und prüfe die neue Größe, bevor du es herunterlädst.",
    steps: {
      title: "So bekommst du ein PDF unter 100 KB",
      items: [
        "Wähle dein PDF aus. Die aktuelle Größe steht neben dem Dateinamen.",
        "Beginne mit „Empfohlen“. Wenn das PDF hauptsächlich Text enthält, reicht das vielleicht schon.",
        "Immer noch über 100 KB? Wähle „Benutzerdefiniert“, stelle die längste Bildseite auf etwa 800 px und die Qualität auf etwa 40 % und komprimiere noch einmal.",
        "Wenn sich die Größe kaum ändert, wähle „Stark“. Damit wird jede Seite zu einem Bild.",
        "Vergleiche „Vorher“ und „Nachher“ und lade die Datei herunter, sobald sie unter 100 KB liegt.",
      ],
    },
    sections: [
      {
        title: "Sind 100 KB für deine Datei realistisch?",
        paragraphs: [
          "Das Limit gilt für die ganze Datei, deshalb kommt es vor allem auf die Seitenzahl an. Eine einzelne Seite kann die vollen 100 KB nutzen, bei zehn Seiten bleiben nur je 10 KB, und das ist für einen Scan sehr wenig.",
          "Ein paar Seiten reiner Text passen meistens. Ein einseitiger Scan passt oft mit „Benutzerdefiniert“. Ein langes gescanntes Dokument passt nicht, wenn es lesbar bleiben soll. Paperwork kann keine exakte Größe ansteuern. Probiere also eine Einstellung aus, sieh dir das Ergebnis an und passe sie an.",
        ],
      },
      {
        title: "Immer noch zu groß?",
        paragraphs: [
          "Sende weniger Seiten. Mit „PDF-Seiten extrahieren“ behältst du nur die Seiten, die das Formular verlangt.",
          "Scanne noch einmal mit niedrigerer Einstellung. Schwarz-Weiß oder Graustufen mit 150 dpi ergeben eine viel kleinere Datei als Farbe mit 300 dpi.",
          "Wenn du das Originaldokument hast, exportiere es neu als PDF, statt einen Ausdruck zu scannen. Echter Text braucht viel weniger Platz als ein Bild von Text.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich ein PDF auf genau 100 KB komprimieren?",
        answer:
          "Nicht auf eine exakte Zahl. Upload-Formulare verlangen nur, dass die Datei unter dem Limit liegt. Alles unter 100 KB reicht also. Paperwork zeigt dir die Größe vor dem Herunterladen.",
      },
      {
        question: "Bleibt mein Dokument lesbar?",
        answer:
          "Öffne das Ergebnis und zoome auf den kleinsten Text, bevor du es verschickst. Wenn er unscharf ist, erhöhe die Bildgröße unter „Benutzerdefiniert“ oder sende weniger Seiten.",
      },
      {
        question:
          "Kann ich hier einen Ausweis oder ein Zeugnis sicher komprimieren?",
        answer:
          "Deine Datei wird in deinem Browser verarbeitet und nicht zu Paperwork hochgeladen. Sie verlässt dein Gerät erst, wenn du sie an die Website sendest, die sie verlangt.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "Ein Limit von 1 MB ist bei Bewerbungsformularen und Firmenportalen üblich. Die meisten Berichte und kurzen Scans schaffen das und bleiben dabei gut lesbar.",
    steps: {
      title: "So bekommst du ein PDF unter 1 MB",
      items: [
        "Wähle das PDF aus, das du verkleinern möchtest.",
        "Lass „Empfohlen“ ausgewählt und wähle „Komprimieren“. Fotos werden verkleinert, Text bleibt markierbar.",
        "Prüfe die Größe unter „Nachher“. Liegt sie noch über 1 MB, wähle „Benutzerdefiniert“ und verringere die längste Bildseite auf etwa 1.000 px.",
        "Nimm „Stark“ als letzten Schritt, wenn du den Text nicht markieren oder durchsuchen musst.",
        "Lade das kleinere PDF herunter.",
      ],
    },
    sections: [
      {
        title: "Warum ein PDF größer als 1 MB ist",
        paragraphs: [
          "Fast immer liegt es an Bildern. Ein einziges Handyfoto kann mehrere Megabyte groß sein, eine Textseite dagegen meist nur ein paar Dutzend Kilobyte. Eingebettete Schriften kommen noch etwas dazu.",
          "Deshalb kann ein 40-seitiger Textbericht schon unter 1 MB liegen, während ein 3-seitiger Scan über 10 MB hat. Und deshalb lässt sich gerade der Scan gut verkleinern.",
        ],
      },
      {
        title: "Text markierbar halten",
        paragraphs: [
          "„Leicht“, „Empfohlen“ und „Benutzerdefiniert“ ändern nur Bilder und ungenutzte Daten. Du kannst Text also weiterhin markieren, durchsuchen und kopieren. „Stark“ ersetzt jede Seite durch ein Bild. Nimm es nicht für Lebensläufe, denn die Systeme, die sie auslesen, brauchen echten Text.",
          "„Empfohlen“ und „Benutzerdefiniert“ wirken bei Fotos, die als JPEG gespeichert sind. Wurde ein Scan in einem anderen Format gespeichert, ändert sich eventuell wenig, und „Stark“ ist die Option, die hilft.",
        ],
      },
    ],
    faq: [
      {
        question: "Wie viele Seiten passen in 1 MB?",
        answer:
          "Das hängt vom Inhalt ab. Textseiten passen zu Dutzenden hinein, gescannte Seiten können je 100 bis 300 KB brauchen. Rechne dann mit drei bis zehn Seiten.",
      },
      {
        question: "Warum ist mein PDF nicht kleiner geworden?",
        answer:
          "Vielleicht ist es schon optimiert, oder die Größe kommt von Schriften und Grafiken statt von Fotos. Probiere „Stark“ oder teile das Dokument auf.",
      },
      {
        question: "Fügt die Komprimierung ein Wasserzeichen hinzu?",
        answer:
          "Nein. Paperwork fügt deinen Dateien weder Wasserzeichen noch Logos hinzu.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Wenn eine E-Mail zurückkommt, weil der Anhang zu groß ist, enthält das PDF meist Fotos oder Scans mit viel höherer Auflösung, als man am Bildschirm braucht.",
    steps: {
      title: "So wird ein PDF klein genug für eine E-Mail",
      items: [
        "Wähle das PDF aus, das zum Senden zu groß ist.",
        "Lass „Empfohlen“ ausgewählt und wähle „Komprimieren“.",
        "Vergleiche die Größe vorher und nachher. Bleib deutlich unter dem Limit, nicht nur knapp darunter.",
        "Lade das kleinere PDF herunter und hänge es an deine E-Mail an.",
      ],
    },
    sections: [
      {
        title: "Welche Größe solltest du anpeilen?",
        paragraphs: [
          "Viele E-Mail-Dienste nehmen Anhänge von etwa 20 bis 25 MB an, aber Mailserver von Firmen sind oft strenger, und das Limit auf der Empfängerseite zählt genauso wie deins.",
          "Außerdem wachsen Anhänge bei der Kodierung für E-Mails um etwa ein Drittel. Ein PDF mit 18 MB belegt also rund 24 MB. Unter 10 MB bist du auf der sicheren Seite, und unter 5 MB freut sich, wer am Handy liest.",
        ],
      },
      {
        title: "Wenn es immer noch zu groß ist",
        paragraphs: [
          "Mit „PDF teilen“ verschickst du das Dokument in zwei oder drei E-Mails oder nur die wichtigen Seiten.",
          "Du kannst auch einen Link aus einem Cloud-Speicher teilen. Versieh ein vertrauliches Dokument vorher mit „PDF schützen“ mit einem Passwort und sende das Passwort getrennt.",
        ],
      },
    ],
    faq: [
      {
        question: "Lässt sich das PDF noch gut drucken?",
        answer:
          "„Empfohlen“ behält Bilder mit bis zu 1.600 Pixeln auf der längsten Seite. Das reicht für den Bürodruck. Bei einer Broschüre oder großen Fotos sende das Original lieber per Link.",
      },
      {
        question: "Kann ich das PDF stattdessen zippen?",
        answer:
          "Das hilft selten. Der Inhalt eines PDFs ist normalerweise schon komprimiert, deshalb wird die ZIP-Datei etwa gleich groß.",
      },
      {
        question: "Geht das auch auf dem Handy?",
        answer:
          "Ja. Öffne diese Seite im Browser deines Handys, wähle das PDF aus deinen Dateien, komprimiere es und hänge die heruntergeladene Kopie an.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Viele Online-Tools zum Zusammenfügen kopieren deine Dateien zuerst auf einen Server. Dieses läuft in deinem Browser, deine Dokumente bleiben also, wo sie sind.",
    steps: {
      title: "So fügst du PDFs auf deinem eigenen Gerät zusammen",
      items: [
        "Wähle zwei oder mehr PDFs aus oder ziehe sie auf die Seite.",
        "Ziehe die Dateien in die gewünschte Reihenfolge.",
        "Wenn du nur einen Teil einer Datei brauchst, gib die Seiten ein, zum Beispiel 1-3, 5.",
        "Wähle „PDFs zusammenfügen“. Die fertige Datei wird sofort heruntergeladen.",
      ],
    },
    sections: [
      {
        title: "Wie kann eine Website Dateien ohne Upload zusammenfügen?",
        paragraphs: [
          "Wenn du diese Seite öffnest, lädt dein Browser den Code herunter, der PDFs zusammenfügt. Wenn du Dateien auswählst, liest dieser Code sie von deiner Festplatte in den Speicher des Browsers, erstellt dort das neue PDF und speichert es wieder auf deinem Gerät.",
          "Die Sicherheitsrichtlinie von Paperwork legt außerdem fest, mit welchen Adressen sich der Code der Seite verbinden darf: mit Paperwork selbst und mit dem Seitenzähler von Cloudflare, der ohne Cookies auskommt. Deine Dokumente werden an keine der beiden gesendet.",
        ],
      },
      {
        title: "Prüfe es selbst",
        steps: [
          "Öffne diese Seite und warte, bis sie fertig geladen ist.",
          "Schalte das WLAN aus oder aktiviere den Flugmodus.",
          "Füge zwei PDFs zusammen. Es funktioniert, weil kein Server beteiligt ist.",
        ],
      },
      {
        title: "Wann das wichtig ist",
        paragraphs: [
          "Verträge, Gehaltsabrechnungen, Krankenakten, Kontoauszüge und Kundendateien können Vertraulichkeitsregeln unterliegen, nach denen sie nicht an einen externen Dienst gesendet werden dürfen. Wenn du auf deinem Gerät arbeitest, stellt sich diese Frage nicht. Gibt es bei deiner Arbeit eine Richtlinie dazu, lies sie vorher.",
        ],
      },
    ],
    faq: [
      {
        question: "Gibt es eine Grenze, wie viele PDFs ich zusammenfügen kann?",
        answer:
          "Paperwork gibt keine vor. Die praktische Grenze ist der Arbeitsspeicher deines Geräts. Bei sehr großen Dateien stößt ein Handy also früher an seine Grenzen als ein Computer.",
      },
      {
        question: "Sieht Paperwork meine Dateinamen?",
        answer:
          "Nein. Paperwork zählt, dass etwas zusammengefügt wurde, mit Sprache und Land, aber nie Dateinamen oder Inhalte. Auf der Seite „Datenschutz“ steht alles, was gezählt wird.",
      },
      {
        question: "Kann ich den Quellcode sehen?",
        answer:
          "Ja. Der Code von Paperwork ist öffentlich auf GitHub und unten auf jeder Seite verlinkt.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "Du hast ein Formular bekommen, das du unterschreiben und zurückschicken sollst. Dafür solltest du weder ein Konto noch eine Testphase noch einen Drucker brauchen.",
    steps: {
      title: "So unterschreibst du ein PDF ohne Konto",
      items: [
        "Wähle das PDF aus, das du unterschreiben musst.",
        "Zeichne deine Unterschrift, tippe deinen Namen oder lade ein Bild deiner Unterschrift hoch.",
        "Wähle „Auf Seite platzieren“, ziehe die Unterschrift an die richtige Stelle und passe die Größe an.",
        "Gehe zu jeder weiteren Seite, die eine Unterschrift oder ein Kürzel braucht, und platziere sie erneut.",
        "Wähle „Speichern“, um das unterschriebene PDF herunterzuladen, und schicke es zurück.",
      ],
    },
    sections: [
      {
        title: "Was „kostenlos“ hier bedeutet",
        paragraphs: [
          "Es gibt kein Limit für Unterschriften, kein Wasserzeichen und keinen letzten Schritt, der nach E-Mail-Adresse oder Karte fragt. Paperwork hat keine Konten und keinen Bezahltarif.",
          "Dein Dokument und deine Unterschrift bleiben auf deinem Gerät. Unterschriften, die du für das nächste Mal speicherst, liegen in deinem Browser. Du kannst sie auf der Seite „Datenschutz“ löschen.",
        ],
      },
      {
        title: "Wann du etwas anderes brauchst",
        paragraphs: [
          "Paperwork platziert eine sichtbare Unterschrift auf der Seite. Es prüft nicht, wer unterschrieben hat, führt kein Prüfprotokoll und sammelt keine Unterschriften von anderen ein.",
          "Für viele alltägliche Formulare reicht das, aber die Regeln unterscheiden sich je nach Land und Dokument. Verlangt die andere Seite eine digitale, qualifizierte oder zertifikatsbasierte Signatur, nutze einen Signaturdienst, der sie anbietet.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich auch das Datum und meinen Namen eintragen?",
        answer:
          "Ja. Wähle nach dem Unterschreiben „Weiter in…“ und dann „Kommentieren“, um überall auf der Seite Text einzugeben. Umgekehrt geht es auch.",
      },
      {
        question: "Wie sieht eine gezeichnete Unterschrift besser aus?",
        answer:
          "Zeichne auf einem Handy oder Tablet mit dem Finger oder einem Stift statt mit der Maus. Oder unterschreibe auf weißem Papier, mach ein Foto, entferne den Hintergrund und lade es als PNG hoch.",
      },
      {
        question:
          "Kann jemand meine Unterschrift nach dem Speichern verschieben?",
        answer:
          "Die Unterschrift wird Teil der Seite und ist keine lose Anmerkung. Wie bei jeder sichtbaren Unterschrift könnte aber jemand mit einem PDF-Bearbeitungsprogramm die Datei trotzdem verändern.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Mach aus Belegen, Hausaufgaben, Ausweisfotos oder einem Stapel Scans ein einziges, ordentliches PDF, das alle öffnen und drucken können.",
    steps: {
      title: "So wandelst du JPG in PDF um",
      items: [
        "Wähle ein oder mehrere JPG-Bilder aus oder ziehe sie auf die Seite.",
        "Ziehe sie in die richtige Reihenfolge. Jedes Bild wird eine Seite.",
        "Wähle eine Seitengröße: A4, Letter oder die Größe des jeweiligen Bildes.",
        "Stelle den Rand ein und wähle „PDF erstellen“, um es herunterzuladen.",
      ],
    },
    sections: [
      {
        title: "Welche Seitengröße du wählen solltest",
        paragraphs: [
          "Nimm A4 oder Letter für alles, was gedruckt oder mit anderen Dokumenten abgelegt wird. Fotos im Querformat bekommen eine Seite im Querformat, es wird also nichts abgeschnitten.",
          "Nimm „Wie das Bild“ für Screenshots, Grafiken oder Fotos, die nur am Bildschirm angesehen werden. Ohne Rand füllt das Bild die ganze Seite.",
        ],
      },
      {
        title: "Bessere Ergebnisse mit Handyfotos",
        paragraphs: [
          "Fotografiere Dokumente direkt von oben, bei gleichmäßigem Licht und so, dass das Papier das Bild ausfüllt. Schneide jedes Foto vor dem Umwandeln in deiner Galerie-App zu.",
          "Fotos von modernen Handys ergeben große PDFs. Wenn das PDF fertig ist, wähle „Weiter in…“ und dann „PDF komprimieren“, um es zu verkleinern.",
        ],
      },
    ],
    faq: [
      {
        question: "Funktioniert es mit PNG, WebP oder HEIC?",
        answer:
          "PNG und WebP funktionieren in jedem modernen Browser, und du kannst sie mit JPGs mischen. HEIC-Fotos vom iPhone lassen sich in Safari öffnen. In anderen Browsern wandle sie zuerst in JPG um.",
      },
      {
        question: "Wie viele Bilder kann ich zusammenfassen?",
        answer:
          "Paperwork gibt keine Grenze vor. Wenn dein Gerät bei vielen großen Fotos langsam wird, erstelle zwei PDFs und verbinde sie mit „PDFs zusammenfügen“.",
      },
      {
        question: "Kann ich Bilder zu einem vorhandenen PDF hinzufügen?",
        answer:
          "Ja. Wandle die Bilder hier um und füge sie dann mit „PDFs zusammenfügen“ vor oder nach deinem Dokument ein, oder mit „Seiten ordnen“ mittendrin.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "PNG hält Text, Diagramme und Strichzeichnungen gestochen scharf. Damit ist es die richtige Wahl für Präsentationen, Websites und Dokumentationen.",
    steps: {
      title: "So wandelst du PDF in PNG um",
      items: [
        "Wähle das PDF aus, das du umwandeln möchtest.",
        "Lass PNG ausgewählt und wähle eine Auflösung: 72, 150 oder 300 dpi.",
        "Gib die Seiten ein, die du brauchst, zum Beispiel 1-3, 5, oder lass das Feld für alle Seiten leer.",
        "Wähle „In Bilder umwandeln“. Eine einzelne Seite wird als PNG heruntergeladen, mehrere als ZIP-Datei.",
      ],
    },
    sections: [
      {
        title: "Auflösung wählen",
        paragraphs: [
          "Eine A4-Seite hat bei 72 dpi etwa 595 × 842 Pixel, bei 150 dpi 1.240 × 1.754 und bei 300 dpi 2.480 × 3.508. Paperwork zeigt dir die Größe für dein Dokument vor dem Umwandeln.",
          "Nimm 150 dpi für Präsentationen und Dokumente und 300 dpi für den Druck oder um ein Detail auszuschneiden. Für kleine Vorschaubilder reichen 72 dpi.",
        ],
      },
      {
        title: "PNG oder JPG?",
        paragraphs: [
          "PNG ist verlustfrei, Kanten und kleiner Text bleiben also sauber, aber eine Seite voller Fotos ergibt eine große Datei. JPG ist bei Fotos viel kleiner und zeichnet scharfe Kanten etwas weicher. Du kannst oben zu JPG wechseln und die Qualität einstellen.",
        ],
      },
    ],
    faq: [
      {
        question: "Hat das PNG einen transparenten Hintergrund?",
        answer:
          "Nein. Die Seiten werden auf Weiß gezeichnet, so wie sie in einem PDF-Reader aussehen.",
      },
      {
        question: "Kann ich nur ein einzelnes Bild aus dem PDF holen?",
        answer:
          "Dieses Tool wandelt ganze Seiten um. Exportiere die Seite mit 300 dpi und schneide das Bild dann in einem beliebigen Bildbearbeitungsprogramm aus.",
      },
      {
        question: "Wird mein PDF zum Umwandeln hochgeladen?",
        answer:
          "Nein. Dein Browser zeichnet die Seiten und speichert die Bilder auf deinem Gerät.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Bearbeite ein PDF, ohne jemandem eine Kopie zu geben. Füge oben Text, Markierungen, Bilder, Formen und Kommentare hinzu und speichere das Ergebnis auf deinem Gerät.",
    steps: {
      title: "So bearbeitest du ein PDF privat",
      items: [
        "Wähle ein PDF aus. Es öffnet sich in deinem Browser und wird nicht hochgeladen.",
        "Wähle ein Werkzeug wie „Text“, „Markieren“, „Bild“ oder „Notiz“ und füge es auf der Seite ein.",
        "Wähle etwas Hinzugefügtes aus, um es zu verschieben, zu skalieren oder anders zu gestalten.",
        "Wähle „Speichern“, um das bearbeitete PDF herunterzuladen. Dein Original bleibt unverändert.",
      ],
    },
    sections: [
      {
        title: "Was du bearbeiten kannst und was nicht",
        paragraphs: [
          "Du kannst einer Seite etwas hinzufügen: Text in vielen Schriftsystemen, Markierungen, Zeichnungen, Formen, Bilder, Unterschriften und Kommentare. Mit den anderen Tools kannst du Seiten umsortieren oder löschen, Seitenzahlen einfügen und Text dauerhaft schwärzen.",
          "Sätze, die schon im PDF stehen, kannst du nicht umschreiben. Um einen Tippfehler im Originaltext zu korrigieren, ändere das Ausgangsdokument und exportiere es neu, oder nutze einen vollwertigen PDF-Editor auf deinem Computer.",
        ],
      },
      {
        title: "Was „privat“ hier bedeutet",
        paragraphs: [
          "Dein PDF wird von Code geöffnet, bearbeitet und gespeichert, der in deinem Browser läuft. Es gibt kein Konto und keinen Cloud-Speicher. Paperwork zählt die grundlegende Nutzung, etwa dass ein Tool geöffnet wurde, ohne Cookies, Dateinamen oder Dateiinhalte.",
          "Damit keine Arbeit verloren geht, bleiben nicht gespeicherte Anmerkungen 7 Tage in deinem Browser. Nutze auf einem gemeinsam verwendeten Computer ein privates Fenster oder lösche sie auf der Seite „Datenschutz“, wenn du fertig bist.",
        ],
      },
      {
        title: "Teste es ohne Internet",
        paragraphs: [
          "Lade diese Seite, trenne die Verbindung und öffne und bearbeite dann ein PDF. Ein Editor, der auf einen Server angewiesen ist, würde nicht mehr funktionieren. Dieser schon.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich Text mit einem schwarzen Kasten verdecken?",
        answer:
          "Nein. Der Kasten verdeckt den Text nur, darunter lässt er sich weiterhin kopieren. Nutze „PDF schwärzen“, das den Text aus der Datei entfernt.",
      },
      {
        question:
          "Enthält das bearbeitete PDF versteckte Informationen über mich?",
        answer:
          "PDFs können Eigenschaften wie den Namen des Autors enthalten. Wenn du eine saubere Kopie teilen möchtest, nutze „Versteckte Infos entfernen“.",
      },
      {
        question: "Muss ich etwas installieren?",
        answer:
          "Nein. Es läuft in einem modernen Browser auf Computer, Tablet oder Handy. Du kannst es als App installieren, wenn du es in einem eigenen Fenster möchtest.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Im Flugzeug, im Zug, im Hotel-WLAN oder im Büro mit gesperrtem Netz: Paperwork funktioniert auch ohne Verbindung, weil dein Gerät die Arbeit macht.",
    steps: {
      title: "So richtest du Paperwork für die Offline-Nutzung ein",
      items: [
        "Öffne paperwork.tools in deinem Browser, solange du online bist.",
        "Lass die Seite eine Minute offen, damit Tools und Schriften fertig heruntergeladen werden.",
        "Installiere es, wenn du ein App-Symbol möchtest. Dieser Schritt ist optional.",
        "Aktiviere den Flugmodus und probiere ein Tool aus, damit du vor der Reise weißt, dass alles bereit ist.",
      ],
    },
    sections: [
      {
        title: "Als App installieren",
        paragraphs: [
          "Windows, Linux und ChromeOS: Nutze in Chrome oder Edge das Installationssymbol in der Adressleiste oder die Installationsoption im Browsermenü.",
          "Mac: Wähle in Safari Ablage > Zum Dock hinzufügen. Chrome und Edge bieten die Installation ebenfalls an.",
          "iPhone und iPad: Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“.",
          "Android: Öffne in Chrome das Menü und wähle die Option zum Installieren oder zum Hinzufügen zum Startbildschirm.",
        ],
      },
      {
        title: "Was offline funktioniert",
        paragraphs: [
          "Alle PDF-Tools: zusammenfügen, teilen, komprimieren, unterschreiben, kommentieren, ordnen, drehen, schützen, entsperren, schwärzen, Wasserzeichen und Seitenzahlen einfügen sowie in Bilder und aus Bildern umwandeln.",
          "Eine Ausnahme solltest du einplanen. Schriften für chinesischen, japanischen und koreanischen Text sind groß und werden deshalb erst bei der ersten Verwendung heruntergeladen. Verwende jede davon einmal, solange du online bist. Auch das Feedback-Formular braucht eine Verbindung.",
        ],
      },
      {
        title: "Warum es kein großer Download ist",
        paragraphs: [
          "Paperwork ist eine Web-App, die dein Browser auf deinem Gerät speichert. Du musst kein Installationsprogramm ausführen und brauchst meist keine Administratorrechte. Es aktualisiert sich selbst, wenn du das nächste Mal online bist.",
        ],
      },
    ],
    faq: [
      {
        question: "Bleibt es offline verfügbar?",
        answer:
          "Ja, bis du die Browserdaten der Website löschst. Browser können auch Daten von Websites entfernen, die du lange nicht genutzt hast. Öffne es also vor einer Reise einmal.",
      },
      {
        question: "Funktioniert es offline in einem privaten Fenster?",
        answer:
          "Nur solange dieses Fenster offen bleibt. Private Fenster löschen gespeicherte Daten beim Schließen. Nutze also ein normales Fenster oder installiere die App.",
      },
      {
        question: "Ist die Offline-Version eingeschränkt?",
        answer:
          "Nein. Es ist dieselbe App mit denselben Tools, und sie ist kostenlos.",
      },
    ],
  },
}
