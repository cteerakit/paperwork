import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Algunos dispositivos pueden unir PDF por sí solos y otros necesitan una herramienta. Esta es la forma más rápida en cada uno, empezando por una que funciona en todas partes.",
    steps: {
      title: "Unir PDF en cualquier navegador",
      items: [
        "Abre «Unir PDF» y elige todos los archivos que quieras juntar.",
        "Arrastra los archivos hasta ponerlos en el orden que quieras.",
        "Para dejar páginas fuera, escribe junto al archivo las que quieres, por ejemplo 1-3, 5.",
        "Elige «Unir PDF», abre la descarga y comprueba el orden.",
      ],
    },
    sections: [
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. En el Explorador de archivos, mantén pulsada la tecla Ctrl para seleccionar varios PDF y arrástralos todos a la vez a la página.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa puede hacer uniones sencillas. Abre el primer PDF, elige Visualización > Miniaturas y usa Edición > Insertar > Página desde archivo para añadir otro. Arrastra las miniaturas para reordenar las páginas. Trabaja con una copia para que el original se quede como estaba.",
          "Los pasos en el navegador son más cómodos cuando tienes muchos archivos o solo necesitas algunas páginas de cada uno.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Abre «Unir PDF» en Safari y toca para elegir archivos. En el selector, toca cada PDF que quieras y luego Abrir. Encontrarás el PDF unido en la carpeta Descargas de la app Archivos.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Abre «Unir PDF» en Chrome. En el selector de archivos, mantén pulsado el primer PDF y toca los demás para seleccionarlos juntos. El resultado se guarda en la carpeta de descargas.",
        ],
      },
      {
        title: "Problemas frecuentes",
        paragraphs: [
          "Un archivo no se abre: puede que tenga contraseña. Desbloquéalo primero y une la copia desbloqueada.",
          "Las páginas tienen tamaños distintos: es normal. Al unir, cada página se queda como estaba, así que puede haber páginas A4 y Carta en el mismo archivo.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo unir un documento de Word con un PDF?",
        answer:
          "Guarda primero el documento de Word como PDF, desde Word u otro editor, y después une los dos PDF.",
      },
      {
        question: "¿Ocupará mucho el archivo unido?",
        answer:
          "Ocupa más o menos lo mismo que la suma de los originales. Si es demasiado, pásalo después por «Comprimir PDF».",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Divide un PDF largo en capítulos, partes iguales o páginas sueltas. Se hace igual en cualquier dispositivo y el original se queda entero.",
    steps: {
      title: "Dividir un PDF en cualquier navegador",
      items: [
        "Abre «Dividir PDF» y elige el archivo.",
        "Elige «Por rangos de páginas» para indicar las páginas, «Cada pocas páginas» para hacer partes iguales o «Cada página» para separar página por página.",
        "Si usas rangos, escribe las páginas que quieres. Cada coma empieza un archivo nuevo.",
        "Revisa la lista de archivos que vas a obtener y créalos.",
        "Abre la descarga. Si son varios archivos, llegan juntos en un ZIP.",
      ],
    },
    sections: [
      {
        title: "Rangos de páginas que puedes copiar",
        paragraphs: [
          "5 te da un archivo solo con la página 5.",
          "1-3, 4-10 te da dos archivos: las páginas 1 a 3 y las páginas 4 a 10.",
          "8- te da un archivo desde la página 8 hasta el final.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Para abrir un ZIP, haz clic derecho sobre él en el Explorador de archivos y elige «Extraer todo». Si solo quieres un grupo de páginas, también puedes imprimir el PDF, elegir Microsoft Print to PDF como impresora e indicar las páginas, aunque así se pierden los enlaces y los marcadores.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "En Vista Previa, elige Visualización > Miniaturas y arrastra la miniatura de una página al escritorio para guardarla como PDF aparte. Para muchas páginas o partes iguales, los pasos en el navegador son más rápidos. Haz doble clic en un ZIP para abrirlo.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Toca el ZIP descargado en la app Archivos para descomprimirlo en una carpeta.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Después abre el ZIP de la carpeta de descargas con el gestor de archivos del teléfono para extraer los PDF.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Qué número escribo si los números impresos no coinciden?",
        answer:
          "Escribe la posición dentro del archivo, no el número impreso. Si un informe tiene portada e índice antes de la página 1, la página 1 impresa es la página 3 del archivo.",
      },
      {
        question: "¿Cómo quito páginas en vez de extraerlas?",
        answer:
          "Usa «Eliminar páginas de PDF». Elige las páginas que no quieres y el resto se descarga como un solo PDF.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Comprimir consiste sobre todo en reducir las imágenes que hay dentro del PDF. Elige el nivel más suave con el que no superes tu límite.",
    steps: {
      title: "Comprimir un PDF en cualquier navegador",
      items: [
        "Abre «Comprimir PDF» y elige el archivo.",
        "Deja seleccionada la opción «Recomendada» y elige «Comprimir».",
        "Compara el tamaño de antes y el de después.",
        "Si sigue siendo demasiado grande, prueba «Personalizada» con un tamaño de imagen menor y, después, «Fuerte».",
        "Descarga el resultado y revisa el texto más pequeño antes de enviarlo.",
      ],
    },
    sections: [
      {
        title: "Qué nivel usar",
        paragraphs: [
          "«Ligera» quita datos que no se usan y no cambia el aspecto de las páginas. «Recomendada» también reduce las fotos grandes. «Personalizada» te deja fijar el tamaño y la calidad de las imágenes. «Fuerte» convierte las páginas enteras en imágenes, así que ya no se puede seleccionar el texto.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. Si todavía tienes el documento de Word, también puedes guardarlo de nuevo como PDF y elegir la opción «Tamaño mínimo».",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa trae una opción propia: elige Archivo > Exportar, abre el menú Filtro Quartz y elige «Reducción del tamaño de archivo». Comprueba después cómo se ven las imágenes. Para fijar tú el tamaño y la calidad de las imágenes, usa «Personalizada» en los pasos anteriores.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Si el PDF está en un correo, guárdalo primero en la app Archivos. Los escaneos muy grandes necesitan mucha memoria, así que pásate a un ordenador si la página se recarga.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome y comparte el archivo reducido desde la carpeta de descargas. En los escaneos nuevos, baja la calidad en la app de escaneo y quizá ni haga falta comprimir.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Por qué mi PDF sigue ocupando lo mismo?",
        answer:
          "Seguramente solo tiene texto o ya está comprimido. Paperwork te avisa cuando no hay nada que reducir. «Fuerte» puede ayudar si no necesitas seleccionar el texto.",
      },
      {
        question: "¿Puedo comprimir el mismo PDF dos veces?",
        answer:
          "Sí, pero cada pasada baja la calidad de las imágenes y ahorra menos. Es mejor volver al original y elegir un nivel más fuerte.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Puedes firmar un formulario y devolverlo en un par de minutos, sin impresora. Esta guía trata de las firmas visibles, las que harías con un bolígrafo.",
    steps: {
      title: "Firmar un PDF en cualquier navegador",
      items: [
        "Abre «Firmar» y elige el PDF.",
        "Dibuja tu firma, escribe tu nombre o sube una imagen de tu firma.",
        "Elige «Colocar en la página» y luego arrástrala y ajusta su tamaño para que encaje en la línea.",
        "Colócala de nuevo en los demás sitios que tengas que firmar.",
        "Elige «Guardar», abre la descarga y revisa todas las firmas.",
      ],
    },
    sections: [
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Con el ratón las firmas salen temblorosas, así que en un ordenador sin pantalla táctil es mejor escribir el nombre o subir una imagen. También puedes firmar con el lápiz de dibujo del lector de PDF de Microsoft Edge.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa también permite firmar. Haz clic en el botón que muestra la barra de herramientas Marcación y luego en el de firmar, y crea una firma con el trackpad, la cámara o un iPhone o iPad. Arrástrala a su sitio. Usa la opción que ya tenga tu firma guardada.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Abre «Firmar» en Safari y dibuja con el dedo o con el Apple Pencil. Gira el teléfono en horizontal para tener más espacio. También puedes usar la función Marcación de Apple en un PDF: toca el botón de Marcación, luego el de añadir y después «Añadir firma».",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Abre «Firmar» en Chrome y dibuja con el dedo o un lápiz táctil. El PDF firmado se guarda en la carpeta de descargas, listo para adjuntarlo a un correo.",
        ],
      },
      {
        title: "¿La aceptarán?",
        paragraphs: [
          "Muchos formularios habituales aceptan una firma visible. Algunos contratos y documentos oficiales exigen una firma digital con certificado, que Paperwork no crea. Si tienes dudas, pregunta a quien te envió el formulario.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cómo firmo con una foto de mi firma?",
        answer:
          "Firma en un papel blanco liso con un bolígrafo oscuro, haz la foto con buena luz y recórtala bien ajustada. Lo que mejor queda es un PNG sin fondo, porque un recuadro blanco puede tapar la línea donde firmas.",
      },
      {
        question: "¿Pueden firmar dos personas el mismo PDF?",
        answer:
          "Sí, una después de otra. Fírmalo, guárdalo y envía el archivo guardado a la siguiente persona para que añada la suya.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Revisa un borrador, anota unos apuntes o escribe en un formulario que no tiene campos. Lo importante es elegir un tipo de nota que el lector vaya a ver de verdad.",
    steps: {
      title: "Anotar un PDF en cualquier navegador",
      items: [
        "Abre «Anotar» y elige el PDF.",
        "Elige una herramienta, como «Texto», «Resaltar», «Lápiz», «Flecha», «Imagen» o «Nota adhesiva».",
        "Haz clic o arrastra en la página para añadirla.",
        "Selecciónala para cambiar su estilo, tamaño o posición.",
        "Elige «Guardar» para descargar una copia con tus anotaciones.",
      ],
    },
    sections: [
      {
        title: "¿Texto en la página o comentario?",
        paragraphs: [
          "Usa «Texto» para todo lo que deba verse o imprimirse, porque pasa a formar parte de la página. Usa «Nota adhesiva» para observaciones a quien revisa. Se guardan como comentarios del PDF, que aparecen en un panel de comentarios y puede que no se impriman.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Microsoft Edge puede resaltar, añadir comentarios y dibujar en los PDF, algo muy útil para notas rápidas de lectura. Sigue los pasos anteriores si quieres formas, imágenes o texto en cualquier lugar de la página.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "En Vista Previa, haz clic en el botón que muestra la barra de herramientas Marcación para añadir resaltados, formas y cuadros de texto. Los pasos en el navegador siempre guardan un archivo nuevo, así que el original queda limpio.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari, con el dedo o con el Apple Pencil. Para dibujar algo rápido, también puedes usar la función Marcación de Apple en el PDF.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Amplía antes de dibujar o colocar texto pequeño y luego aleja para revisar la página entera.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo seguir más tarde?",
        answer:
          "Sí. Paperwork conserva en tu navegador las anotaciones sin guardar durante 7 días. Abre el mismo PDF en el mismo navegador y volverán a aparecer.",
      },
      {
        question: "¿Puedo cambiar una anotación después de guardar?",
        answer:
          "El texto, las formas y los dibujos pasan a formar parte de la página, así que no se pueden mover en la copia guardada. Conserva el original por si tienes que empezar de nuevo.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "Un escaneo salió al revés o una página acabó en el capítulo equivocado. Arrastra las páginas a su sitio y guarda una copia nueva.",
    steps: {
      title: "Reordenar páginas en cualquier navegador",
      items: [
        "Abre «Organizar páginas» y elige el PDF. Cada página aparece como una miniatura.",
        "Arrastra las páginas hasta ponerlas en el orden correcto.",
        "De paso, gira o elimina las páginas que lo necesiten.",
        "Elige «Guardar» para descargar el PDF nuevo.",
      ],
    },
    sections: [
      {
        title: "Añade páginas además de moverlas",
        paragraphs: [
          "Inserta una página en blanco, por ejemplo para que un capítulo empiece a la derecha al imprimir. También puedes insertar las páginas de otro PDF o duplicar una que ya esté. «Restablecer» te devuelve al original.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. Haz la ventana lo más ancha posible para que quepan más miniaturas en cada fila y tengas que arrastrar menos.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa también puede hacerlo. Elige Visualización > Miniaturas y arrastra las páginas para moverlas. Para añadir páginas, elige Edición > Insertar. Duplica antes el archivo para poder volver atrás.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Gira el teléfono en horizontal para ver más páginas en cada fila.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Con documentos largos, una tableta o un ordenador muestra más páginas a la vez y es más fácil arrastrarlas.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cambiarán los números de página impresos?",
        answer:
          "No. Los números impresos en las páginas son parte de su contenido y se mueven con ellas. Reordena primero y añade después números nuevos con «Números de página» si los necesitas.",
      },
      {
        question: "¿Cambia esto mi archivo original?",
        answer:
          "No. Obtienes un PDF nuevo y el original se queda como estaba. Asegúrate de enviar el nuevo.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Girar la página en un lector de PDF muchas veces solo cambia tu propia vista. Para corregirlo para todos, el giro tiene que guardarse en el archivo.",
    steps: {
      title: "Girar un PDF en cualquier navegador",
      items: [
        "Abre «Girar PDF» y elige el archivo.",
        "Para girar todas las páginas, elige «Girar a la izquierda» o «Girar a la derecha».",
        "Para girar solo algunas, haz clic antes en esas páginas o usa las flechas de cada página.",
        "Elige «Guardar» y abre la descarga para comprobarla.",
      ],
    },
    sections: [
      {
        title: "¿De lado o al revés?",
        paragraphs: [
          "Cada clic gira la página un cuarto de vuelta. Si la parte superior del texto está a la izquierda, gira una vez a la derecha. Si está a la derecha, gira una vez a la izquierda. Si la página está al revés, gírala dos veces en cualquier sentido.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. Si un PDF se ve bien en tu pantalla pero la otra persona lo ve de lado, seguramente giraste la vista y no el archivo.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa puede girar páginas: elige Visualización > Miniaturas, selecciona las páginas, usa el botón de girar de la barra de herramientas y guarda. Usa los pasos en el navegador si prefieres no tocar el original.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Bloquea antes la orientación de la pantalla para que la página no gire con el teléfono mientras la revisas.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Si tienes activado el giro automático, desactívalo mientras compruebas hacia dónde miran las páginas.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo enderezar un escaneo un poco torcido?",
        answer:
          "No. Las páginas giran en pasos de 90 grados. Si una página está desviada unos pocos grados, vuelve a escanearla o usa una app de escaneo que enderece las páginas.",
      },
      {
        question: "¿Por qué solo algunas páginas se imprimen de lado?",
        answer:
          "Es probable que el documento mezcle páginas verticales y horizontales. Las impresoras suelen resolverlo solas, así que revisa la orientación en la ventana de impresión antes de girar nada.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Escaneos en blanco, portadas, páginas para otra persona: quítalas antes de enviar el archivo.",
    steps: {
      title: "Eliminar páginas en cualquier navegador",
      items: [
        "Abre «Eliminar páginas de PDF» y elige el archivo.",
        "Haz clic en las páginas que quieras quitar o escribe sus números, por ejemplo 2, 5-8.",
        "Revisa las páginas marcadas y elige el botón de eliminar.",
        "Abre la descarga y échale un vistazo completo antes de compartirla.",
      ],
    },
    sections: [
      {
        title: "Quitar páginas privadas",
        paragraphs: [
          "Se eliminan páginas enteras. Si una página tiene cosas que compartir y cosas que ocultar, usa «Tachar PDF» para quitar solo el texto delicado.",
          "Revisa también el resto del documento. Un índice, un resumen o un marcador pueden seguir mencionando lo que había en las páginas que quitaste.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. También podrías imprimir solo las páginas que quieres con Microsoft Print to PDF, pero así se pierden los enlaces y los marcadores.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "En Vista Previa, elige Visualización > Miniaturas, selecciona una página y pulsa la tecla Suprimir. Trabaja con una copia del archivo para poder recuperar la página.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. En un documento largo, escribir los números de página es más rápido que desplazarse hasta cada una.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. El archivo nuevo lleva «pages-deleted» en el nombre, así que podrás distinguirlo del original al adjuntarlo.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo recuperar una página eliminada?",
        answer:
          "Del archivo nuevo, no. El original no cambia, así que consérvalo hasta tener claro que no lo necesitas.",
      },
      {
        question: "¿Elimino o extraigo?",
        answer:
          "Elimina cuando quieras conservar la mayor parte del documento. Si solo necesitas unas pocas páginas de uno largo, «Extraer páginas de PDF» es más rápido.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Si alguien necesita dos páginas de un informe de 80, envíale dos páginas. El resto del documento se queda contigo.",
    steps: {
      title: "Extraer páginas en cualquier navegador",
      items: [
        "Abre «Extraer páginas de PDF» y elige el archivo.",
        "Haz clic en las páginas que quieras o escribe sus números, por ejemplo 1-3, 5.",
        "Elige el botón de extraer. Las páginas se descargan juntas en un solo PDF.",
        "Abre el archivo nuevo para comprobar que no falta nada.",
      ],
    },
    sections: [
      {
        title: "Rangos de páginas que puedes copiar",
        paragraphs: [
          "4 toma solo la página 4.",
          "1-3, 7 toma las páginas 1, 2, 3 y 7.",
          "10- toma todo desde la página 10 hasta el final.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en Edge, Chrome o Firefox. El otro método habitual, imprimir las páginas elegidas con Microsoft Print to PDF, también funciona, pero pierde los enlaces y los marcadores.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "En Vista Previa, elige Visualización > Miniaturas y arrastra la miniatura de una página al escritorio para guardarla como PDF aparte. Para páginas de distintas partes de un documento largo, los pasos en el navegador son más cómodos.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari y comparte el PDF nuevo desde la app Archivos.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Busca en la carpeta de descargas el archivo que lleva «extracted» en el nombre.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo cambiar el orden de las páginas extraídas?",
        answer:
          "Mantienen el orden del original. Para reordenarlas, elige «Continuar en…» y luego «Organizar páginas».",
      },
      {
        question: "¿Qué diferencia hay entre extraer y dividir?",
        answer:
          "Al extraer obtienes un PDF con las páginas que elegiste. Al dividir, el documento se separa en varios archivos.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Los extractos bancarios y las nóminas suelen llegar bloqueados. Si sabes la contraseña, puedes guardar una copia que se abra sin ella.",
    steps: {
      title: "Quitar una contraseña en cualquier navegador",
      items: [
        "Abre «Desbloquear PDF» y elige el archivo protegido.",
        "Escribe la contraseña actual.",
        "Elige «Desbloquear PDF».",
        "Descarga la copia y comprueba que se abre sin contraseña.",
      ],
    },
    sections: [
      {
        title: "Necesitas la contraseña",
        paragraphs: [
          "Paperwork abre el archivo con la contraseña que escribes, igual que un lector de PDF, y guarda una copia sin protección. No adivina, descifra ni recupera contraseñas.",
          "¿No la tienes? Mira en el correo o la carta que acompañaba al archivo, porque los bancos y las empresas suelen explicar cómo se forma. Si no, pide una copia nueva a quien lo envió. Desbloquea solo los documentos para los que tengas permiso.",
        ],
      },
      {
        title: "Antes de guardar la copia desbloqueada",
        paragraphs: [
          "Cualquiera que consiga el archivo nuevo podrá abrirlo. Guárdalo en un lugar protegido, como un disco cifrado o un gestor de contraseñas que almacene archivos, y conserva también el original.",
          "¿Prefieres una contraseña más fácil de recordar? Abre el archivo en «Proteger PDF», escribe la contraseña actual y pon una nueva.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en tu navegador. La copia lleva «unlocked» en el nombre, así que es fácil distinguirla del original.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Sigue los pasos anteriores en tu navegador. Para comprobar el resultado, abre la copia en Vista Previa. No debería pedirte la contraseña.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Si el PDF está en un correo, guárdalo primero en la app Archivos. Después sigue los pasos anteriores en Safari.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Descarga primero el PDF desde el correo o la app del banco. Después sigue los pasos anteriores en Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "El PDF se abre sin contraseña, pero no me deja imprimir ni copiar. ¿Sirve esto?",
        answer:
          "Ese archivo tiene restricciones de edición puestas con una contraseña de propietario. Pruébalo con el campo de la contraseña vacío. Si no funciona, necesitas la contraseña de propietario.",
      },
      {
        question: "¿Es seguro escribir mi contraseña aquí?",
        answer:
          "La contraseña se usa dentro de tu navegador para abrir el archivo. No se envía a Paperwork ni se guarda.",
      },
      {
        question: "¿Desbloquear cambia el documento?",
        answer:
          "Las páginas siguen igual. Si el documento lleva una firma digital con certificado, guardar una copia nueva puede invalidarla, así que conserva el original.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Una contraseña mantiene un PDF cerrado para quien no la tiene, incluso si el correo llega a la persona equivocada. Su eficacia depende de la contraseña que elijas.",
    steps: {
      title: "Añadir una contraseña en cualquier navegador",
      items: [
        "Abre «Proteger PDF» y elige el archivo.",
        "Escribe una contraseña nueva y vuelve a escribirla para confirmarla.",
        "Elige «Proteger PDF» y descarga la copia protegida.",
        "Abre la copia para comprobar que pide la contraseña.",
      ],
    },
    sections: [
      {
        title: "Elige y comparte bien la contraseña",
        paragraphs: [
          "Usa una contraseña larga, como cuatro o cinco palabras sin relación entre sí. Evita cumpleaños, teléfonos y números de documentos de identidad, que son fáciles de adivinar.",
          "Envía la contraseña por una vía distinta a la del archivo. Si mandas el PDF por correo, di la contraseña por teléfono o en una app de mensajería. Guárdala en tu gestor de contraseñas, porque Paperwork no puede recuperar una contraseña olvidada.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Si partes de un documento de Word, Word también puede cifrar el PDF con una contraseña al guardarlo, en las opciones de PDF.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "En Vista Previa, elige Archivo > Exportar y haz clic en Permisos. Marca «Solicitar contraseña para abrir el documento», escribe las contraseñas y elige Aplicar y Guardar. Los pasos en el navegador solo necesitan una contraseña.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Guarda la contraseña en tu gestor de contraseñas antes de salir de la página.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Envía la copia que lleva «protected» en el nombre, no el original.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo impedir que otros impriman o copien?",
        answer:
          "Paperwork pone una contraseña para abrir el archivo. No tiene ajustes para restringir la impresión o la copia, que de todos modos algunos lectores de PDF ignoran.",
      },
      {
        question: "¿Cómo cambio la contraseña más adelante?",
        answer:
          "Abre el archivo protegido en «Proteger PDF», escribe la contraseña actual y pon una nueva. Las copias que ya enviaste conservan la antigua.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "Un PDF puede contar más de lo que muestran sus páginas, como quién lo escribió, cuándo y con qué aplicación. Bórralo antes de publicar un archivo o de enviarlo a alguien que no conoces.",
    steps: {
      title: "Quitar los metadatos en cualquier navegador",
      items: [
        "Abre «Quitar info oculta» y elige el archivo.",
        "Si el PDF tiene contraseña, escríbela.",
        "Elige «Quitar info oculta».",
        "Descarga la copia y comparte esa, no el original.",
      ],
    },
    sections: [
      {
        title: "Qué se quita y qué se queda",
        paragraphs: [
          "La copia no tiene propiedades del documento, metadatos XMP, marcadores, etiquetas, scripts ni archivos adjuntos. El contenido de las páginas, los enlaces y los campos de formulario se quedan.",
          "También se queda todo lo que se ve en las páginas, incluidos los nombres en encabezados y pies. Usa «Tachar PDF» para quitar texto. Revisa además el nombre del archivo, porque puede revelar un nombre o una fecha.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores en tu navegador. Para comprobar el resultado, abre la copia en un lector de PDF que muestre las propiedades del documento y busca un autor o un título.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Sigue los pasos anteriores en tu navegador. Para comprobar el resultado, abre la copia en Vista Previa y elige Herramientas > Mostrar inspector.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Comparte la copia que lleva «cleaned» en el nombre.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Comparte la copia que lleva «cleaned» en el nombre.",
        ],
      },
    ],
    faq: [
      {
        question: "¿La copia seguirá teniendo contraseña?",
        answer:
          "No. Aunque el original la tuviera, la copia se abre sin ella. Añade una nueva en «Proteger PDF» si la necesitas.",
      },
      {
        question: "¿Por qué conservar el original?",
        answer:
          "La copia pierde los marcadores y las etiquetas, que ayudan a los lectores de pantalla a seguir el documento. Una firma digital con certificado también puede dejar de ser válida.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Dibujar un recuadro negro sobre el texto muchas veces solo lo tapa. Las palabras pueden seguir en el archivo, donde cualquiera puede copiarlas. Tachar bien significa quitarlas.",
    steps: {
      title: "Tachar texto en cualquier navegador",
      items: [
        "Abre «Tachar PDF» y elige el archivo.",
        "Arrastra sobre el texto que quieras quitar y elige «Tachar texto seleccionado».",
        "Para no dejarte ninguna mención, busca un nombre o un número, o usa la búsqueda rápida de correos electrónicos, teléfonos y números de tarjeta.",
        "Activa «Quitar información oculta» para borrar también las propiedades del documento, los marcadores y los archivos adjuntos.",
        "Revisa todas las páginas y elige «Guardar PDF tachado».",
      ],
    },
    sections: [
      {
        title: "Comprueba el resultado antes de compartirlo",
        steps: [
          "Abre el archivo tachado, no el original.",
          "Pulsa Ctrl+F, o Comando+F en un Mac, y busca las palabras que quitaste.",
          "Selecciona el texto que rodea una barra negra, cópialo y pégalo en una nota. Las palabras quitadas no deberían aparecer.",
          "Busca los mismos datos en encabezados, pies de página, imágenes y en el nombre del archivo.",
        ],
      },
      {
        title: "Páginas escaneadas e imágenes",
        paragraphs: [
          "«Tachar PDF» funciona con texto real que se puede seleccionar. No puede quitar palabras que forman parte de una imagen, como un escaneo o la foto de un documento de identidad. En esos casos, tapa la zona de negro en un editor de imágenes, exporta una imagen sin capas y crea un PDF nuevo con ella.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. No uses el lápiz ni el resaltador de un lector de PDF para ocultar texto. Dibujan por encima y pueden dejar las palabras debajo.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Sigue los pasos anteriores en Safari u otro navegador. Un rectángulo negro hecho con una herramienta de formas solo tapa, así que no te fíes de él para ocultar texto.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. No ocultes texto con el lápiz de Marcación, aunque el trazo parezca opaco. En una pantalla pequeña es más fácil buscar que seleccionar el texto a mano.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Con documentos legales o médicos, haz la última revisión en una pantalla más grande, donde los descuidos se ven mejor.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Se puede deshacer el tachado?",
        answer:
          "En el archivo guardado no, porque el texto ya no está. Guarda el original en un lugar seguro por si lo necesitas.",
      },
      {
        question: "¿La longitud de la barra negra revela algo?",
        answer:
          "Puede dar una pista de lo larga que era una palabra. Si eso importa, tacha también parte del texto que la rodea.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Una marca de agua indica al lector qué tiene delante: un borrador, una copia confidencial o tu trabajo. Debe notarse fácilmente y dejar leer lo que hay debajo.",
    steps: {
      title: "Añadir una marca de agua en cualquier navegador",
      items: [
        "Abre «Marca de agua» y elige el PDF.",
        "Elige «Texto» y escribe lo que quieras, o «Imagen o logotipo» y selecciona un archivo.",
        "Si es texto, elige «Centrada» para poner una sola marca o «Repetida» para llenar la página.",
        "Ajusta su aspecto mientras miras la vista previa.",
        "Elige las páginas que quieres marcar y luego «Añadir marca de agua».",
      ],
    },
    sections: [
      {
        title: "Ajustes que no estorban la lectura",
        paragraphs: [
          "Mantén la opacidad lo bastante baja como para leer el documento a través de la marca y compruébalo en la página con más texto. El gris va bien en casi todos los documentos. El rojo destaca más para BORRADOR o ANULADO.",
          "Elige «Repetida» si quieres que sea más difícil recortarla. Elige «Centrada» para un aspecto más limpio. Para un logotipo, usa un PNG con fondo transparente y colócalo en una esquina.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Si tienes el documento de Word, también puedes añadir una marca de agua desde la pestaña Diseño de Word antes de guardarlo como PDF.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Sigue los pasos anteriores. En Vista Previa puedes añadir un cuadro de texto a una sola página, pero para poner la misma marca en todas son más rápidos los pasos en el navegador.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Guarda antes tu logotipo en Fotos o en la app Archivos para poder elegirlo cuando se te pida.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. La vista previa es pequeña en un teléfono, así que abre el PDF terminado y amplíalo antes de enviarlo.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puede alguien quitar la marca de agua?",
        answer:
          "Alguien decidido y con un programa de edición puede hacerlo. Una marca de agua disuade del mal uso e identifica el archivo, pero no lo protege. Añade una contraseña si necesitas controlar quién lo abre.",
      },
      {
        question: "¿Puedo poner el nombre de cada destinatario en su copia?",
        answer:
          "Sí, copia por copia. Añade una marca de agua con el primer nombre, descárgala y empieza otra vez desde el original con el siguiente.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Con números de página es más fácil hablar de un PDF largo y volver a ordenarlo después de imprimirlo. Añádelos al final, cuando el orden de las páginas sea definitivo.",
    steps: {
      title: "Numerar páginas en cualquier navegador",
      items: [
        "Abre «Números de página» y elige el PDF.",
        "Elige una posición, como «Abajo al centro».",
        "Define el formato. {n} es el número de página y {total} es el último número.",
        "Indica el primer número y el rango de páginas que quieres numerar.",
        "Elige «Añadir números de página» y revisa la primera y la última página.",
      ],
    },
    sections: [
      {
        title: "Formatos que puedes copiar",
        paragraphs: [
          "{n} te da 1, 2, 3.",
          "Página {n} de {total} te da Página 1 de 10.",
          "Anexo A-{n} te da Anexo A-1.",
        ],
      },
      {
        title: "Saltarse la portada",
        paragraphs: [
          "Escribe 2- como rango de páginas y empieza en 1. La portada queda limpia y la segunda página pasa a ser la 1. Si hay portada e índice, usa 3-.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Si tienes el documento de Word, añade allí los números con Insertar > Número de página y guárdalo de nuevo como PDF, así encajarán con el estilo del documento.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Sigue los pasos anteriores en Safari u otro navegador. Si el documento viene de Pages o Word, también puedes añadir los números allí y volver a exportarlo.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Las llaves de {n} están en la página de símbolos del teclado: toca 123 y luego #+=. O deja el formato que ya viene escrito.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Si un número cae encima del texto, cambia de posición o reduce el tamaño de la letra.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cómo numero varios PDF como un solo conjunto?",
        answer:
          "Únelos primero y numera después el archivo unido. Si quieres mantenerlos separados, empieza cada archivo por el número que sigue a la última página del anterior.",
      },
      {
        question: "¿Puedo quitar los números de página que añadí?",
        answer:
          "De la copia guardada, no. Tendrías que volver a la versión sin números, así que conserva el original.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Las imágenes de las páginas vienen bien para presentaciones, apps de mensajería y sitios web que no aceptan PDF. Elige el formato según lo que haya en la página.",
    steps: {
      title: "Convertir un PDF en imágenes en cualquier navegador",
      items: [
        "Abre «PDF a imágenes» y elige el archivo.",
        "Elige PNG para texto y gráficos, o JPG para fotos.",
        "Elige 72, 150 o 300 ppp.",
        "Escribe las páginas que necesitas o deja el campo vacío para convertirlas todas.",
        "Elige «Convertir en imágenes». Si son varias páginas, se descargan en un archivo ZIP.",
      ],
    },
    sections: [
      {
        title: "Qué ajustes usar",
        paragraphs: [
          "Para una presentación o un documento: PNG a 150 ppp. Para imprimir: PNG o JPG a 300 ppp. Para un chat o una vista previa pequeña: JPG a 72 o 150 ppp.",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. Para una sola página con calidad de pantalla, también puedes hacer una captura con Windows+Mayús+S, pero se verá borrosa al ampliarla o imprimirla.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa puede exportar como imagen: elige Archivo > Exportar y selecciona un tipo en el menú Formato. Usa los pasos en el navegador cuando quieras muchas páginas a la vez como archivos separados.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari. Si conviertes una sola página obtienes directamente una imagen, que puedes compartir desde la app Archivos. Varias páginas llegan en un ZIP, así que tócalo para descomprimirlo.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome. Si la página avisa de falta de memoria, convierte menos páginas cada vez o elige una resolución menor.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Por qué se ve borroso el texto?",
        answer:
          "La resolución es demasiado baja para el tamaño al que la muestras. Vuelve a convertir a 300 ppp en lugar de ampliar la imagen.",
      },
      {
        question: "¿Puedo volver a convertir las imágenes en un PDF?",
        answer:
          "Sí, con «Imágenes a PDF», pero el texto será parte de las imágenes y ya no se podrá seleccionar. Conserva el PDF original.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Un PDF es más fácil de enviar, imprimir y archivar que doce fotos sueltas. Así puedes crear uno con las páginas en el orden correcto.",
    steps: {
      title: "Crear un PDF con fotos en cualquier navegador",
      items: [
        "Abre «Imágenes a PDF» y elige tus fotos.",
        "Arrástralas para ordenarlas. Cada foto se convierte en una página.",
        "Elige A4 o Carta para imprimir, o «Igual que la imagen» para verlo en pantalla.",
        "Elige un margen y luego «Crear PDF».",
      ],
    },
    sections: [
      {
        title: "Prepara las fotos",
        paragraphs: [
          "Recorta y gira antes las fotos en la app de galería. Son unos segundos por foto y marcan la diferencia entre un montón de instantáneas y algo que parece escaneado.",
          "Si el PDF terminado es demasiado grande para enviarlo, elige «Continuar en…» y luego «Comprimir PDF».",
        ],
      },
      {
        title: "En Windows",
        paragraphs: [
          "Sigue los pasos anteriores. También puedes seleccionar las imágenes en el Explorador de archivos, imprimirlas y elegir Microsoft Print to PDF como impresora, pero controlas menos el orden y el diseño de página.",
        ],
      },
      {
        title: "En Mac",
        paragraphs: [
          "Vista Previa puede convertir una imagen: elige Archivo > Exportar y luego PDF en el menú Formato. Para juntar muchas fotos con un mismo tamaño de página, usa los pasos en el navegador.",
        ],
      },
      {
        title: "En iPhone y iPad",
        paragraphs: [
          "Sigue los pasos anteriores en Safari, que puede abrir las fotos HEIC que hace el iPhone. Si vas a fotografiar papeles, el escáner de documentos de la app Notas endereza las páginas por ti.",
        ],
      },
      {
        title: "En Android",
        paragraphs: [
          "Sigue los pasos anteriores en Chrome y elige las fotos de tu galería. Si tu teléfono guarda las fotos en HEIC, cambia la cámara a JPG o conviértelas antes.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Por qué no se abre mi foto HEIC?",
        answer:
          "Casi ningún navegador aparte de Safari puede leer HEIC. Abre «Imágenes a PDF» en Safari o guarda antes la foto como JPG.",
      },
      {
        question: "¿Puedo añadir más fotos después?",
        answer:
          "Sí. Crea un segundo PDF con las fotos nuevas y junta los dos con «Unir PDF».",
      },
    ],
  },
}
