import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Les sites d’emploi, les formulaires de visa et les sites d’examens limitent souvent les fichiers à 100 Ko. Compressez votre PDF ici, sur votre propre appareil, et vérifiez sa nouvelle taille avant de le télécharger.",
    steps: {
      title: "Comment passer un PDF sous 100 Ko",
      items: [
        "Choisissez votre PDF. Sa taille actuelle s’affiche à côté du nom du fichier.",
        "Commencez par « Recommandée ». Si le PDF contient surtout du texte, cela peut suffire.",
        "Toujours plus de 100 Ko ? Choisissez « Personnalisée », réglez le plus grand côté de l’image à environ 800 px et la qualité à environ 40 %, puis compressez à nouveau.",
        "Si la taille change à peine, choisissez « Forte », qui transforme chaque page en image.",
        "Comparez « Avant » et « Après », puis téléchargez quand le résultat est sous 100 Ko.",
      ],
    },
    sections: [
      {
        title: "100 Ko, est-ce réaliste pour votre fichier ?",
        paragraphs: [
          "La limite s’applique au fichier entier, donc c’est le nombre de pages qui compte le plus. Une seule page peut utiliser les 100 Ko, mais avec dix pages, il ne reste que 10 Ko par page, ce qui est très peu pour un scan.",
          "Quelques pages de texte simple passent généralement. Un scan d’une page passe souvent avec « Personnalisée ». Un long document numérisé ne passera pas en restant lisible. Paperwork ne peut pas viser une taille exacte : essayez un réglage, regardez le résultat et ajustez.",
        ],
      },
      {
        title: "Toujours trop lourd ?",
        paragraphs: [
          "Envoyez moins de pages. Utilisez « Extraire des pages PDF » pour ne garder que celles que le formulaire demande.",
          "Numérisez à nouveau avec un réglage plus bas. En noir et blanc ou en niveaux de gris à 150 ppp, le fichier est bien plus léger qu’en couleur à 300 ppp.",
          "Si vous avez le document d’origine, exportez-le à nouveau en PDF au lieu de numériser une version imprimée. Du vrai texte prend beaucoup moins de place qu’une image de texte.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je compresser un PDF à exactement 100 Ko ?",
        answer:
          "Pas à un chiffre exact. Les formulaires demandent seulement que le fichier ne dépasse pas la limite, alors visez simplement moins de 100 Ko. Paperwork affiche la taille avant le téléchargement.",
      },
      {
        question: "Mon document restera-t-il lisible ?",
        answer:
          "Ouvrez le résultat et zoomez sur le plus petit texte avant de l’envoyer. S’il est flou, augmentez la taille des images dans « Personnalisée » ou envoyez moins de pages.",
      },
      {
        question:
          "Puis-je compresser ici une pièce d’identité ou un certificat en toute sécurité ?",
        answer:
          "Votre fichier est traité dans votre navigateur et n’est pas envoyé à Paperwork. Il ne quitte votre appareil que lorsque vous l’envoyez au site qui l’a demandé.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "La limite de 1 Mo est courante sur les formulaires de candidature et les portails d’entreprise. La plupart des rapports et des scans courts peuvent y arriver sans devenir difficiles à lire.",
    steps: {
      title: "Comment passer un PDF sous 1 Mo",
      items: [
        "Choisissez le PDF à réduire.",
        "Gardez « Recommandée » et choisissez « Compresser ». Les photos sont réduites et le texte reste sélectionnable.",
        "Vérifiez la taille sous « Après ». Si elle dépasse encore 1 Mo, choisissez « Personnalisée » et baissez le plus grand côté de l’image à environ 1 000 px.",
        "Utilisez « Forte » en dernier recours, si vous n’avez pas besoin de sélectionner ou de rechercher le texte.",
        "Téléchargez le PDF réduit.",
      ],
    },
    sections: [
      {
        title: "Pourquoi un PDF dépasse 1 Mo",
        paragraphs: [
          "Ce sont presque toujours les images. Une seule photo de téléphone peut peser plusieurs mégaoctets, alors qu’une page de texte pèse en général quelques dizaines de kilo-octets. Les polices intégrées ajoutent encore un peu.",
          "C’est pourquoi un rapport de 40 pages de texte peut déjà faire moins de 1 Mo alors qu’un scan de 3 pages en fait plus de 10, et pourquoi c’est le scan qui se réduit bien.",
        ],
      },
      {
        title: "Garder le texte sélectionnable",
        paragraphs: [
          "« Légère », « Recommandée » et « Personnalisée » ne touchent qu’aux images et aux données inutilisées : vous pouvez toujours sélectionner, rechercher et copier le texte. « Forte » remplace chaque page par une image. Évitez-la pour un CV, car les systèmes qui les lisent ont besoin de vrai texte.",
          "« Recommandée » et « Personnalisée » agissent sur les photos stockées en JPEG. Si un scan a été enregistré dans un autre format, il peut changer très peu, et c’est alors « Forte » qui fonctionne.",
        ],
      },
    ],
    faq: [
      {
        question: "Combien de pages tiennent dans 1 Mo ?",
        answer:
          "Cela dépend du contenu. Des dizaines de pages de texte peuvent tenir, alors que des pages numérisées peuvent prendre de 100 à 300 Ko chacune : comptez entre trois et dix pages.",
      },
      {
        question: "Pourquoi mon PDF n’est-il pas plus léger ?",
        answer:
          "Il est peut-être déjà optimisé, ou son poids vient des polices et des graphiques plutôt que des photos. Essayez « Forte », ou divisez le document en plusieurs parties.",
      },
      {
        question: "La compression ajoute-t-elle un filigrane ?",
        answer: "Non. Paperwork n’ajoute ni filigrane ni logo à vos fichiers.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Quand un e-mail vous revient parce que la pièce jointe est trop lourde, c’est en général que le PDF contient des photos ou des scans d’une résolution bien supérieure à ce qu’il faut pour un écran.",
    steps: {
      title: "Comment rendre un PDF assez léger pour un e-mail",
      items: [
        "Choisissez le PDF trop lourd à envoyer.",
        "Gardez « Recommandée » et choisissez « Compresser ».",
        "Comparez la taille avant et après. Visez nettement moins que la limite, pas juste en dessous.",
        "Téléchargez le PDF réduit et joignez-le à votre e-mail.",
      ],
    },
    sections: [
      {
        title: "Quelle taille viser ?",
        paragraphs: [
          "Beaucoup de messageries acceptent des pièces jointes d’environ 20 à 25 Mo, mais les serveurs d’entreprise sont souvent plus stricts, et la limite du destinataire compte autant que la vôtre.",
          "Les pièces jointes grossissent aussi d’environ un tiers lorsqu’elles sont encodées pour l’e-mail : un PDF de 18 Mo occupe donc environ 24 Mo. Moins de 10 Mo est un objectif sûr, et moins de 5 Mo est plus agréable pour ceux qui lisent sur un téléphone.",
        ],
      },
      {
        title: "S’il est encore trop lourd",
        paragraphs: [
          "Utilisez « Diviser un PDF » pour envoyer le document en deux ou trois e-mails, ou seulement les pages importantes.",
          "Vous pouvez aussi partager un lien depuis un espace cloud. Pour un document confidentiel, ajoutez d’abord un mot de passe avec « Protéger un PDF » et envoyez-le séparément.",
        ],
      },
    ],
    faq: [
      {
        question: "Le PDF s’imprimera-t-il toujours bien ?",
        answer:
          "« Recommandée » conserve jusqu’à 1 600 pixels sur le plus grand côté des images, ce qui convient à une impression de bureau. Pour une brochure ou de grandes photos, envoyez plutôt l’original par lien.",
      },
      {
        question: "Puis-je plutôt mettre le PDF dans un ZIP ?",
        answer:
          "C’est rarement utile. Le contenu d’un PDF est normalement déjà compressé, donc le fichier ZIP fait à peu près la même taille.",
      },
      {
        question: "Puis-je le faire sur mon téléphone ?",
        answer:
          "Oui. Ouvrez cette page dans le navigateur de votre téléphone, choisissez le PDF dans vos fichiers, compressez-le, puis joignez la copie téléchargée.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Beaucoup d’outils de fusion en ligne copient d’abord vos fichiers sur un serveur. Celui-ci fonctionne dans votre navigateur : vos documents restent où ils sont.",
    steps: {
      title: "Comment fusionner des PDF sur votre appareil",
      items: [
        "Choisissez au moins deux PDF, ou déposez-les sur la page.",
        "Faites glisser les fichiers dans l’ordre voulu.",
        "Pour n’utiliser qu’une partie d’un fichier, indiquez ses pages, par exemple 1-3, 5.",
        "Choisissez « Fusionner les PDF ». Le fichier fusionné se télécharge aussitôt.",
      ],
    },
    sections: [
      {
        title:
          "Comment un site peut-il fusionner des fichiers sans les envoyer ?",
        paragraphs: [
          "Quand vous ouvrez cette page, votre navigateur télécharge le code qui fusionne les PDF. Quand vous choisissez des fichiers, ce code les lit depuis votre disque dans la mémoire du navigateur, y crée le nouveau PDF et l’enregistre sur votre appareil.",
          "La politique de sécurité de Paperwork indique aussi à votre navigateur à quelles adresses le code de la page peut se connecter : Paperwork lui-même et le compteur de visites sans cookies de Cloudflare. Vos documents ne sont envoyés à aucun des deux.",
        ],
      },
      {
        title: "Vérifiez par vous-même",
        steps: [
          "Ouvrez cette page et attendez la fin du chargement.",
          "Coupez le Wi-Fi ou passez en mode avion.",
          "Fusionnez deux PDF. Cela fonctionne, car aucun serveur n’intervient.",
        ],
      },
      {
        title: "Quand c’est important",
        paragraphs: [
          "Les contrats, fiches de paie, dossiers médicaux, relevés bancaires et fichiers de clients peuvent être soumis à des règles de confidentialité qui interdisent de les envoyer à un service externe. Travailler sur votre appareil évite la question. Si votre employeur a une politique à ce sujet, consultez-la d’abord.",
        ],
      },
    ],
    faq: [
      {
        question: "Le nombre de PDF à fusionner est-il limité ?",
        answer:
          "Paperwork ne fixe aucune limite. La limite pratique est la mémoire de votre appareil : avec de très gros fichiers, un téléphone peinera plus tôt qu’un ordinateur.",
      },
      {
        question: "Paperwork voit-il les noms de mes fichiers ?",
        answer:
          "Non. Paperwork compte qu’une fusion a eu lieu, avec la langue et le pays, mais jamais les noms ni le contenu des fichiers. La page « Confidentialité » liste tout ce qui est compté.",
      },
      {
        question: "Puis-je voir le code source ?",
        answer:
          "Oui. Le code de Paperwork est public sur GitHub, avec un lien en bas de chaque page.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "On vous a envoyé un formulaire à signer et à renvoyer. Vous ne devriez avoir besoin ni d’un compte, ni d’un essai, ni d’une imprimante pour cela.",
    steps: {
      title: "Comment signer un PDF sans compte",
      items: [
        "Choisissez le PDF à signer.",
        "Dessinez votre signature, tapez votre nom ou importez une image de votre signature.",
        "Choisissez « Placer sur la page », puis faites glisser la signature à sa place et ajustez sa taille.",
        "Allez aux autres pages qui demandent une signature ou un paraphe et placez-la à nouveau.",
        "Choisissez « Enregistrer » pour télécharger le PDF signé, puis renvoyez-le.",
      ],
    },
    sections: [
      {
        title: "Ce que « gratuit » veut dire ici",
        paragraphs: [
          "Il n’y a ni limite de signatures, ni filigrane, ni étape finale qui demande une adresse e-mail ou une carte bancaire. Paperwork n’a ni comptes ni formule payante.",
          "Votre document et votre signature restent sur votre appareil. Les signatures que vous gardez pour la prochaine fois sont stockées dans votre navigateur, et vous pouvez les supprimer sur la page « Confidentialité ».",
        ],
      },
      {
        title: "Quand il vous faut autre chose",
        paragraphs: [
          "Paperwork place une signature visible sur la page. Il ne vérifie pas qui a signé, n’enregistre pas de piste d’audit et ne recueille pas les signatures d’autres personnes.",
          "Cela suffit pour beaucoup de formulaires courants, mais les règles varient selon le pays et le document. Si l’autre partie demande une signature numérique, qualifiée ou à base de certificat, utilisez un service de signature qui en propose une.",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je aussi remplir la date et mon nom ?",
        answer:
          "Oui. Après avoir signé, choisissez « Continuer dans… », puis « Annoter » pour taper du texte n’importe où sur la page. Vous pouvez aussi procéder dans l’autre sens.",
      },
      {
        question: "Comment améliorer l’aspect d’une signature dessinée ?",
        answer:
          "Dessinez sur un téléphone ou une tablette, avec le doigt ou un stylet plutôt qu’à la souris. Ou signez sur du papier blanc, prenez une photo, supprimez l’arrière-plan et importez-la en PNG.",
      },
      {
        question:
          "Quelqu’un peut-il déplacer ma signature après l’enregistrement ?",
        answer:
          "La signature fait partie de la page au lieu d’être une annotation indépendante. Mais comme pour toute signature visible, une personne équipée d’un logiciel d’édition de PDF pourrait toujours modifier le fichier.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Transformez des reçus, des devoirs, des photos de pièces d’identité ou une pile de scans en un seul PDF bien rangé, que tout le monde peut ouvrir et imprimer.",
    steps: {
      title: "Comment convertir un JPG en PDF",
      items: [
        "Choisissez une ou plusieurs images JPG, ou déposez-les sur la page.",
        "Faites-les glisser pour les mettre en ordre. Chaque image devient une page.",
        "Choisissez un format de page : A4, Lettre US ou la taille de chaque image.",
        "Réglez la marge, puis choisissez « Créer le PDF » pour le télécharger.",
      ],
    },
    sections: [
      {
        title: "Quel format de page choisir",
        paragraphs: [
          "Choisissez A4 ou Lettre US pour tout ce qui sera imprimé ou classé avec d’autres documents. Les photos en paysage ont une page en paysage, donc rien n’est rogné.",
          "Choisissez « Comme l’image » pour des captures d’écran, des illustrations ou des photos destinées uniquement à l’écran. Sans marge, l’image remplit la page.",
        ],
      },
      {
        title: "Obtenir un meilleur résultat avec des photos de téléphone",
        paragraphs: [
          "Photographiez les documents bien à la verticale, avec une lumière uniforme et la feuille remplissant le cadre. Recadrez chaque photo dans votre application de galerie avant de la convertir.",
          "Les photos d’un téléphone récent donnent des PDF lourds. Une fois le PDF prêt, choisissez « Continuer dans… », puis « Compresser un PDF » pour le réduire.",
        ],
      },
    ],
    faq: [
      {
        question: "Est-ce que cela fonctionne avec PNG, WebP ou HEIC ?",
        answer:
          "PNG et WebP fonctionnent dans tous les navigateurs modernes, et vous pouvez les mélanger avec des JPG. Les photos HEIC d’un iPhone s’ouvrent dans Safari. Dans les autres navigateurs, convertissez-les d’abord en JPG.",
      },
      {
        question: "Combien d’images puis-je réunir ?",
        answer:
          "Paperwork ne fixe pas de limite. Si votre appareil ralentit avec beaucoup de grandes photos, créez deux PDF et réunissez-les avec « Fusionner des PDF ».",
      },
      {
        question: "Puis-je ajouter des images à un PDF existant ?",
        answer:
          "Oui. Convertissez les images ici, puis utilisez « Fusionner des PDF » pour les ajouter avant ou après votre document, ou « Organiser les pages » pour les insérer au milieu.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "Le PNG garde le texte, les graphiques et les dessins au trait bien nets : c’est le bon choix pour les présentations, les sites web et la documentation.",
    steps: {
      title: "Comment convertir un PDF en PNG",
      items: [
        "Choisissez le PDF à convertir.",
        "Gardez PNG sélectionné et choisissez une résolution : 72, 150 ou 300 ppp.",
        "Indiquez les pages voulues, par exemple 1-3, 5, ou laissez le champ vide pour toutes les convertir.",
        "Choisissez « Convertir en images ». Une seule page se télécharge en PNG, plusieurs dans un fichier ZIP.",
      ],
    },
    sections: [
      {
        title: "Choisir une résolution",
        paragraphs: [
          "Une page A4 mesure environ 595 × 842 pixels à 72 ppp, 1 240 × 1 754 à 150 ppp et 2 480 × 3 508 à 300 ppp. Paperwork affiche la taille pour votre document avant la conversion.",
          "Utilisez 150 ppp pour les présentations et les documents, et 300 ppp pour l’impression ou pour recadrer un détail. 72 ppp suffisent pour de petits aperçus.",
        ],
      },
      {
        title: "PNG ou JPG ?",
        paragraphs: [
          "Le PNG est sans perte : les contours et les petits textes restent nets, mais une page pleine de photos donne un gros fichier. Le JPG est bien plus léger pour les photos et adoucit légèrement les contours. Vous pouvez passer au JPG ci-dessus et régler sa qualité.",
        ],
      },
    ],
    faq: [
      {
        question: "Le PNG aura-t-il un fond transparent ?",
        answer:
          "Non. Les pages sont dessinées sur fond blanc, comme dans un lecteur PDF.",
      },
      {
        question: "Puis-je extraire une seule image du PDF ?",
        answer:
          "Cet outil convertit des pages entières. Exportez la page à 300 ppp, puis recadrez l’image dans n’importe quel éditeur.",
      },
      {
        question: "Mon PDF est-il envoyé en ligne pour être converti ?",
        answer:
          "Non. Votre navigateur dessine les pages et enregistre les images sur votre appareil.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Annotez un PDF sans en donner une copie à qui que ce soit. Ajoutez du texte, des surlignages, des images, des formes et des commentaires ci-dessus, puis enregistrez le résultat sur votre appareil.",
    steps: {
      title: "Comment modifier un PDF en toute confidentialité",
      items: [
        "Choisissez un PDF. Il s’ouvre dans votre navigateur et n’est pas envoyé en ligne.",
        "Choisissez un outil, comme « Texte », « Surligner », « Image » ou « Note », et ajoutez-le à la page.",
        "Sélectionnez un élément ajouté pour le déplacer, le redimensionner ou changer son style.",
        "Choisissez « Enregistrer » pour télécharger le PDF modifié. Votre original reste inchangé.",
      ],
    },
    sections: [
      {
        title: "Ce que vous pouvez modifier ou non",
        paragraphs: [
          "Vous pouvez ajouter des éléments à une page : du texte dans de nombreuses écritures, des surlignages, des dessins, des formes, des images, des signatures et des commentaires. Avec les autres outils, vous pouvez réorganiser ou supprimer des pages, les numéroter et caviarder du texte définitivement.",
          "Vous ne pouvez pas réécrire les phrases déjà présentes dans le PDF. Pour corriger une coquille dans le texte d’origine, modifiez le document source et exportez-le à nouveau, ou utilisez un éditeur PDF complet installé sur votre ordinateur.",
        ],
      },
      {
        title: "Ce que « privé » veut dire ici",
        paragraphs: [
          "Votre PDF est ouvert, modifié et enregistré par du code exécuté dans votre navigateur. Il n’y a ni compte ni stockage en ligne. Paperwork compte l’utilisation de base, comme l’ouverture d’un outil, sans cookies, noms de fichiers ni contenu.",
          "Pour vous éviter de perdre votre travail, les annotations non enregistrées sont conservées 7 jours dans votre navigateur. Sur un ordinateur partagé, utilisez une fenêtre privée, ou effacez-les sur la page « Confidentialité » quand vous avez terminé.",
        ],
      },
      {
        title: "Testez-le sans Internet",
        paragraphs: [
          "Chargez cette page, déconnectez-vous, puis ouvrez et modifiez un PDF. Un éditeur dépendant d’un serveur cesserait de fonctionner. Pas celui-ci.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Puis-je masquer du texte en dessinant un cadre noir par-dessus ?",
        answer:
          "Non. Le cadre ne fait que recouvrir le texte, qui peut toujours être copié en dessous. Utilisez « Caviarder un PDF », qui supprime le texte du fichier.",
      },
      {
        question:
          "Le PDF modifié contient-il des informations cachées sur moi ?",
        answer:
          "Un PDF peut contenir des propriétés comme le nom de l’auteur. Pour partager une copie propre, utilisez « Supprimer les infos cachées ».",
      },
      {
        question: "Dois-je installer quelque chose ?",
        answer:
          "Non. Il fonctionne dans un navigateur moderne, sur ordinateur, tablette ou téléphone. Vous pouvez l’installer comme application si vous le voulez dans sa propre fenêtre.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Avion, train, Wi-Fi d’hôtel ou bureau au réseau verrouillé : Paperwork continue de fonctionner sans connexion, car c’est votre appareil qui fait le travail.",
    steps: {
      title: "Comment préparer Paperwork pour une utilisation hors ligne",
      items: [
        "Ouvrez paperwork.tools dans votre navigateur pendant que vous êtes en ligne.",
        "Laissez la page ouverte une minute, le temps que les outils et les polices se téléchargent.",
        "Installez-le si vous voulez une icône d’application. Cette étape est facultative.",
        "Passez en mode avion et essayez un outil, pour être sûr que tout est prêt avant de partir.",
      ],
    },
    sections: [
      {
        title: "Installez-le comme application",
        paragraphs: [
          "Windows, Linux et ChromeOS : dans Chrome ou Edge, utilisez l’icône d’installation de la barre d’adresse ou l’option d’installation du menu du navigateur.",
          "Mac : dans Safari, choisissez Fichier > Ajouter au Dock. Chrome et Edge proposent aussi l’installation.",
          "iPhone et iPad : dans Safari, touchez « Partager », puis « Sur l’écran d’accueil ».",
          "Android : dans Chrome, ouvrez le menu et choisissez l’option d’installation ou d’ajout à l’écran d’accueil.",
        ],
      },
      {
        title: "Ce qui fonctionne hors ligne",
        paragraphs: [
          "Tous les outils PDF : fusionner, diviser, compresser, signer, annoter, organiser, faire pivoter, protéger, déverrouiller, caviarder, ajouter un filigrane, numéroter les pages et convertir vers et depuis des images.",
          "Une exception est à prévoir. Les polices pour ajouter du texte en chinois, en japonais et en coréen sont volumineuses, elles se téléchargent donc à la première utilisation. Utilisez chacune d’elles une fois pendant que vous êtes en ligne. Le formulaire d’avis nécessite aussi une connexion.",
        ],
      },
      {
        title: "Pourquoi ce n’est pas un gros téléchargement",
        paragraphs: [
          "Paperwork est une application web que votre navigateur stocke sur votre appareil. Il n’y a pas de programme d’installation à lancer ni, en général, de droits d’administrateur à demander. Il se met à jour la prochaine fois que vous êtes en ligne.",
        ],
      },
    ],
    faq: [
      {
        question: "Restera-t-il disponible hors ligne ?",
        answer:
          "Oui, jusqu’à ce que vous effaciez les données du site dans votre navigateur. Les navigateurs peuvent aussi supprimer les données des sites inutilisés depuis longtemps : ouvrez-le une fois avant un voyage.",
      },
      {
        question: "Fonctionne-t-il hors ligne dans une fenêtre privée ?",
        answer:
          "Seulement tant que cette fenêtre reste ouverte. Les fenêtres privées effacent les données stockées à leur fermeture : utilisez une fenêtre normale ou installez l’application.",
      },
      {
        question: "La version hors ligne est-elle limitée ?",
        answer:
          "Non. C’est la même application, avec les mêmes outils, et elle est gratuite.",
      },
    ],
  },
}
