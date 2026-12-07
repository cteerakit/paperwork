import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Certains appareils savent réunir des PDF tout seuls, d’autres ont besoin d’un outil. Voici la méthode la plus rapide sur chacun, en commençant par celle qui marche partout.",
    steps: {
      title: "Fusionner des PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Fusionner des PDF » et choisissez tous les fichiers à réunir.",
        "Faites glisser les fichiers dans l’ordre voulu.",
        "Pour écarter des pages, indiquez à côté du fichier celles que vous voulez garder, par exemple 1-3, 5.",
        "Choisissez « Fusionner les PDF », puis ouvrez le fichier téléchargé et vérifiez l’ordre.",
      ],
    },
    sections: [
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. Dans l’Explorateur de fichiers, maintenez Ctrl pour sélectionner plusieurs PDF, puis faites-les tous glisser sur la page en une fois.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu permet des fusions simples. Ouvrez le premier PDF, choisissez Présentation > Vignettes, puis Édition > Insérer > Page de fichier pour en ajouter un autre. Faites glisser les vignettes pour réorganiser les pages. Travaillez sur une copie, pour que l’original reste intact.",
          "Les étapes dans le navigateur sont plus simples si vous avez beaucoup de fichiers ou n’avez besoin que de certaines pages de chacun.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Ouvrez « Fusionner des PDF » dans Safari et touchez pour choisir des fichiers. Dans le sélecteur, touchez chaque PDF voulu, puis Ouvrir. Le PDF fusionné se trouve dans le dossier Téléchargements de l’app Fichiers.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Ouvrez « Fusionner des PDF » dans Chrome. Dans le sélecteur de fichiers, appuyez longuement sur le premier PDF, puis touchez les autres pour les sélectionner ensemble. Le résultat est enregistré dans votre dossier de téléchargements.",
        ],
      },
      {
        title: "Problèmes courants",
        paragraphs: [
          "Un fichier ne s’ouvre pas : il a peut-être un mot de passe. Déverrouillez-le d’abord, puis fusionnez la copie déverrouillée.",
          "Les pages n’ont pas la même taille : c’est normal. La fusion garde chaque page telle quelle, si bien que des pages A4 et Lettre US peuvent se côtoyer.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je fusionner un document Word avec un PDF ?",
        answer:
          "Enregistrez d’abord le document Word en PDF, depuis Word ou un autre éditeur, puis fusionnez les deux PDF.",
      },
      {
        question: "Le fichier fusionné sera-t-il très lourd ?",
        answer:
          "Il pèse à peu près autant que tous les originaux réunis. Si c’est trop, passez-le ensuite dans « Compresser un PDF ».",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Divisez un long PDF en chapitres, en parts égales ou page par page. La méthode est la même sur tous les appareils, et votre original reste entier.",
    steps: {
      title: "Diviser un PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Diviser un PDF » et choisissez votre fichier.",
        "Choisissez « Par plages de pages » pour indiquer les pages, « Toutes les N pages » pour des parts égales ou « Chaque page » pour des pages séparées.",
        "Pour des plages, saisissez les pages voulues. Chaque virgule commence un nouveau fichier.",
        "Vérifiez la liste des fichiers que vous obtiendrez, puis créez-les.",
        "Ouvrez le téléchargement. S’il y a plusieurs fichiers, ils arrivent ensemble dans un ZIP.",
      ],
    },
    sections: [
      {
        title: "Plages de pages à copier",
        paragraphs: [
          "5 donne un fichier contenant seulement la page 5.",
          "1-3, 4-10 donne deux fichiers : les pages 1 à 3 et les pages 4 à 10.",
          "8- donne un fichier de la page 8 jusqu’à la fin.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Pour ouvrir un ZIP, faites un clic droit dessus dans l’Explorateur de fichiers et choisissez « Extraire tout ». Pour un seul groupe de pages, vous pouvez aussi imprimer le PDF, choisir Microsoft Print to PDF comme imprimante et indiquer les pages, mais les liens et les signets sont alors perdus.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Dans Aperçu, choisissez Présentation > Vignettes, puis faites glisser la vignette d’une page sur le bureau pour l’enregistrer comme PDF séparé. Pour beaucoup de pages ou des parts égales, les étapes dans le navigateur sont plus rapides. Double-cliquez sur un ZIP pour l’ouvrir.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Touchez le ZIP téléchargé dans l’app Fichiers pour le décompresser dans un dossier.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Ouvrez ensuite le ZIP du dossier de téléchargements avec le gestionnaire de fichiers du téléphone pour en extraire les PDF.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Quel numéro saisir si les numéros imprimés sont différents ?",
        answer:
          "Saisissez la position dans le fichier, pas le numéro imprimé. Si un rapport a une couverture et un sommaire avant la page 1, la page 1 imprimée est la page 3 du fichier.",
      },
      {
        question: "Comment retirer des pages au lieu de les extraire ?",
        answer:
          "Utilisez « Supprimer des pages PDF ». Choisissez les pages dont vous ne voulez pas, et le reste est téléchargé en un seul PDF.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Compresser consiste surtout à réduire les images contenues dans le PDF. Choisissez le niveau le plus doux qui vous fait passer sous votre limite.",
    steps: {
      title: "Compresser un PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Compresser un PDF » et choisissez votre fichier.",
        "Gardez « Recommandée » et choisissez « Compresser ».",
        "Comparez la taille avant et après.",
        "Si c’est encore trop lourd, essayez « Personnalisée » avec une taille d’image plus petite, puis « Forte ».",
        "Téléchargez le résultat et vérifiez le plus petit texte avant de l’envoyer.",
      ],
    },
    sections: [
      {
        title: "Quel niveau utiliser",
        paragraphs: [
          "« Légère » retire les données inutilisées sans changer l’aspect des pages. « Recommandée » réduit aussi les grandes photos. « Personnalisée » vous laisse régler la taille et la qualité des images. « Forte » transforme les pages entières en images, si bien que le texte ne peut plus être sélectionné.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. Si vous avez encore le document Word, vous pouvez aussi le réenregistrer en PDF avec l’option « Taille minimale ».",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu propose une option intégrée : choisissez Fichier > Exporter, ouvrez le menu Filtre Quartz et choisissez « Réduire la taille du fichier ». Vérifiez ensuite l’aspect des images. Pour régler vous-même la taille et la qualité des images, utilisez « Personnalisée » dans les étapes ci-dessus.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Si le PDF est dans un e-mail, enregistrez-le d’abord dans l’app Fichiers. Les très gros scans demandent beaucoup de mémoire : passez sur un ordinateur si la page se recharge.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome, puis partagez le fichier allégé depuis votre dossier de téléchargements. Pour de nouveaux scans, baissez la qualité dans votre app de numérisation : la compression sera peut-être inutile.",
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi mon PDF garde-t-il la même taille ?",
        answer:
          "Il ne contient sans doute que du texte, ou il est déjà compressé. Paperwork vous prévient quand il n’y a rien à gagner. « Forte » peut encore aider si vous n’avez pas besoin de sélectionner le texte.",
      },
      {
        question: "Puis-je compresser deux fois le même PDF ?",
        answer:
          "Oui, mais chaque passage baisse la qualité des images et fait gagner moins de place. Mieux vaut repartir de l’original et choisir un niveau plus fort.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Vous pouvez signer un formulaire et le renvoyer en quelques minutes, sans imprimante. Ce guide porte sur les signatures visibles, comme celles que l’on fait au stylo.",
    steps: {
      title: "Signer un PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Signer » et choisissez le PDF.",
        "Dessinez votre signature, tapez votre nom ou importez une image de votre signature.",
        "Choisissez « Placer sur la page », puis déplacez-la et redimensionnez-la pour l’ajuster à la ligne.",
        "Placez-la de nouveau partout où vous devez signer.",
        "Choisissez « Enregistrer », puis ouvrez le fichier téléchargé et vérifiez chaque signature.",
      ],
    },
    sections: [
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Une signature à la souris est souvent tremblante : sur un ordinateur sans écran tactile, tapez plutôt votre nom ou importez une image. Vous pouvez aussi signer avec le stylet de dessin du lecteur PDF de Microsoft Edge.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu permet aussi de signer. Cliquez sur le bouton qui affiche la barre d’outils d’annotation, puis sur le bouton de signature, et créez une signature avec le trackpad, la caméra, ou un iPhone ou iPad. Faites-la glisser à sa place. Utilisez l’outil où votre signature est déjà enregistrée.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Ouvrez « Signer » dans Safari et dessinez avec le doigt ou l’Apple Pencil. Tournez le téléphone à l’horizontale pour avoir plus de place. Vous pouvez aussi utiliser la fonction Annoter d’Apple sur un PDF : touchez le bouton d’annotation, puis le bouton d’ajout, puis « Ajouter une signature ».",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Ouvrez « Signer » dans Chrome et dessinez avec le doigt ou un stylet. Le PDF signé est enregistré dans votre dossier de téléchargements, prêt à être joint à un e-mail.",
        ],
      },
      {
        title: "Sera-t-elle acceptée ?",
        paragraphs: [
          "Beaucoup de formulaires courants acceptent une signature visible. Certains contrats et documents administratifs exigent une signature numérique avec certificat, que Paperwork ne crée pas. En cas de doute, demandez à la personne qui vous a envoyé le formulaire.",
        ],
      },
    ],
    faq: [
      {
        question: "Comment signer avec une photo de ma signature ?",
        answer:
          "Signez sur du papier blanc uni avec un stylo foncé, photographiez avec une bonne lumière et recadrez au plus près. Un PNG sans arrière-plan donne le meilleur résultat, car un cadre blanc peut cacher la ligne de signature.",
      },
      {
        question: "Deux personnes peuvent-elles signer le même PDF ?",
        answer:
          "Oui, l’une après l’autre. Signez-le, enregistrez-le, puis envoyez le fichier enregistré à la personne suivante pour qu’elle ajoute sa signature.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Relisez un brouillon, annotez un cours ou écrivez dans un formulaire sans champs. L’essentiel est de choisir un type de note que votre lecteur verra vraiment.",
    steps: {
      title: "Annoter un PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Annoter » et choisissez votre PDF.",
        "Choisissez un outil, comme « Texte », « Surligner », « Stylo », « Flèche », « Image » ou « Note ».",
        "Cliquez ou faites glisser sur la page pour l’ajouter.",
        "Sélectionnez l’annotation pour modifier son style, sa taille ou sa position.",
        "Choisissez « Enregistrer » pour télécharger une copie avec vos annotations.",
      ],
    },
    sections: [
      {
        title: "Texte sur la page ou commentaire ?",
        paragraphs: [
          "Utilisez « Texte » pour tout ce qui doit être vu ou imprimé, car il devient une partie de la page. Utilisez « Note » pour des remarques à un relecteur. Elles sont enregistrées comme commentaires PDF, qui s’affichent dans un panneau de commentaires et ne s’impriment pas toujours.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Microsoft Edge permet de surligner, de commenter et de dessiner sur les PDF, ce qui est pratique pour des notes de lecture rapides. Suivez les étapes ci-dessus pour des formes, des images ou du texte placé n’importe où sur la page.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Dans Aperçu, cliquez sur le bouton qui affiche la barre d’outils d’annotation pour ajouter du surlignage, des formes et des zones de texte. Les étapes dans le navigateur enregistrent toujours un nouveau fichier, donc votre original reste propre.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari, avec le doigt ou l’Apple Pencil. Pour un dessin rapide, vous pouvez aussi utiliser la fonction Annoter d’Apple sur le PDF.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Zoomez avant de dessiner ou de placer du petit texte, puis dézoomez pour vérifier toute la page.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je continuer plus tard ?",
        answer:
          "Oui. Paperwork garde les annotations non enregistrées dans votre navigateur pendant 7 jours. Ouvrez le même PDF dans le même navigateur et elles réapparaissent.",
      },
      {
        question: "Puis-je modifier une annotation après l’enregistrement ?",
        answer:
          "Le texte, les formes et les dessins deviennent une partie de la page, donc ils ne peuvent plus être déplacés dans la copie enregistrée. Gardez votre original au cas où vous devriez recommencer.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "Un scan est sorti à l’envers, ou une page s’est glissée dans le mauvais chapitre ? Faites glisser les pages à leur place et enregistrez une nouvelle copie.",
    steps: {
      title: "Réorganiser les pages dans n’importe quel navigateur",
      items: [
        "Ouvrez « Organiser les pages » et choisissez votre PDF. Chaque page apparaît sous forme de vignette.",
        "Faites glisser les pages dans le bon ordre.",
        "Profitez-en pour faire pivoter ou supprimer les pages qui en ont besoin.",
        "Choisissez « Enregistrer » pour télécharger le nouveau PDF.",
      ],
    },
    sections: [
      {
        title: "Ajouter des pages, pas seulement les déplacer",
        paragraphs: [
          "Insérez une page vierge, par exemple pour qu’un chapitre commence sur la page de droite à l’impression. Vous pouvez aussi insérer les pages d’un autre PDF ou dupliquer une page existante. « Réinitialiser » vous ramène à l’original.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. Élargissez la fenêtre au maximum : chaque ligne contiendra plus de vignettes et vous les déplacerez sur de plus courtes distances.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu sait aussi le faire. Choisissez Présentation > Vignettes et faites glisser les pages pour les déplacer. Pour ajouter des pages, choisissez Édition > Insérer. Dupliquez d’abord le fichier, pour pouvoir revenir en arrière.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Tournez le téléphone à l’horizontale pour voir plus de pages par ligne.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Pour les longs documents, une tablette ou un ordinateur affiche plus de pages à la fois et facilite le déplacement.",
        ],
      },
    ],
    faq: [
      {
        question: "Les numéros de page imprimés vont-ils changer ?",
        answer:
          "Non. Les numéros imprimés sur les pages font partie de leur contenu et se déplacent avec elles. Réorganisez d’abord, puis ajoutez de nouveaux numéros avec « Numéros de page » si besoin.",
      },
      {
        question: "Mon fichier d’origine est-il modifié ?",
        answer:
          "Non. Vous obtenez un nouveau PDF, et l’original reste tel quel. Veillez à envoyer le nouveau.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Faire pivoter la page dans un lecteur PDF ne change souvent que votre propre affichage. Pour la corriger pour tout le monde, la rotation doit être enregistrée dans le fichier.",
    steps: {
      title: "Faire pivoter un PDF dans n’importe quel navigateur",
      items: [
        "Ouvrez « Faire pivoter un PDF » et choisissez votre fichier.",
        "Pour tourner toutes les pages, choisissez « Pivoter à gauche » ou « Pivoter à droite ».",
        "Pour n’en tourner que certaines, cliquez d’abord sur ces pages ou utilisez les flèches de chaque page.",
        "Choisissez « Enregistrer », puis ouvrez le fichier téléchargé pour le vérifier.",
      ],
    },
    sections: [
      {
        title: "Couchée ou à l’envers ?",
        paragraphs: [
          "Chaque clic fait pivoter la page d’un quart de tour. Si le haut du texte est à gauche, pivotez une fois à droite. S’il est à droite, pivotez une fois à gauche. Pour une page à l’envers, pivotez deux fois dans un sens ou dans l’autre.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. Si un PDF est correct sur votre écran mais couché chez l’autre personne, vous avez sans doute tourné l’affichage et non le fichier.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu peut faire pivoter des pages : choisissez Présentation > Vignettes, sélectionnez les pages, puis utilisez le bouton de rotation de la barre d’outils et enregistrez. Suivez les étapes dans le navigateur si vous préférez ne pas toucher à l’original.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Verrouillez d’abord l’orientation de l’écran, pour que la page ne tourne pas avec le téléphone pendant que vous vérifiez.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Si la rotation automatique est activée, désactivez-la le temps de vérifier le sens des pages.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je redresser un scan légèrement de travers ?",
        answer:
          "Non. Les pages tournent par pas de 90 degrés. Pour une page décalée de quelques degrés, numérisez-la de nouveau ou utilisez une app de numérisation qui redresse les pages.",
      },
      {
        question:
          "Pourquoi seules certaines pages s’impriment-elles couchées ?",
        answer:
          "Le document mélange sans doute des pages en portrait et en paysage. Les imprimantes le gèrent en général toutes seules : vérifiez l’orientation dans la fenêtre d’impression avant de tourner quoi que ce soit.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Scans vierges, pages de garde, pages destinées à quelqu’un d’autre : retirez-les avant d’envoyer le fichier.",
    steps: {
      title: "Supprimer des pages dans n’importe quel navigateur",
      items: [
        "Ouvrez « Supprimer des pages PDF » et choisissez votre fichier.",
        "Cliquez sur les pages à retirer ou saisissez leurs numéros, par exemple 2, 5-8.",
        "Vérifiez les pages marquées, puis choisissez le bouton de suppression.",
        "Ouvrez le fichier téléchargé et parcourez-le une fois avant de le partager.",
      ],
    },
    sections: [
      {
        title: "Retirer des pages privées",
        paragraphs: [
          "La suppression porte sur des pages entières. Si une page contient à la fois des éléments à partager et à cacher, utilisez « Caviarder un PDF » pour ne retirer que le texte sensible.",
          "Vérifiez aussi le reste du document. Un sommaire, un résumé ou un signet peut encore mentionner ce qui figurait sur les pages retirées.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. Vous pourriez aussi imprimer seulement les pages voulues avec Microsoft Print to PDF, mais les liens et les signets sont alors perdus.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Dans Aperçu, choisissez Présentation > Vignettes, sélectionnez une page et appuyez sur la touche de suppression. Travaillez sur une copie du fichier, pour pouvoir récupérer la page.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Dans un long document, saisir les numéros de page est plus rapide que de faire défiler jusqu’à chacune.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Le nouveau fichier contient « pages-deleted » dans son nom, ce qui permet de le distinguer de l’original quand vous le joignez.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je récupérer une page supprimée ?",
        answer:
          "Pas depuis le nouveau fichier. Votre original n’est pas modifié, alors gardez-le jusqu’à être sûr de ne plus en avoir besoin.",
      },
      {
        question: "Faut-il supprimer ou extraire ?",
        answer:
          "Supprimez si vous voulez garder la plus grande partie du document. Si vous n’avez besoin que de quelques pages d’un long document, « Extraire des pages PDF » est plus rapide.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Quand quelqu’un a besoin de deux pages d’un rapport de 80 pages, envoyez-lui deux pages. Le reste du document reste chez vous.",
    steps: {
      title: "Extraire des pages dans n’importe quel navigateur",
      items: [
        "Ouvrez « Extraire des pages PDF » et choisissez votre fichier.",
        "Cliquez sur les pages voulues ou saisissez leurs numéros, par exemple 1-3, 5.",
        "Choisissez le bouton d’extraction. Les pages sont téléchargées ensemble dans un seul PDF.",
        "Ouvrez le nouveau fichier pour vérifier qu’il ne manque rien.",
      ],
    },
    sections: [
      {
        title: "Plages de pages à copier",
        paragraphs: [
          "4 prend seulement la page 4.",
          "1-3, 7 prend les pages 1, 2, 3 et 7.",
          "10- prend tout, de la page 10 à la fin.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Edge, Chrome ou Firefox. L’autre méthode courante, imprimer les pages choisies avec Microsoft Print to PDF, fonctionne aussi, mais fait perdre les liens et les signets.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Dans Aperçu, choisissez Présentation > Vignettes, puis faites glisser la vignette d’une page sur le bureau pour l’enregistrer comme PDF séparé. Pour des pages réparties dans un long document, les étapes dans le navigateur sont plus simples.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari, puis partagez le nouveau PDF depuis l’app Fichiers.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Cherchez dans votre dossier de téléchargements le fichier dont le nom contient « extracted ».",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je changer l’ordre des pages extraites ?",
        answer:
          "Elles gardent l’ordre de l’original. Pour les réorganiser, choisissez « Continuer dans… », puis « Organiser les pages ».",
      },
      {
        question: "Quelle est la différence entre extraire et diviser ?",
        answer:
          "L’extraction donne un seul PDF avec les pages choisies. La division répartit un document en plusieurs fichiers.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Les relevés bancaires et les bulletins de paie arrivent souvent verrouillés. Si vous connaissez le mot de passe, vous pouvez enregistrer une copie qui s’ouvre sans lui.",
    steps: {
      title: "Retirer un mot de passe dans n’importe quel navigateur",
      items: [
        "Ouvrez « Déverrouiller un PDF » et choisissez le fichier protégé.",
        "Saisissez le mot de passe actuel.",
        "Choisissez le bouton de déverrouillage.",
        "Téléchargez la copie et vérifiez qu’elle s’ouvre sans mot de passe.",
      ],
    },
    sections: [
      {
        title: "Il vous faut le mot de passe",
        paragraphs: [
          "Paperwork ouvre le fichier avec le mot de passe que vous saisissez, comme un lecteur PDF, puis enregistre une copie sans protection. Il ne devine, ne casse et ne récupère aucun mot de passe.",
          "Vous ne l’avez pas ? Regardez l’e-mail ou le courrier reçu avec le fichier : les banques et les employeurs expliquent souvent comment il est formé. Sinon, demandez une nouvelle copie à l’expéditeur. Ne déverrouillez que les documents que vous avez le droit de déverrouiller.",
        ],
      },
      {
        title: "Avant de conserver la copie déverrouillée",
        paragraphs: [
          "Toute personne qui obtient le nouveau fichier peut l’ouvrir. Gardez-le dans un endroit protégé, comme un disque chiffré ou un gestionnaire de mots de passe qui stocke des fichiers, et conservez aussi l’original.",
          "Vous voulez seulement un mot de passe plus facile à retenir ? Ouvrez le fichier dans « Protéger un PDF », saisissez le mot de passe actuel et définissez-en un nouveau.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans votre navigateur. La copie contient « unlocked » dans son nom, donc elle se distingue facilement de l’original.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Suivez les étapes ci-dessus dans votre navigateur. Pour vérifier le résultat, ouvrez la copie dans Aperçu. Aucun mot de passe ne devrait être demandé.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Si le PDF est dans un e-mail, enregistrez-le d’abord dans l’app Fichiers. Suivez ensuite les étapes ci-dessus dans Safari.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Téléchargez d’abord le PDF depuis votre messagerie ou l’app de votre banque. Suivez ensuite les étapes ci-dessus dans Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Le PDF s’ouvre sans mot de passe, mais je ne peux ni l’imprimer ni le copier. Est-ce que cela peut aider ?",
        answer:
          "Un tel fichier a des restrictions de modification définies par un mot de passe propriétaire. Essayez en laissant le champ du mot de passe vide. Si cela échoue, il vous faut le mot de passe propriétaire.",
      },
      {
        question: "Est-il sûr de saisir mon mot de passe ici ?",
        answer:
          "Le mot de passe sert à ouvrir le fichier dans votre navigateur. Il n’est ni envoyé à Paperwork ni enregistré.",
      },
      {
        question: "Le déverrouillage modifie-t-il le document ?",
        answer:
          "Les pages restent les mêmes. Si le document porte une signature numérique avec certificat, enregistrer une nouvelle copie peut l’invalider, alors gardez l’original.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Un mot de passe garde un PDF fermé à ceux qui ne l’ont pas, même si l’e-mail part à la mauvaise personne. Son efficacité dépend du mot de passe choisi.",
    steps: {
      title: "Ajouter un mot de passe dans n’importe quel navigateur",
      items: [
        "Ouvrez « Protéger un PDF » et choisissez votre fichier.",
        "Saisissez un nouveau mot de passe, puis saisissez-le de nouveau pour confirmer.",
        "Choisissez le bouton de protection et téléchargez la copie protégée.",
        "Ouvrez la copie pour vérifier qu’elle demande le mot de passe.",
      ],
    },
    sections: [
      {
        title: "Bien choisir et transmettre le mot de passe",
        paragraphs: [
          "Utilisez un mot de passe long, par exemple quatre ou cinq mots sans rapport entre eux. Évitez les dates de naissance, les numéros de téléphone et de pièce d’identité, faciles à deviner.",
          "Envoyez le mot de passe par un autre moyen que le fichier. Si vous envoyez le PDF par e-mail, donnez le mot de passe par téléphone ou dans une messagerie. Enregistrez-le dans votre gestionnaire de mots de passe, car Paperwork ne peut pas récupérer un mot de passe oublié.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Si vous partez d’un document Word, Word peut aussi chiffrer le PDF avec un mot de passe à l’enregistrement, dans les options PDF.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Dans Aperçu, choisissez Fichier > Exporter et cliquez sur Autorisations. Cochez « Exiger un mot de passe pour ouvrir le document », saisissez les mots de passe, puis choisissez Appliquer et Enregistrer. Les étapes dans le navigateur ne demandent qu’un mot de passe.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Enregistrez le mot de passe dans votre gestionnaire de mots de passe avant de quitter la page.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Envoyez la copie dont le nom contient « protected », pas l’original.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je empêcher l’impression ou la copie ?",
        answer:
          "Paperwork définit un mot de passe pour ouvrir le fichier. Il n’a pas de réglage pour limiter l’impression ou la copie, des restrictions que certains lecteurs PDF ignorent de toute façon.",
      },
      {
        question: "Comment changer le mot de passe plus tard ?",
        answer:
          "Ouvrez le fichier protégé dans « Protéger un PDF », saisissez le mot de passe actuel et définissez-en un nouveau. Les copies déjà envoyées gardent l’ancien.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "Un PDF peut en dire plus que ce que montrent ses pages : qui l’a écrit, quand et avec quelle application. Effacez ces informations avant de publier un fichier ou de l’envoyer à un inconnu.",
    steps: {
      title: "Supprimer les métadonnées dans n’importe quel navigateur",
      items: [
        "Ouvrez « Supprimer les infos cachées » et choisissez votre fichier.",
        "Si le PDF a un mot de passe, saisissez-le.",
        "Choisissez « Supprimer les infos cachées ».",
        "Téléchargez la copie et partagez celle-ci, pas l’original.",
      ],
    },
    sections: [
      {
        title: "Ce qui est supprimé et ce qui reste",
        paragraphs: [
          "La copie n’a plus de propriétés du document, de métadonnées XMP, de signets, de balises, de scripts ni de pièces jointes. Le contenu des pages, les liens et les champs de formulaire restent.",
          "Tout ce qui est visible sur une page reste aussi, y compris les noms dans les en-têtes et pieds de page. Utilisez « Caviarder un PDF » pour retirer du texte. Vérifiez également le nom du fichier, qui peut révéler un nom ou une date.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus dans votre navigateur. Pour vérifier le résultat, ouvrez la copie dans un lecteur PDF qui affiche les propriétés du document et cherchez un auteur ou un titre.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Suivez les étapes ci-dessus dans votre navigateur. Pour vérifier le résultat, ouvrez la copie dans Aperçu et choisissez Outils > Afficher l’inspecteur.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Partagez la copie dont le nom contient « cleaned ».",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Partagez la copie dont le nom contient « cleaned ».",
        ],
      },
    ],
    faq: [
      {
        question: "La copie aura-t-elle encore un mot de passe ?",
        answer:
          "Non. Même si l’original en avait un, la copie s’ouvre sans. Ajoutez un nouveau mot de passe dans « Protéger un PDF » si besoin.",
      },
      {
        question: "Pourquoi garder l’original ?",
        answer:
          "La copie perd ses signets et ses balises, qui aident les lecteurs d’écran à suivre le document. Une signature numérique avec certificat peut aussi devenir invalide.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Dessiner un cadre noir sur du texte ne fait souvent que le cacher. Les mots peuvent rester dans le fichier, où tout le monde peut les copier. Un vrai caviardage les retire.",
    steps: {
      title: "Caviarder du texte dans n’importe quel navigateur",
      items: [
        "Ouvrez « Caviarder un PDF » et choisissez votre fichier.",
        "Faites glisser sur le texte à retirer, puis choisissez « Caviarder le texte sélectionné ».",
        "Pour n’oublier aucune mention, cherchez un nom ou un numéro, ou utilisez la recherche rapide des e-mails, numéros de téléphone et numéros de carte.",
        "Activez « Supprimer les informations cachées » pour effacer aussi les propriétés du document, les signets et les pièces jointes.",
        "Relisez chaque page, puis choisissez « Enregistrer le PDF caviardé ».",
      ],
    },
    sections: [
      {
        title: "Vérifier le résultat avant de le partager",
        steps: [
          "Ouvrez le fichier caviardé, pas l’original.",
          "Appuyez sur Ctrl+F, ou Commande+F sur Mac, et cherchez les mots retirés.",
          "Sélectionnez le texte autour d’une barre noire, copiez-le et collez-le dans une note. Les mots retirés ne doivent pas apparaître.",
          "Cherchez les mêmes informations dans les en-têtes, les pieds de page, les images et le nom du fichier.",
        ],
      },
      {
        title: "Pages numérisées et images",
        paragraphs: [
          "« Caviarder un PDF » fonctionne sur du vrai texte, que l’on peut sélectionner. Il ne peut pas retirer des mots qui font partie d’une image, comme un scan ou la photo d’une pièce d’identité. Dans ce cas, noircissez la zone dans un éditeur d’images, exportez une image sans calques et créez un nouveau PDF à partir de celle-ci.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. N’utilisez pas le stylo ou le surligneur d’un lecteur PDF pour cacher du texte. Ils dessinent par-dessus et peuvent laisser les mots en place.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari ou un autre navigateur. Un rectangle noir fait avec un outil de formes n’est qu’un cache : ne comptez pas dessus pour masquer du texte.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Ne cachez pas de texte avec le stylo de la fonction Annoter, même si le trait semble opaque. Sur un petit écran, la recherche est plus facile que la sélection à la main.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Pour des documents juridiques ou médicaux, faites la dernière vérification sur un écran plus grand, où les oublis se voient mieux.",
        ],
      },
    ],
    faq: [
      {
        question: "Peut-on annuler le caviardage ?",
        answer:
          "Pas dans le fichier enregistré, car le texte n’y est plus. Gardez votre original en lieu sûr au cas où vous en auriez besoin.",
      },
      {
        question: "La longueur de la barre noire révèle-t-elle quelque chose ?",
        answer:
          "Elle peut donner une idée de la longueur d’un mot. Si c’est important, caviardez aussi une partie du texte autour.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Un filigrane indique au lecteur ce qu’il a sous les yeux : un brouillon, une copie confidentielle ou votre travail. Il doit se remarquer sans gêner la lecture.",
    steps: {
      title: "Ajouter un filigrane dans n’importe quel navigateur",
      items: [
        "Ouvrez « Filigrane » et choisissez votre PDF.",
        "Choisissez « Texte » et tapez votre mention, ou « Image ou logo » et sélectionnez un fichier.",
        "Pour du texte, choisissez « Centré » pour un seul filigrane ou « Répété » pour remplir la page.",
        "Réglez son apparence en regardant l’aperçu.",
        "Choisissez les pages à marquer, puis « Ajouter le filigrane ».",
      ],
    },
    sections: [
      {
        title: "Des réglages qui restent lisibles",
        paragraphs: [
          "Gardez une opacité assez faible pour lire le document à travers le filigrane, et vérifiez sur la page la plus chargée en texte. Le gris convient à la plupart des documents. Le rouge ressort mieux pour BROUILLON ou ANNULÉ.",
          "Choisissez « Répété » pour qu’il soit plus difficile à rogner. Choisissez « Centré » pour un aspect plus sobre. Pour un logo, utilisez un PNG à fond transparent et placez-le dans un coin.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Si vous avez le document Word, vous pouvez aussi ajouter un filigrane depuis l’onglet Création ou Conception de Word avant de l’enregistrer en PDF.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Suivez les étapes ci-dessus. Vous pouvez ajouter une zone de texte à une seule page dans Aperçu, mais pour la même mention sur toutes les pages, les étapes dans le navigateur sont plus rapides.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Enregistrez d’abord votre logo dans Photos ou dans l’app Fichiers, pour pouvoir le choisir au moment voulu.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. L’aperçu est petit sur un téléphone : ouvrez le PDF terminé et zoomez avant de l’envoyer.",
        ],
      },
    ],
    faq: [
      {
        question: "Quelqu’un peut-il retirer le filigrane ?",
        answer:
          "Une personne déterminée, avec un logiciel d’édition, le peut. Un filigrane décourage les abus et identifie le fichier, mais ne le protège pas. Ajoutez un mot de passe si vous devez contrôler qui l’ouvre.",
      },
      {
        question: "Puis-je mettre le nom de chaque destinataire sur sa copie ?",
        answer:
          "Oui, une copie à la fois. Ajoutez un filigrane avec le premier nom, téléchargez le fichier, puis repartez de l’original avec le nom suivant.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Avec des numéros de page, un long PDF est plus facile à commenter et à remettre en ordre après impression. Ajoutez-les en dernier, quand l’ordre des pages est définitif.",
    steps: {
      title: "Numéroter les pages dans n’importe quel navigateur",
      items: [
        "Ouvrez « Numéros de page » et choisissez votre PDF.",
        "Choisissez une position, comme « En bas au centre ».",
        "Définissez le format. {n} est le numéro de page et {total} est le dernier numéro.",
        "Définissez le premier numéro et la plage de pages à numéroter.",
        "Choisissez « Ajouter les numéros de page » et vérifiez la première et la dernière page.",
      ],
    },
    sections: [
      {
        title: "Formats à copier",
        paragraphs: [
          "{n} donne 1, 2, 3.",
          "Page {n} sur {total} donne Page 1 sur 10.",
          "Annexe A-{n} donne Annexe A-1.",
        ],
      },
      {
        title: "Ignorer la couverture",
        paragraphs: [
          "Saisissez 2- comme plage de pages et commencez à 1. La couverture reste vierge, et la deuxième page devient la page 1. Avec une couverture et un sommaire, utilisez plutôt 3-.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Si vous avez le document Word, ajoutez-y les numéros avec Insertion > Numéro de page et enregistrez-le de nouveau en PDF, pour qu’ils s’accordent au style du document.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari ou un autre navigateur. Si le document vient de Pages ou de Word, vous pouvez aussi y ajouter les numéros et l’exporter de nouveau.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Les accolades de {n} se trouvent sur la page des symboles du clavier : touchez 123, puis #+=. Ou gardez le format déjà rempli.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Si un numéro tombe sur le texte, changez de position ou réduisez la taille de la police.",
        ],
      },
    ],
    faq: [
      {
        question: "Comment numéroter plusieurs PDF à la suite ?",
        answer:
          "Fusionnez-les d’abord, puis numérotez le fichier fusionné. Pour les garder séparés, commencez chaque fichier au numéro qui suit la dernière page du précédent.",
      },
      {
        question: "Puis-je retirer les numéros de page ajoutés ?",
        answer:
          "Pas de la copie enregistrée. Il faut revenir à la version sans numéros, alors gardez votre original.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Des images de pages sont utiles pour des diapositives, des messageries et des sites qui n’acceptent pas les PDF. Choisissez le format selon le contenu de la page.",
    steps: {
      title: "Convertir un PDF en images dans n’importe quel navigateur",
      items: [
        "Ouvrez « PDF en images » et choisissez votre fichier.",
        "Choisissez PNG pour du texte et des graphiques, ou JPG pour des photos.",
        "Choisissez 72, 150 ou 300 ppp.",
        "Saisissez les pages voulues, ou laissez le champ vide pour toutes les convertir.",
        "Choisissez « Convertir en images ». Plusieurs pages sont téléchargées dans un fichier ZIP.",
      ],
    },
    sections: [
      {
        title: "Quels réglages utiliser",
        paragraphs: [
          "Pour une diapositive ou un document : PNG à 150 ppp. Pour l’impression : PNG ou JPG à 300 ppp. Pour une messagerie ou un petit aperçu : JPG à 72 ou 150 ppp.",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Pour une seule page en qualité écran, vous pouvez aussi faire une capture avec Windows+Maj+S, mais elle sera floue une fois agrandie ou imprimée.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu peut exporter en image : choisissez Fichier > Exporter, puis un type dans le menu Format. Suivez les étapes dans le navigateur si vous voulez beaucoup de pages à la fois dans des fichiers séparés.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari. Si vous convertissez une seule page, vous obtenez directement une image, à partager depuis l’app Fichiers. Plusieurs pages arrivent dans un ZIP : touchez-le pour le décompresser.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome. Si la page signale un manque de mémoire, convertissez moins de pages à la fois ou choisissez une résolution plus basse.",
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi le texte est-il flou ?",
        answer:
          "La résolution est trop faible pour la taille d’affichage. Convertissez de nouveau à 300 ppp au lieu d’agrandir l’image.",
      },
      {
        question: "Puis-je retransformer les images en PDF ?",
        answer:
          "Oui, avec « Images en PDF », mais le texte fera partie des images et ne pourra plus être sélectionné. Gardez le PDF d’origine.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Un PDF est plus facile à envoyer, à imprimer et à classer que douze photos séparées. Voici comment en créer un avec les pages dans le bon ordre.",
    steps: {
      title: "Créer un PDF à partir de photos dans n’importe quel navigateur",
      items: [
        "Ouvrez « Images en PDF » et choisissez vos photos.",
        "Faites-les glisser dans l’ordre. Chaque photo devient une page.",
        "Choisissez A4 ou Lettre US pour l’impression, ou « Comme l’image » pour l’affichage à l’écran.",
        "Choisissez une marge, puis « Créer le PDF ».",
      ],
    },
    sections: [
      {
        title: "Préparer vos photos",
        paragraphs: [
          "Recadrez et faites pivoter les photos dans votre app de galerie au préalable. Cela prend quelques secondes par photo, et fait la différence entre un tas de clichés et un document qui semble numérisé.",
          "Si le PDF terminé est trop lourd pour être envoyé, choisissez « Continuer dans… », puis « Compresser un PDF ».",
        ],
      },
      {
        title: "Sur Windows",
        paragraphs: [
          "Suivez les étapes ci-dessus. Vous pouvez aussi sélectionner des images dans l’Explorateur de fichiers, les imprimer et choisir Microsoft Print to PDF comme imprimante, mais vous maîtrisez moins l’ordre et la mise en page.",
        ],
      },
      {
        title: "Sur Mac",
        paragraphs: [
          "Aperçu peut convertir une image : choisissez Fichier > Exporter, puis PDF dans le menu Format. Pour réunir beaucoup de photos avec un même format de page, suivez les étapes dans le navigateur.",
        ],
      },
      {
        title: "Sur iPhone et iPad",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Safari, qui ouvre les photos HEIC prises par l’iPhone. Si vous photographiez des papiers, le scanner de documents de l’app Notes redresse les pages pour vous.",
        ],
      },
      {
        title: "Sur Android",
        paragraphs: [
          "Suivez les étapes ci-dessus dans Chrome et choisissez les photos dans votre galerie. Si votre téléphone enregistre en HEIC, réglez l’appareil photo sur JPG ou convertissez d’abord les photos.",
        ],
      },
    ],
    faq: [
      {
        question: "Pourquoi ma photo HEIC ne s’ouvre-t-elle pas ?",
        answer:
          "À part Safari, la plupart des navigateurs ne lisent pas le HEIC. Ouvrez « Images en PDF » dans Safari, ou enregistrez d’abord la photo en JPG.",
      },
      {
        question: "Puis-je ajouter d’autres photos plus tard ?",
        answer:
          "Oui. Créez un deuxième PDF avec les nouvelles photos, puis réunissez les deux avec « Fusionner des PDF ».",
      },
    ],
  },
}
