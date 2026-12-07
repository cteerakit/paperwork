import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Manche Geräte können PDFs von sich aus verbinden, andere brauchen ein Tool. Hier ist der schnellste Weg für jedes Gerät, angefangen mit einem, der überall funktioniert.",
    steps: {
      title: "PDFs in jedem Browser zusammenfügen",
      items: [
        "Öffne „PDFs zusammenfügen“ und wähle alle Dateien aus, die du verbinden möchtest.",
        "Ziehe die Dateien in die gewünschte Reihenfolge.",
        "Wenn du Seiten weglassen möchtest, gib neben der Datei die gewünschten Seiten ein, zum Beispiel 1-3, 5.",
        "Wähle „PDFs zusammenfügen“, öffne dann den Download und prüfe die Reihenfolge.",
      ],
    },
    sections: [
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Halte im Datei-Explorer Strg gedrückt, um mehrere PDFs auszuwählen, und ziehe sie dann alle zusammen auf die Seite.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Die App „Vorschau“ kann einfache PDFs verbinden. Öffne das erste PDF, wähle „Darstellung“ > „Miniaturen“ und füge dann über „Bearbeiten“ > „Einfügen“ > „Seite(n) aus Datei“ ein weiteres hinzu. Ziehe die Miniaturen, um Seiten umzusortieren. Arbeite mit einer Kopie, damit dein Original unverändert bleibt.",
          "Die Schritte im Browser sind einfacher, wenn du viele Dateien hast oder von jeder nur einige Seiten brauchst.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Öffne „PDFs zusammenfügen“ in Safari und tippe, um Dateien auszuwählen. Tippe in der Dateiauswahl auf jedes gewünschte PDF und dann auf „Öffnen“. Das fertige PDF findest du in der App „Dateien“ im Ordner „Downloads“.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Öffne „PDFs zusammenfügen“ in Chrome. Halte in der Dateiauswahl das erste PDF gedrückt und tippe dann auf die anderen, um sie zusammen auszuwählen. Das Ergebnis wird in deinem Download-Ordner gespeichert.",
        ],
      },
      {
        title: "Häufige Probleme",
        paragraphs: [
          "Eine Datei lässt sich nicht öffnen: Vielleicht hat sie ein Passwort. Entsperre sie zuerst und füge dann die entsperrte Kopie hinzu.",
          "Die Seiten sind unterschiedlich groß: Das ist normal. Beim Zusammenfügen bleibt jede Seite, wie sie war, also können Seiten in A4 und Letter nebeneinanderstehen.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich ein Word-Dokument mit einem PDF zusammenfügen?",
        answer:
          "Speichere das Word-Dokument zuerst in Word oder einem anderen Editor als PDF und füge dann die beiden PDFs zusammen.",
      },
      {
        question: "Wird die fertige Datei sehr groß?",
        answer:
          "Sie ist ungefähr so groß wie alle Originale zusammen. Wenn das zu viel ist, verkleinere sie danach mit „PDF komprimieren“.",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Teile ein langes PDF in Kapitel, gleich große Teile oder einzelne Seiten. Das geht auf jedem Gerät gleich, und dein Original bleibt ganz.",
    steps: {
      title: "PDF in jedem Browser teilen",
      items: [
        "Öffne „PDF teilen“ und wähle deine Datei aus.",
        "Wähle „Nach Seitenbereichen“, um Seiten anzugeben, „Alle paar Seiten“ für gleich große Teile oder „Jede Seite“ für einzelne Seiten.",
        "Gib bei Bereichen die gewünschten Seiten ein. Jedes Komma beginnt eine neue Datei.",
        "Prüfe die Liste der Dateien, die du bekommst, und erstelle sie dann.",
        "Öffne den Download. Mehrere Dateien kommen zusammen in einer ZIP-Datei.",
      ],
    },
    sections: [
      {
        title: "Seitenbereiche zum Kopieren",
        paragraphs: [
          "5 ergibt eine Datei, die nur Seite 5 enthält.",
          "1-3, 4-10 ergibt zwei Dateien: Seite 1 bis 3 und Seite 4 bis 10.",
          "8- ergibt eine Datei von Seite 8 bis zum Ende.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Um eine ZIP-Datei zu öffnen, klicke im Datei-Explorer mit der rechten Maustaste darauf und wähle „Alle extrahieren“. Für eine einzelne Gruppe von Seiten kannst du das PDF auch drucken, Microsoft Print to PDF als Drucker wählen und die Seiten angeben. Dabei gehen aber Links und Lesezeichen verloren.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Wähle in der App „Vorschau“ den Menüpunkt „Darstellung“ > „Miniaturen“ und ziehe die Miniatur einer Seite auf den Schreibtisch, um sie als eigenes PDF zu sichern. Bei vielen Seiten oder gleich großen Teilen sind die Schritte im Browser schneller. Eine ZIP-Datei öffnest du mit einem Doppelklick.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Tippe in der App „Dateien“ auf die geladene ZIP-Datei, um sie in einen Ordner zu entpacken.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Öffne dann die ZIP-Datei aus deinem Download-Ordner mit dem Dateimanager deines Handys, um die PDFs zu entpacken.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Welche Zahl gebe ich ein, wenn die gedruckten Seitenzahlen abweichen?",
        answer:
          "Gib die Position in der Datei ein, nicht die gedruckte Zahl. Wenn ein Bericht vor Seite 1 ein Deckblatt und ein Inhaltsverzeichnis hat, ist die gedruckte Seite 1 in der Datei Seite 3.",
      },
      {
        question: "Wie entferne ich Seiten, statt sie zu entnehmen?",
        answer:
          "Nutze „PDF-Seiten löschen“. Wähle die Seiten aus, die du nicht brauchst, und der Rest wird als ein PDF heruntergeladen.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Komprimieren heißt vor allem, die Bilder in einem PDF zu verkleinern. Wähle die sanfteste Stufe, mit der du unter dein Limit kommst.",
    steps: {
      title: "PDF in jedem Browser komprimieren",
      items: [
        "Öffne „PDF komprimieren“ und wähle deine Datei aus.",
        "Lass „Empfohlen“ ausgewählt und wähle „Komprimieren“.",
        "Vergleiche die Größe vorher und nachher.",
        "Wenn die Datei noch zu groß ist, probiere „Benutzerdefiniert“ mit einer kleineren Bildgröße und danach „Stark“.",
        "Lade das Ergebnis herunter und prüfe den kleinsten Text, bevor du es verschickst.",
      ],
    },
    sections: [
      {
        title: "Welche Stufe passt",
        paragraphs: [
          "„Leicht“ entfernt ungenutzte Daten und ändert nichts am Aussehen der Seiten. „Empfohlen“ verkleinert zusätzlich große Fotos. Mit „Benutzerdefiniert“ legst du Größe und Qualität der Bilder selbst fest. „Stark“ macht aus ganzen Seiten Bilder, sodass sich Text nicht mehr markieren lässt.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Wenn du das Word-Dokument noch hast, kannst du es auch erneut als PDF speichern und die Option „Minimale Größe“ wählen.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Die App „Vorschau“ hat eine eigene Option: Wähle „Ablage“ > „Exportieren“, öffne das Menü „Quartz-Filter“ und wähle „Dateigröße reduzieren“. Prüfe danach, wie die Bilder aussehen. Wenn du Größe und Qualität der Bilder selbst festlegen möchtest, nutze „Benutzerdefiniert“ in den Schritten oben.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Wenn das PDF in einer E-Mail steckt, sichere es zuerst in der App „Dateien“. Sehr große Scans brauchen viel Arbeitsspeicher. Wechsle an einen Computer, falls die Seite neu lädt.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome und teile die kleinere Datei aus deinem Download-Ordner. Bei neuen Scans kannst du die Qualität in deiner Scan-App senken und musst dann vielleicht gar nicht komprimieren.",
        ],
      },
    ],
    faq: [
      {
        question: "Warum bleibt mein PDF gleich groß?",
        answer:
          "Wahrscheinlich enthält es nur Text oder ist schon komprimiert. Paperwork sagt dir, wenn nichts zu holen ist. „Stark“ kann trotzdem helfen, wenn du den Text nicht markieren musst.",
      },
      {
        question: "Kann ich dasselbe PDF zweimal komprimieren?",
        answer:
          "Ja, aber jeder Durchgang senkt die Bildqualität und spart weniger. Nimm lieber wieder das Original und wähle eine stärkere Stufe.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Du kannst ein Formular in wenigen Minuten unterschreiben und zurückschicken, ganz ohne Drucker. Diese Anleitung behandelt sichtbare Unterschriften, wie du sie mit einem Stift schreiben würdest.",
    steps: {
      title: "PDF in jedem Browser unterschreiben",
      items: [
        "Öffne „Unterschreiben“ und wähle das PDF aus.",
        "Zeichne deine Unterschrift, tippe deinen Namen oder lade ein Bild deiner Unterschrift hoch.",
        "Wähle „Auf Seite platzieren“, ziehe sie dann an die richtige Stelle und passe die Größe an die Linie an.",
        "Platziere sie erneut, wo du noch unterschreiben musst.",
        "Wähle „Speichern“, öffne dann den Download und prüfe jede Unterschrift.",
      ],
    },
    sections: [
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Mit der Maus werden Unterschriften schnell zittrig. Tippe an einem Computer ohne Touchscreen lieber deinen Namen oder lade ein Bild hoch. Du kannst auch mit dem Zeichenstift im PDF-Reader von Microsoft Edge unterschreiben.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Auch mit der App „Vorschau“ kannst du unterschreiben. Klicke auf die Taste, die die Werkzeugleiste für Markierungen einblendet, dann auf die Taste zum Unterschreiben, und erstelle eine Unterschrift mit Trackpad, Kamera oder einem iPhone oder iPad. Ziehe sie an die richtige Stelle. Nimm einfach das Programm, in dem deine Unterschrift schon gesichert ist.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Öffne „Unterschreiben“ in Safari und zeichne mit dem Finger oder Apple Pencil. Im Querformat hast du mehr Platz. Du kannst auch Apples Funktion „Markieren“ für ein PDF nutzen: Tippe auf die Taste zum Markieren, dann auf die Taste zum Hinzufügen und auf „Unterschrift hinzufügen“.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Öffne „Unterschreiben“ in Chrome und zeichne mit dem Finger oder einem Eingabestift. Das unterschriebene PDF wird in deinem Download-Ordner gespeichert und kann direkt an eine E-Mail angehängt werden.",
        ],
      },
      {
        title: "Wird die Unterschrift akzeptiert?",
        paragraphs: [
          "Viele alltägliche Formulare akzeptieren eine sichtbare Unterschrift. Manche Verträge und Behördendokumente verlangen eine digitale Signatur mit Zertifikat, die Paperwork nicht erstellt. Frag im Zweifel die Person, die dir das Formular geschickt hat.",
        ],
      },
    ],
    faq: [
      {
        question: "Wie unterschreibe ich mit einem Foto meiner Unterschrift?",
        answer:
          "Unterschreibe mit einem dunklen Stift auf weißem Papier ohne Linien, fotografiere sie bei gutem Licht und schneide das Bild eng zu. Am besten sieht ein PNG ohne Hintergrund aus, denn ein weißes Feld kann die Unterschriftslinie verdecken.",
      },
      {
        question: "Können zwei Personen dasselbe PDF unterschreiben?",
        answer:
          "Ja, nacheinander. Unterschreibe und speichere es und schicke die gespeicherte Datei an die nächste Person, damit sie ebenfalls unterschreibt.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Prüfe einen Entwurf, ergänze ein Skript oder schreibe in ein Formular ohne Eingabefelder. Wichtig ist vor allem, eine Art von Notiz zu wählen, die andere auch wirklich sehen.",
    steps: {
      title: "PDF in jedem Browser kommentieren",
      items: [
        "Öffne „Kommentieren“ und wähle dein PDF aus.",
        "Wähle ein Werkzeug, zum Beispiel „Text“, „Markieren“, „Stift“, „Pfeil“, „Bild“ oder „Notiz“.",
        "Klicke oder ziehe auf der Seite, um es einzufügen.",
        "Wähle das Element aus, um Stil, Größe oder Position zu ändern.",
        "Wähle „Speichern“, um eine Kopie mit deinen Anmerkungen herunterzuladen.",
      ],
    },
    sections: [
      {
        title: "Text auf der Seite oder Kommentar?",
        paragraphs: [
          "Nutze „Text“ für alles, was gesehen oder gedruckt werden muss, denn er wird Teil der Seite. Nutze „Notiz“ für Hinweise an andere, die das Dokument prüfen. Notizen werden als PDF-Kommentare gespeichert, die in einer Kommentarleiste erscheinen und eventuell nicht mitgedruckt werden.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Microsoft Edge kann in PDFs markieren, kommentieren und zeichnen. Das ist praktisch für schnelle Notizen beim Lesen. Für Formen, Bilder oder Text an beliebiger Stelle folgst du den Schritten oben.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Klicke in der App „Vorschau“ auf die Taste, die die Werkzeugleiste für Markierungen einblendet, um Hervorhebungen, Formen und Textfelder hinzuzufügen. Die Schritte im Browser speichern immer eine neue Datei, dein Original bleibt also sauber.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari, mit dem Finger oder Apple Pencil. Für eine schnelle Skizze kannst du auch Apples Funktion „Markieren“ für das PDF nutzen.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Vergrößere die Ansicht, bevor du zeichnest oder kleinen Text platzierst, und verkleinere sie danach, um die ganze Seite zu prüfen.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich später weitermachen?",
        answer:
          "Ja. Paperwork behält nicht gespeicherte Anmerkungen 7 Tage lang in deinem Browser. Öffne dasselbe PDF im selben Browser, und sie sind wieder da.",
      },
      {
        question: "Kann ich eine Anmerkung nach dem Speichern ändern?",
        answer:
          "Text, Formen und Zeichnungen werden Teil der Seite und lassen sich in der gespeicherten Kopie nicht mehr verschieben. Behalte dein Original, falls du neu anfangen musst.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "Ein Scan ist verkehrt herum sortiert oder eine Seite im falschen Kapitel gelandet? Ziehe die Seiten an ihren Platz und speichere eine neue Kopie.",
    steps: {
      title: "Seiten in jedem Browser neu anordnen",
      items: [
        "Öffne „Seiten ordnen“ und wähle dein PDF aus. Jede Seite erscheint als Miniaturansicht.",
        "Ziehe die Seiten in die richtige Reihenfolge.",
        "Drehe oder lösche bei der Gelegenheit Seiten, bei denen es nötig ist.",
        "Wähle „Speichern“, um das neue PDF herunterzuladen.",
      ],
    },
    sections: [
      {
        title: "Seiten hinzufügen statt nur verschieben",
        paragraphs: [
          "Füge eine leere Seite ein, zum Beispiel damit ein Kapitel beim Drucken auf der rechten Seite beginnt. Du kannst auch die Seiten eines anderen PDFs einfügen oder eine vorhandene Seite duplizieren. „Zurücksetzen“ bringt dich zum Original zurück.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Mach das Fenster so breit wie möglich. Dann passen mehr Miniaturansichten in eine Reihe und die Wege beim Ziehen sind kürzer.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Das geht auch mit der App „Vorschau“. Wähle „Darstellung“ > „Miniaturen“ und ziehe die Seiten an ihren Platz. Zum Hinzufügen von Seiten wähle „Bearbeiten“ > „Einfügen“. Dupliziere die Datei vorher, damit du zurückkannst.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Im Querformat siehst du mehr Seiten pro Reihe.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Bei langen Dokumenten zeigt ein Tablet oder Computer mehr Seiten auf einmal, und das Ziehen fällt leichter.",
        ],
      },
    ],
    faq: [
      {
        question: "Ändern sich die gedruckten Seitenzahlen?",
        answer:
          "Nein. Auf die Seiten gedruckte Zahlen gehören zum Inhalt und wandern mit. Ordne zuerst die Seiten und füge danach bei Bedarf mit „Seitenzahlen“ neue Zahlen hinzu.",
      },
      {
        question: "Wird meine Originaldatei verändert?",
        answer:
          "Nein. Du bekommst ein neues PDF, und dein Original bleibt, wie es war. Achte darauf, das neue zu verschicken.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Wenn du eine Seite im PDF-Reader drehst, ändert sich oft nur deine eigene Ansicht. Damit es für alle stimmt, muss die Drehung in der Datei gespeichert werden.",
    steps: {
      title: "PDF in jedem Browser drehen",
      items: [
        "Öffne „PDF drehen“ und wähle deine Datei aus.",
        "Um alle Seiten zu drehen, wähle „Nach links drehen“ oder „Nach rechts drehen“.",
        "Um nur einige zu drehen, klicke zuerst auf diese Seiten oder nutze die Pfeile an der einzelnen Seite.",
        "Wähle „Speichern“ und öffne dann den Download, um ihn zu prüfen.",
      ],
    },
    sections: [
      {
        title: "Liegend oder kopfüber?",
        paragraphs: [
          "Jeder Klick dreht eine Seite um eine Vierteldrehung. Wenn die Oberkante des Textes links ist, drehe einmal nach rechts. Ist sie rechts, drehe einmal nach links. Eine kopfstehende Seite drehst du zweimal in eine beliebige Richtung.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Wenn ein PDF auf deinem Bildschirm richtig aussieht, die andere Person es aber liegend sieht, hast du vermutlich nur die Ansicht gedreht und nicht die Datei.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Die App „Vorschau“ kann Seiten drehen: Wähle „Darstellung“ > „Miniaturen“, wähle die Seiten aus, nutze die Taste zum Drehen in der Symbolleiste und sichere die Datei. Nimm die Schritte im Browser, wenn das Original unberührt bleiben soll.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Sperre vorher die Bildschirmausrichtung, damit sich die Seite beim Prüfen nicht mit dem Handy mitdreht.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Wenn die automatische Drehung an ist, schalte sie aus, während du die Ausrichtung der Seiten prüfst.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich einen leicht schiefen Scan gerade richten?",
        answer:
          "Nein. Seiten drehen sich in Schritten von 90 Grad. Wenn eine Seite nur um wenige Grad schief ist, scanne sie neu oder nutze eine Scan-App, die Seiten gerade richtet.",
      },
      {
        question: "Warum werden nur manche Seiten quer gedruckt?",
        answer:
          "Das Dokument enthält wahrscheinlich Seiten im Hoch- und im Querformat. Drucker kommen damit meist allein zurecht. Prüfe also die Ausrichtung im Druckfenster, bevor du etwas drehst.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Leere Scans, Deckblätter, Seiten für jemand anderen: Nimm sie heraus, bevor du die Datei verschickst.",
    steps: {
      title: "Seiten in jedem Browser löschen",
      items: [
        "Öffne „PDF-Seiten löschen“ und wähle deine Datei aus.",
        "Klicke auf die Seiten, die du entfernen möchtest, oder gib ihre Zahlen ein, zum Beispiel 2, 5-8.",
        "Prüfe die markierten Seiten und wähle dann die Schaltfläche zum Löschen.",
        "Öffne den Download und sieh ihn einmal durch, bevor du ihn teilst.",
      ],
    },
    sections: [
      {
        title: "Private Seiten entfernen",
        paragraphs: [
          "Gelöscht werden immer ganze Seiten. Wenn eine Seite sowohl Dinge zum Teilen als auch zum Verbergen enthält, entferne mit „PDF schwärzen“ nur den vertraulichen Text.",
          "Prüfe auch den Rest des Dokuments. Ein Inhaltsverzeichnis, eine Zusammenfassung oder ein Lesezeichen kann noch erwähnen, was auf den entfernten Seiten stand.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Du könntest auch nur die gewünschten Seiten mit Microsoft Print to PDF drucken, dabei gehen aber Links und Lesezeichen verloren.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Wähle in der App „Vorschau“ den Menüpunkt „Darstellung“ > „Miniaturen“, wähle eine Seite aus und drücke die Rückschritttaste. Arbeite mit einer Kopie der Datei, damit du die Seite zurückholen kannst.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Bei einem langen Dokument geht es schneller, die Seitenzahlen einzugeben, als zu jeder Seite zu scrollen.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Die neue Datei hat „pages-deleted“ im Namen, sodass du sie beim Anhängen vom Original unterscheiden kannst.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich eine gelöschte Seite zurückholen?",
        answer:
          "Nicht aus der neuen Datei. Dein Original wird nicht verändert. Behalte es also, bis du sicher bist, dass du es nicht mehr brauchst.",
      },
      {
        question: "Löschen oder extrahieren?",
        answer:
          "Lösche, wenn du den größten Teil des Dokuments behalten möchtest. Wenn du nur wenige Seiten aus einem langen Dokument brauchst, geht es mit „PDF-Seiten extrahieren“ schneller.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Wenn jemand zwei Seiten aus einem 80-seitigen Bericht braucht, schicke nur diese zwei Seiten. Der Rest des Dokuments bleibt bei dir.",
    steps: {
      title: "Seiten in jedem Browser extrahieren",
      items: [
        "Öffne „PDF-Seiten extrahieren“ und wähle deine Datei aus.",
        "Klicke auf die gewünschten Seiten oder gib ihre Zahlen ein, zum Beispiel 1-3, 5.",
        "Wähle die Schaltfläche zum Extrahieren. Die Seiten werden zusammen als ein PDF heruntergeladen.",
        "Öffne die neue Datei und prüfe, ob nichts fehlt.",
      ],
    },
    sections: [
      {
        title: "Seitenbereiche zum Kopieren",
        paragraphs: [
          "4 nimmt nur Seite 4.",
          "1-3, 7 nimmt die Seiten 1, 2, 3 und 7.",
          "10- nimmt alles von Seite 10 bis zum Ende.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in Edge, Chrome oder Firefox. Der andere übliche Weg, ausgewählte Seiten mit Microsoft Print to PDF zu drucken, funktioniert auch, aber Links und Lesezeichen gehen verloren.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Wähle in der App „Vorschau“ den Menüpunkt „Darstellung“ > „Miniaturen“ und ziehe die Miniatur einer Seite auf den Schreibtisch, um sie als eigenes PDF zu sichern. Für Seiten aus verschiedenen Teilen eines langen Dokuments sind die Schritte im Browser einfacher.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari und teile das neue PDF aus der App „Dateien“.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Suche in deinem Download-Ordner nach der Datei mit „extracted“ im Namen.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich die Reihenfolge der extrahierten Seiten ändern?",
        answer:
          "Sie behalten die Reihenfolge des Originals. Zum Umsortieren wähle „Weiter in…“ und dann „Seiten ordnen“.",
      },
      {
        question: "Was ist der Unterschied zwischen Extrahieren und Teilen?",
        answer:
          "Beim Extrahieren bekommst du ein PDF mit den ausgewählten Seiten. Beim Teilen wird ein Dokument in mehrere Dateien aufgeteilt.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Kontoauszüge und Gehaltsabrechnungen kommen oft gesperrt an. Wenn du das Passwort kennst, kannst du eine Kopie speichern, die sich ohne öffnen lässt.",
    steps: {
      title: "Passwort in jedem Browser entfernen",
      items: [
        "Öffne „PDF entsperren“ und wähle die geschützte Datei aus.",
        "Gib das aktuelle Passwort ein.",
        "Wähle „PDF entsperren“.",
        "Lade die Kopie herunter und prüfe, ob sie sich ohne Passwort öffnet.",
      ],
    },
    sections: [
      {
        title: "Du brauchst das Passwort",
        paragraphs: [
          "Paperwork öffnet die Datei mit dem eingegebenen Passwort, genau wie ein PDF-Reader, und speichert dann eine ungeschützte Kopie. Passwörter werden weder erraten noch geknackt oder wiederhergestellt.",
          "Du hast es nicht? Sieh in der E-Mail oder dem Brief nach, mit dem die Datei kam. Banken und Arbeitgeber erklären oft, wie sich das Passwort zusammensetzt. Bitte sonst den Absender um eine neue Kopie. Entsperre nur Dokumente, bei denen du das darfst.",
        ],
      },
      {
        title: "Bevor du die entsperrte Kopie ablegst",
        paragraphs: [
          "Wer die neue Datei bekommt, kann sie öffnen. Bewahre sie an einem geschützten Ort auf, etwa auf einem verschlüsselten Laufwerk oder in einem Passwortmanager, der Dateien speichert, und behalte auch das Original.",
          "Du möchtest nur ein Passwort, das du dir besser merken kannst? Öffne die Datei in „PDF schützen“, gib das aktuelle Passwort ein und lege ein neues fest.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in deinem Browser. Die Kopie hat „unlocked“ im Namen und lässt sich so leicht vom Original unterscheiden.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Folge den Schritten oben in deinem Browser. Öffne die Kopie zur Kontrolle in der App „Vorschau“. Sie sollte nicht nach einem Passwort fragen.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Wenn das PDF in einer E-Mail steckt, sichere es zuerst in der App „Dateien“. Folge dann den Schritten oben in Safari.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Lade das PDF zuerst aus deiner E-Mail- oder Bank-App herunter. Folge dann den Schritten oben in Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Das PDF öffnet sich ohne Passwort, lässt sich aber nicht drucken oder kopieren. Hilft das hier?",
        answer:
          "Eine solche Datei hat Bearbeitungsbeschränkungen, die mit einem Eigentümerpasswort gesetzt wurden. Versuche es mit leerem Passwortfeld. Wenn das nicht klappt, brauchst du das Eigentümerpasswort.",
      },
      {
        question: "Ist es sicher, mein Passwort hier einzugeben?",
        answer:
          "Das Passwort wird in deinem Browser verwendet, um die Datei zu öffnen. Es wird weder an Paperwork gesendet noch gespeichert.",
      },
      {
        question: "Verändert das Entsperren das Dokument?",
        answer:
          "Die Seiten bleiben gleich. Wenn das Dokument eine digitale Signatur mit Zertifikat trägt, kann sie durch das Speichern einer neuen Kopie ungültig werden. Behalte also das Original.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Ein Passwort hält ein PDF für alle verschlossen, die es nicht kennen, selbst wenn die E-Mail bei der falschen Person landet. Wie gut das schützt, hängt vom gewählten Passwort ab.",
    steps: {
      title: "Passwort in jedem Browser hinzufügen",
      items: [
        "Öffne „PDF schützen“ und wähle deine Datei aus.",
        "Gib ein neues Passwort ein und wiederhole es zur Bestätigung.",
        "Wähle „PDF schützen“ und lade die geschützte Kopie herunter.",
        "Öffne die Kopie und prüfe, ob sie nach dem Passwort fragt.",
      ],
    },
    sections: [
      {
        title: "Passwort gut wählen und weitergeben",
        paragraphs: [
          "Nimm ein langes Passwort, zum Beispiel vier oder fünf Wörter ohne Zusammenhang. Vermeide Geburtstage, Telefonnummern und Ausweisnummern, denn sie sind leicht zu erraten.",
          "Schicke das Passwort auf einem anderen Weg als die Datei. Wenn du das PDF per E-Mail sendest, nenne das Passwort am Telefon oder in einer Chat-App. Speichere es in deinem Passwortmanager, denn Paperwork kann ein vergessenes Passwort nicht wiederherstellen.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Wenn du von einem Word-Dokument ausgehst, kann auch Word das PDF beim Speichern mit einem Passwort verschlüsseln. Die Einstellung findest du in den PDF-Optionen.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Wähle in der App „Vorschau“ den Menüpunkt „Ablage“ > „Exportieren“ und klicke auf „Zugriffsrechte“. Wähle „Passwort erforderlich zum Öffnen des Dokuments“, gib die Passwörter ein und klicke auf „Anwenden“ und „Sichern“. Für die Schritte im Browser brauchst du nur ein Passwort.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Speichere das Passwort in deinem Passwortmanager, bevor du die Seite verlässt.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Verschicke die Kopie mit „protected“ im Namen, nicht das Original.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann ich Drucken oder Kopieren verhindern?",
        answer:
          "Paperwork legt ein Passwort zum Öffnen der Datei fest. Einstellungen gegen Drucken oder Kopieren gibt es nicht. Manche PDF-Reader ignorieren solche Beschränkungen ohnehin.",
      },
      {
        question: "Wie ändere ich das Passwort später?",
        answer:
          "Öffne die geschützte Datei in „PDF schützen“, gib das aktuelle Passwort ein und lege ein neues fest. Für bereits verschickte Kopien gilt weiter das alte Passwort.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "Ein PDF kann mehr verraten, als auf den Seiten steht, zum Beispiel wer es wann und mit welcher App erstellt hat. Entferne das, bevor du eine Datei veröffentlichst oder an Unbekannte schickst.",
    steps: {
      title: "Metadaten in jedem Browser entfernen",
      items: [
        "Öffne „Versteckte Infos entfernen“ und wähle deine Datei aus.",
        "Wenn das PDF ein Passwort hat, gib es ein.",
        "Wähle „Versteckte Infos entfernen“.",
        "Lade die Kopie herunter und teile diese, nicht das Original.",
      ],
    },
    sections: [
      {
        title: "Was entfernt wird und was bleibt",
        paragraphs: [
          "Die Kopie enthält keine Dokumenteigenschaften, XMP-Metadaten, Lesezeichen, Tags, Skripte oder Anhänge mehr. Seiteninhalt, Links und Formularfelder bleiben.",
          "Auch alles, was auf einer Seite zu sehen ist, bleibt, einschließlich Namen in Kopf- und Fußzeilen. Text entfernst du mit „PDF schwärzen“. Prüfe auch den Dateinamen, denn er kann einen Namen oder ein Datum verraten.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben in deinem Browser. Öffne die Kopie zur Kontrolle in einem PDF-Reader, der Dokumenteigenschaften anzeigt, und suche nach einem Autor oder Titel.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Folge den Schritten oben in deinem Browser. Öffne die Kopie zur Kontrolle in der App „Vorschau“ und wähle „Werkzeuge“ > „Informationen einblenden“.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Teile die Kopie mit „cleaned“ im Namen.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Teile die Kopie mit „cleaned“ im Namen.",
        ],
      },
    ],
    faq: [
      {
        question: "Hat die Kopie noch ein Passwort?",
        answer:
          "Nein. Auch wenn das Original eines hatte, öffnet sich die Kopie ohne. Lege bei Bedarf in „PDF schützen“ ein neues fest.",
      },
      {
        question: "Warum das Original behalten?",
        answer:
          "Die Kopie verliert ihre Lesezeichen und ihre Tags, die Screenreadern helfen, dem Dokument zu folgen. Auch eine digitale Signatur mit Zertifikat kann ungültig werden.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Ein schwarzes Kästchen über dem Text verdeckt ihn oft nur. Die Wörter können noch in der Datei stehen, wo alle sie kopieren können. Richtiges Schwärzen entfernt sie.",
    steps: {
      title: "Text in jedem Browser schwärzen",
      items: [
        "Öffne „PDF schwärzen“ und wähle deine Datei aus.",
        "Ziehe über den Text, den du entfernen möchtest, und wähle „Markierten Text schwärzen“.",
        "Damit dir nichts entgeht, suche nach einem Namen oder einer Nummer oder nutze die Schnellsuche für E-Mail-Adressen, Telefonnummern und Kartennummern.",
        "Schalte „Versteckte Informationen entfernen“ ein, um auch Dokumenteigenschaften, Lesezeichen und Anhänge zu entfernen.",
        "Prüfe jede Seite und wähle dann „Geschwärztes PDF speichern“.",
      ],
    },
    sections: [
      {
        title: "Ergebnis vor dem Teilen prüfen",
        steps: [
          "Öffne die geschwärzte Datei, nicht das Original.",
          "Drücke Strg+F, auf dem Mac Befehl+F, und suche nach den entfernten Wörtern.",
          "Markiere den Text um einen schwarzen Balken, kopiere ihn und füge ihn in eine Notiz ein. Die entfernten Wörter dürfen nicht auftauchen.",
          "Suche nach denselben Angaben in Kopfzeilen, Fußzeilen, Bildern und im Dateinamen.",
        ],
      },
      {
        title: "Gescannte Seiten und Bilder",
        paragraphs: [
          "„PDF schwärzen“ funktioniert mit echtem Text, der sich markieren lässt. Wörter, die Teil eines Bildes sind, kann es nicht entfernen, etwa in einem Scan oder dem Foto eines Ausweises. Schwärze in solchen Fällen den Bereich in einer Bildbearbeitung, exportiere ein Bild ohne Ebenen und erstelle daraus ein neues PDF.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Verdecke Text nicht mit dem Stift oder Textmarker eines PDF-Readers. Beide zeichnen nur darüber, und die Wörter können darunter erhalten bleiben.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Folge den Schritten oben in Safari oder einem anderen Browser. Ein schwarzes Rechteck aus einem Formenwerkzeug ist nur eine Abdeckung. Verlass dich nicht darauf, um Text zu verbergen.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Verdecke Text nicht mit dem Stift der Funktion „Markieren“, auch wenn der Strich deckend aussieht. Auf einem kleinen Bildschirm ist Suchen einfacher, als Text von Hand zu markieren.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Mach die letzte Kontrolle bei rechtlichen oder medizinischen Dokumenten auf einem größeren Bildschirm, wo übersehene Stellen eher auffallen.",
        ],
      },
    ],
    faq: [
      {
        question: "Lässt sich eine Schwärzung rückgängig machen?",
        answer:
          "In der gespeicherten Datei nicht, denn der Text ist nicht mehr da. Bewahre dein Original sicher auf, falls du es noch brauchst.",
      },
      {
        question: "Verrät die Länge des schwarzen Balkens etwas?",
        answer:
          "Sie kann andeuten, wie lang ein Wort war. Wenn das wichtig ist, schwärze auch etwas vom umgebenden Text.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Ein Wasserzeichen zeigt, was man vor sich hat: einen Entwurf, eine vertrauliche Kopie oder deine Arbeit. Es sollte auffallen und trotzdem nicht beim Lesen stören.",
    steps: {
      title: "Wasserzeichen in jedem Browser einfügen",
      items: [
        "Öffne „Wasserzeichen“ und wähle dein PDF aus.",
        "Wähle „Text“ und gib den Wortlaut ein, oder wähle „Bild oder Logo“ und eine Datei.",
        "Wähle bei Text „Mittig“ für ein einzelnes Wasserzeichen oder „Wiederholen“, um die Seite zu füllen.",
        "Passe das Aussehen an und behalte dabei die Vorschau im Blick.",
        "Wähle die Seiten aus, die es bekommen sollen, und dann „Wasserzeichen hinzufügen“.",
      ],
    },
    sections: [
      {
        title: "Einstellungen, die lesbar bleiben",
        paragraphs: [
          "Halte die Deckkraft so niedrig, dass sich das Dokument durch das Wasserzeichen lesen lässt, und prüfe das auf der Seite mit dem meisten Text. Grau passt zu den meisten Dokumenten. Rot fällt bei ENTWURF oder UNGÜLTIG stärker auf.",
          "Wähle „Wiederholen“, wenn es sich schwerer wegschneiden lassen soll. Wähle „Mittig“ für ein ruhigeres Bild. Nimm für ein Logo ein PNG mit transparentem Hintergrund und setze es in eine Ecke.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Wenn du das Word-Dokument hast, kannst du ein Wasserzeichen auch in Word über die Registerkarte „Entwurf“ hinzufügen, bevor du es als PDF speicherst.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Folge den Schritten oben. In der App „Vorschau“ kannst du einer einzelnen Seite ein Textfeld hinzufügen. Für dasselbe Wasserzeichen auf jeder Seite sind die Schritte im Browser schneller.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Sichere dein Logo vorher in der App „Fotos“ oder „Dateien“, damit du es auswählen kannst.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Die Vorschau ist auf einem Handy klein. Öffne deshalb das fertige PDF und vergrößere es, bevor du es verschickst.",
        ],
      },
    ],
    faq: [
      {
        question: "Kann jemand das Wasserzeichen entfernen?",
        answer:
          "Wer es darauf anlegt und ein Bearbeitungsprogramm hat, kann das. Ein Wasserzeichen schreckt vor Missbrauch ab und kennzeichnet die Datei, schützt sie aber nicht. Lege ein Passwort fest, wenn du bestimmen musst, wer sie öffnet.",
      },
      {
        question: "Kann ich auf jede Kopie den Namen des Empfängers setzen?",
        answer:
          "Ja, eine Kopie nach der anderen. Füge ein Wasserzeichen mit dem ersten Namen hinzu, lade die Datei herunter und beginne mit dem nächsten Namen wieder beim Original.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Mit Seitenzahlen lässt sich ein langes PDF leichter besprechen und nach dem Drucken wieder sortieren. Füge sie zuletzt hinzu, wenn die Reihenfolge der Seiten feststeht.",
    steps: {
      title: "Seiten in jedem Browser nummerieren",
      items: [
        "Öffne „Seitenzahlen“ und wähle dein PDF aus.",
        "Wähle eine Position, zum Beispiel „Unten mittig“.",
        "Lege das Format fest. {n} ist die Seitenzahl und {total} die letzte Zahl.",
        "Lege die erste Zahl und den Bereich der Seiten fest, die nummeriert werden.",
        "Wähle „Seitenzahlen hinzufügen“ und prüfe die erste und die letzte Seite.",
      ],
    },
    sections: [
      {
        title: "Formate zum Kopieren",
        paragraphs: [
          "{n} ergibt 1, 2, 3.",
          "Seite {n} von {total} ergibt Seite 1 von 10.",
          "Anhang A-{n} ergibt Anhang A-1.",
        ],
      },
      {
        title: "Deckblatt auslassen",
        paragraphs: [
          "Gib 2- als Seitenbereich ein und beginne bei 1. Das Deckblatt bleibt frei, und die zweite Seite wird Seite 1. Mit Deckblatt und Inhaltsverzeichnis nimmst du stattdessen 3-.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Wenn du das Word-Dokument hast, füge die Zahlen dort über „Einfügen“ > „Seitenzahl“ hinzu und speichere es erneut als PDF. Dann passen sie zum Stil des Dokuments.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Folge den Schritten oben in Safari oder einem anderen Browser. Wenn das Dokument aus Pages oder Word stammt, kannst du die Zahlen auch dort hinzufügen und es erneut exportieren.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Die geschweiften Klammern in {n} findest du auf der Symbolseite der Tastatur: Tippe auf 123 und dann auf #+=. Oder behalte das bereits eingetragene Format.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Wenn eine Zahl auf dem Text landet, wähle eine andere Position oder eine kleinere Schrift.",
        ],
      },
    ],
    faq: [
      {
        question: "Wie nummeriere ich mehrere PDFs fortlaufend?",
        answer:
          "Füge sie zuerst zusammen und nummeriere dann die fertige Datei. Wenn sie getrennt bleiben sollen, beginne jede Datei mit der Zahl nach der letzten Seite der vorherigen.",
      },
      {
        question: "Kann ich hinzugefügte Seitenzahlen entfernen?",
        answer:
          "Nicht aus der gespeicherten Kopie. Du musst zur Version ohne Zahlen zurück. Behalte also dein Original.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Bilder von Seiten sind praktisch für Folien, Chat-Apps und Websites, die keine PDFs annehmen. Wähle das Format danach, was auf der Seite ist.",
    steps: {
      title: "PDF in jedem Browser in Bilder umwandeln",
      items: [
        "Öffne „PDF in Bilder“ und wähle deine Datei aus.",
        "Wähle PNG für Text und Grafiken oder JPG für Fotos.",
        "Wähle 72, 150 oder 300 dpi.",
        "Gib die gewünschten Seiten ein oder lass das Feld für alle Seiten leer.",
        "Wähle „In Bilder umwandeln“. Mehrere Seiten werden als ZIP-Datei heruntergeladen.",
      ],
    },
    sections: [
      {
        title: "Welche Einstellungen passen",
        paragraphs: [
          "Für eine Folie oder ein Dokument: PNG mit 150 dpi. Zum Drucken: PNG oder JPG mit 300 dpi. Für einen Chat oder eine kleine Vorschau: JPG mit 72 oder 150 dpi.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Für eine einzelne Seite in Bildschirmqualität kannst du auch mit Windows+Umschalt+S einen Screenshot machen, der aber vergrößert oder gedruckt unscharf wirkt.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Die App „Vorschau“ kann als Bild exportieren: Wähle „Ablage“ > „Exportieren“ und dann einen Typ im Menü „Format“. Nimm die Schritte im Browser, wenn du viele Seiten auf einmal als einzelne Dateien möchtest.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Bei einer einzelnen Seite bekommst du direkt ein Bild, das du aus der App „Dateien“ teilen kannst. Mehrere Seiten kommen als ZIP-Datei. Tippe darauf, um sie zu entpacken.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome. Wenn die Seite vor zu wenig Speicher warnt, wandle weniger Seiten auf einmal um oder wähle eine niedrigere Auflösung.",
        ],
      },
    ],
    faq: [
      {
        question: "Warum ist der Text unscharf?",
        answer:
          "Die Auflösung ist zu niedrig für die Größe, in der du das Bild zeigst. Wandle die Seite erneut mit 300 dpi um, statt das Bild zu vergrößern.",
      },
      {
        question: "Kann ich aus den Bildern wieder ein PDF machen?",
        answer:
          "Ja, mit „Bilder in PDF“, aber der Text ist dann Teil der Bilder und lässt sich nicht mehr markieren. Behalte das ursprüngliche PDF.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Ein PDF lässt sich leichter verschicken, drucken und ablegen als zwölf einzelne Fotos. So erstellst du eins mit den Seiten in der richtigen Reihenfolge.",
    steps: {
      title: "PDF in jedem Browser aus Fotos erstellen",
      items: [
        "Öffne „Bilder in PDF“ und wähle deine Fotos aus.",
        "Ziehe sie in die richtige Reihenfolge. Jedes Foto wird eine Seite.",
        "Wähle A4 oder Letter zum Drucken oder „Wie das Bild“ für die Ansicht am Bildschirm.",
        "Wähle einen Rand und dann „PDF erstellen“.",
      ],
    },
    sections: [
      {
        title: "Fotos vorbereiten",
        paragraphs: [
          "Schneide die Fotos vorher in deiner Galerie-App zu und drehe sie. Das dauert nur ein paar Sekunden pro Foto und macht aus einem Stapel Schnappschüsse etwas, das wie gescannt aussieht.",
          "Wenn das fertige PDF zum Verschicken zu groß ist, wähle „Weiter in…“ und dann „PDF komprimieren“.",
        ],
      },
      {
        title: "Unter Windows",
        paragraphs: [
          "Folge den Schritten oben. Du kannst auch Bilder im Datei-Explorer auswählen, drucken und Microsoft Print to PDF als Drucker nehmen. Dabei hast du aber weniger Einfluss auf Reihenfolge und Seitenlayout.",
        ],
      },
      {
        title: "Auf dem Mac",
        paragraphs: [
          "Die App „Vorschau“ kann ein Bild umwandeln: Wähle „Ablage“ > „Exportieren“ und dann PDF im Menü „Format“. Wenn du viele Fotos verbinden und für alle eine Seitengröße festlegen möchtest, nimm die Schritte im Browser.",
        ],
      },
      {
        title: "Auf iPhone und iPad",
        paragraphs: [
          "Folge den Schritten oben in Safari. Safari kann die HEIC-Fotos öffnen, die iPhones aufnehmen. Wenn du Papier aufnimmst, richtet der Dokumentenscanner in der App „Notizen“ die Seiten für dich gerade.",
        ],
      },
      {
        title: "Auf Android",
        paragraphs: [
          "Folge den Schritten oben in Chrome und wähle die Fotos aus deiner Galerie. Wenn dein Handy HEIC-Fotos speichert, stelle die Kamera auf JPG um oder wandle die Fotos vorher um.",
        ],
      },
    ],
    faq: [
      {
        question: "Warum lässt sich mein HEIC-Foto nicht öffnen?",
        answer:
          "Die meisten Browser außer Safari können HEIC nicht lesen. Öffne „Bilder in PDF“ in Safari oder speichere das Foto zuerst als JPG.",
      },
      {
        question: "Kann ich später weitere Fotos hinzufügen?",
        answer:
          "Ja. Erstelle ein zweites PDF aus den neuen Fotos und verbinde dann beide mit „PDFs zusammenfügen“.",
      },
    ],
  },
}
