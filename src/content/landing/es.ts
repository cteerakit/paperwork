import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Los portales de empleo, los formularios de visado y las webs de exámenes suelen limitar los archivos a 100 KB. Comprime aquí tu PDF, en tu propio dispositivo, y comprueba el nuevo tamaño antes de descargarlo.",
    steps: {
      title: "Cómo dejar un PDF por debajo de 100 KB",
      items: [
        "Elige tu PDF. Su tamaño actual aparece junto al nombre del archivo.",
        "Empieza con «Recomendada». Si el PDF es sobre todo texto, puede bastar.",
        "¿Sigue pasando de 100 KB? Elige «Personalizada», ajusta el lado más largo de la imagen a unos 800 px y la calidad a un 40 %, y vuelve a comprimir.",
        "Si el tamaño apenas cambia, elige «Fuerte», que convierte cada página en una imagen.",
        "Compara «Antes» y «Después», y descarga el archivo cuando baje de 100 KB.",
      ],
    },
    sections: [
      {
        title: "¿Es realista llegar a 100 KB con tu archivo?",
        paragraphs: [
          "El límite se aplica a todo el archivo, así que lo que más importa es el número de páginas. Una sola página puede usar los 100 KB, pero con diez páginas tocan a solo 10 KB cada una, muy poco para un escaneo.",
          "Unas pocas páginas de texto suelen caber. Un escaneo de una página suele caber con «Personalizada». Un documento escaneado largo no cabrá si quieres que se siga leyendo. Paperwork no puede ajustarse a un tamaño exacto, así que prueba una configuración, mira el resultado y ajusta.",
        ],
      },
      {
        title: "¿Sigue siendo demasiado grande?",
        paragraphs: [
          "Envía menos páginas. Usa «Extraer páginas de PDF» para quedarte solo con las que pide el formulario.",
          "Vuelve a escanear con un ajuste más bajo. En blanco y negro o escala de grises a 150 ppp, el archivo ocupa mucho menos que en color a 300 ppp.",
          "Si tienes el documento original, expórtalo de nuevo a PDF en lugar de escanear una copia impresa. El texto real ocupa mucho menos que una imagen de texto.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo comprimir un PDF a exactamente 100 KB?",
        answer:
          "A una cifra exacta, no. Los formularios solo exigen que el archivo no supere el límite, así que basta con quedar por debajo de 100 KB. Paperwork muestra el tamaño antes de que lo descargues.",
      },
      {
        question: "¿Se seguirá leyendo mi documento?",
        answer:
          "Abre el resultado y amplía el texto más pequeño antes de enviarlo. Si se ve borroso, aumenta el tamaño de imagen en «Personalizada» o envía menos páginas.",
      },
      {
        question:
          "¿Es seguro comprimir aquí un documento de identidad o un certificado?",
        answer:
          "Tu archivo se procesa en el navegador y no se sube a Paperwork. Solo sale de tu dispositivo cuando lo envías a la web que te lo pidió.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "El límite de 1 MB es habitual en formularios de solicitud y portales de empresa. La mayoría de los informes y escaneos cortos pueden llegar a ese tamaño sin que cueste leerlos.",
    steps: {
      title: "Cómo dejar un PDF por debajo de 1 MB",
      items: [
        "Elige el PDF que quieres reducir.",
        "Deja seleccionada «Recomendada» y elige «Comprimir». Las fotos se reducen y el texto sigue siendo seleccionable.",
        "Mira el tamaño en «Después». Si todavía pasa de 1 MB, elige «Personalizada» y baja el lado más largo de la imagen a unos 1000 px.",
        "Usa «Fuerte» como último paso, si no necesitas seleccionar ni buscar el texto.",
        "Descarga el PDF reducido.",
      ],
    },
    sections: [
      {
        title: "Por qué un PDF ocupa más de 1 MB",
        paragraphs: [
          "Casi siempre es por las imágenes. Una sola foto del móvil puede ocupar varios megabytes, mientras que una página de texto suele ocupar unas decenas de kilobytes. Las fuentes incrustadas suman un poco más.",
          "Por eso un informe de texto de 40 páginas puede estar ya por debajo de 1 MB y un escaneo de 3 páginas pasar de 10 MB, y por eso es el escaneo el que se reduce bien.",
        ],
      },
      {
        title: "Mantén el texto seleccionable",
        paragraphs: [
          "«Ligera», «Recomendada» y «Personalizada» solo tocan las imágenes y los datos sin usar, así que puedes seguir seleccionando, buscando y copiando texto. «Fuerte» sustituye cada página por una imagen. Evítala en los currículums, porque los sistemas que los leen necesitan texto real.",
          "«Recomendada» y «Personalizada» actúan sobre fotos guardadas como JPEG. Si un escaneo se guardó en otro formato, puede que apenas cambie, y entonces la opción que funciona es «Fuerte».",
        ],
      },
    ],
    faq: [
      {
        question: "¿Cuántas páginas caben en 1 MB?",
        answer:
          "Depende del contenido. Pueden caber decenas de páginas de texto, mientras que las escaneadas pueden ocupar de 100 a 300 KB cada una, así que calcula entre tres y diez.",
      },
      {
        question: "¿Por qué mi PDF no se ha reducido?",
        answer:
          "Puede que ya esté optimizado, o que su tamaño se deba a las fuentes y los gráficos y no a las fotos. Prueba con «Fuerte» o divide el documento en partes.",
      },
      {
        question: "¿Al comprimir se añade una marca de agua?",
        answer:
          "No. Paperwork no añade marcas de agua ni logotipos a tus archivos.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Cuando un correo te llega devuelto porque el adjunto es demasiado grande, lo normal es que el PDF contenga fotos o escaneos con mucha más resolución de la necesaria para verlos en pantalla.",
    steps: {
      title: "Cómo reducir un PDF para enviarlo por correo",
      items: [
        "Elige el PDF que es demasiado grande para enviarlo.",
        "Deja seleccionada «Recomendada» y elige «Comprimir».",
        "Compara el tamaño de antes y después. Intenta quedar bastante por debajo del límite, no justo al borde.",
        "Descarga el PDF reducido y adjúntalo a tu correo.",
      ],
    },
    sections: [
      {
        title: "¿A qué tamaño deberías llegar?",
        paragraphs: [
          "Muchos servicios de correo aceptan adjuntos de unos 20 a 25 MB, pero los servidores de empresa suelen ser más estrictos, y el límite del destinatario cuenta tanto como el tuyo.",
          "Además, los adjuntos crecen alrededor de un tercio al codificarse para el correo, así que un PDF de 18 MB ocupa unos 24 MB. Menos de 10 MB es un objetivo seguro, y menos de 5 MB lo agradecerá quien lo lea en el móvil.",
        ],
      },
      {
        title: "Si sigue siendo demasiado grande",
        paragraphs: [
          "Usa «Dividir PDF» para enviar el documento en dos o tres correos, o solo las páginas que importan.",
          "También puedes compartir un enlace desde una nube. Si el documento es confidencial, ponle antes una contraseña con «Proteger PDF» y envíala por separado.",
        ],
      },
    ],
    faq: [
      {
        question: "¿El PDF se seguirá imprimiendo bien?",
        answer:
          "«Recomendada» conserva las imágenes con hasta 1600 píxeles en el lado más largo, suficiente para imprimir en la oficina. Si es un folleto o tiene fotos grandes, envía el original mediante un enlace.",
      },
      {
        question: "¿Puedo comprimir el PDF en un ZIP?",
        answer:
          "Rara vez ayuda. El contenido de un PDF normalmente ya está comprimido, así que el ZIP acaba ocupando casi lo mismo.",
      },
      {
        question: "¿Puedo hacerlo en el móvil?",
        answer:
          "Sí. Abre esta página en el navegador del móvil, elige el PDF entre tus archivos, comprímelo y adjunta la copia descargada.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Muchas webs para unir PDF copian antes tus archivos a un servidor. Esta funciona dentro de tu navegador, así que tus documentos se quedan donde están.",
    steps: {
      title: "Cómo unir PDF en tu propio dispositivo",
      items: [
        "Elige dos o más PDF, o suéltalos en la página.",
        "Arrastra los archivos para ponerlos en el orden que quieras.",
        "Para usar solo una parte de un archivo, escribe sus páginas, por ejemplo 1-3, 5.",
        "Elige «Unir PDF». El archivo combinado se descarga al momento.",
      ],
    },
    sections: [
      {
        title: "¿Cómo puede una web unir archivos sin subirlos?",
        paragraphs: [
          "Al abrir esta página, tu navegador descarga el código que une los PDF. Cuando eliges archivos, ese código los lee del disco a la memoria del navegador, crea allí el nuevo PDF y lo guarda en tu dispositivo.",
          "La política de seguridad de Paperwork también indica al navegador a qué direcciones puede conectarse el código de la página: el propio Paperwork y el contador de visitas sin cookies de Cloudflare. Tus documentos no se envían a ninguno de los dos.",
        ],
      },
      {
        title: "Compruébalo tú mismo",
        steps: [
          "Abre esta página y espera a que termine de cargarse.",
          "Desactiva el wifi o activa el modo avión.",
          "Une dos PDF. Funciona, porque no interviene ningún servidor.",
        ],
      },
      {
        title: "Cuándo es importante",
        paragraphs: [
          "Los contratos, nóminas, historiales médicos, extractos bancarios y archivos de clientes pueden estar sujetos a normas de confidencialidad que no permiten enviarlos a un servicio externo. Trabajar en tu dispositivo evita ese problema. Si en tu trabajo hay una política al respecto, consúltala antes.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Hay un límite de PDF que puedo unir?",
        answer:
          "Paperwork no pone ninguno. El límite real es la memoria de tu dispositivo, así que con archivos muy grandes un móvil tendrá problemas antes que un ordenador.",
      },
      {
        question: "¿Paperwork ve los nombres de mis archivos?",
        answer:
          "No. Paperwork cuenta que se ha hecho una unión, con el idioma y el país, pero nunca los nombres ni el contenido de los archivos. La página «Privacidad» detalla todo lo que se cuenta.",
      },
      {
        question: "¿Puedo ver el código fuente?",
        answer:
          "Sí. El código de Paperwork es público en GitHub, con un enlace al pie de cada página.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "Te han enviado un formulario para que lo firmes y lo devuelvas. Para eso no deberías necesitar una cuenta, una prueba gratuita ni una impresora.",
    steps: {
      title: "Cómo firmar un PDF sin cuenta",
      items: [
        "Elige el PDF que tienes que firmar.",
        "Dibuja tu firma, escribe tu nombre o sube una imagen de tu firma.",
        "Elige «Colocar en la página», arrastra la firma a su sitio y ajusta el tamaño.",
        "Ve a cualquier otra página que necesite firma o iniciales y colócala de nuevo.",
        "Elige «Guardar» para descargar el PDF firmado y envíalo de vuelta.",
      ],
    },
    sections: [
      {
        title: "Qué significa aquí «gratis»",
        paragraphs: [
          "No hay límite de firmas, ni marca de agua, ni un último paso que te pida un correo o una tarjeta. Paperwork no tiene cuentas ni plan de pago.",
          "Tu documento y tu firma se quedan en tu dispositivo. Las firmas que guardas para la próxima vez se almacenan en tu navegador, y puedes borrarlas en la página «Privacidad».",
        ],
      },
      {
        title: "Cuándo necesitas otra cosa",
        paragraphs: [
          "Paperwork coloca una firma visible en la página. No verifica quién ha firmado, no guarda un registro de auditoría ni recoge firmas de otras personas.",
          "Eso basta para muchos formularios del día a día, pero las normas cambian según el país y el documento. Si la otra parte pide una firma digital, cualificada o con certificado, usa un servicio de firma que la ofrezca.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo rellenar también la fecha y mi nombre?",
        answer:
          "Sí. Después de firmar, elige «Continuar en…» y luego «Anotar» para escribir texto en cualquier parte de la página. También puedes hacerlo en el orden inverso.",
      },
      {
        question: "¿Cómo consigo que la firma dibujada quede mejor?",
        answer:
          "Dibújala en un móvil o una tableta con el dedo o un lápiz óptico en lugar del ratón. O firma en papel blanco, haz una foto, quita el fondo y súbela como PNG.",
      },
      {
        question: "¿Alguien puede mover mi firma después de guardar?",
        answer:
          "La firma pasa a formar parte de la página en lugar de ser una anotación suelta. Aun así, como con cualquier firma visible, alguien con un programa de edición de PDF podría alterar el archivo.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Convierte recibos, deberes, fotos de documentos de identidad o un montón de escaneos en un único PDF ordenado que cualquiera puede abrir e imprimir.",
    steps: {
      title: "Cómo convertir JPG a PDF",
      items: [
        "Elige una o varias imágenes JPG, o suéltalas en la página.",
        "Arrástralas para ordenarlas. Cada imagen será una página.",
        "Elige un tamaño de página: A4, Carta o el mismo que cada imagen.",
        "Ajusta el margen y elige «Crear PDF» para descargarlo.",
      ],
    },
    sections: [
      {
        title: "Qué tamaño de página elegir",
        paragraphs: [
          "Elige A4 o Carta para todo lo que se vaya a imprimir o archivar con otros documentos. Las fotos horizontales van en una página horizontal, así que no se recorta nada.",
          "Elige «Igual que la imagen» para capturas de pantalla, ilustraciones o fotos que solo se verán en pantalla. Sin margen, la imagen ocupa toda la página.",
        ],
      },
      {
        title: "Consigue un mejor resultado con fotos del móvil",
        paragraphs: [
          "Fotografía los documentos justo desde arriba, con luz uniforme y el papel llenando el encuadre. Recorta cada foto en tu app de galería antes de convertirla.",
          "Las fotos de un móvil moderno generan PDF grandes. Cuando el PDF esté listo, elige «Continuar en…» y luego «Comprimir PDF» para reducirlo.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Funciona con PNG, WebP o HEIC?",
        answer:
          "PNG y WebP funcionan en todos los navegadores modernos, y puedes mezclarlos con JPG. Las fotos HEIC de un iPhone se abren en Safari. En otros navegadores, conviértelas antes a JPG.",
      },
      {
        question: "¿Cuántas imágenes puedo combinar?",
        answer:
          "Paperwork no pone límite. Si tu dispositivo va lento con muchas fotos grandes, crea dos PDF y júntalos con «Unir PDF».",
      },
      {
        question: "¿Puedo añadir imágenes a un PDF que ya tengo?",
        answer:
          "Sí. Convierte aquí las imágenes y luego usa «Unir PDF» para añadirlas antes o después de tu documento, u «Organizar páginas» para insertarlas en medio.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "El formato PNG mantiene nítidos el texto, los gráficos y los dibujos de línea, por eso es ideal para presentaciones, webs y documentación.",
    steps: {
      title: "Cómo convertir PDF a PNG",
      items: [
        "Elige el PDF que quieres convertir.",
        "Deja seleccionado PNG y elige una resolución: 72, 150 o 300 ppp.",
        "Escribe las páginas que necesitas, por ejemplo 1-3, 5, o deja el campo vacío para convertirlas todas.",
        "Elige «Convertir en imágenes». Una sola página se descarga como PNG; varias, como archivo ZIP.",
      ],
    },
    sections: [
      {
        title: "Elige una resolución",
        paragraphs: [
          "Una página A4 mide unos 595 × 842 píxeles a 72 ppp, 1240 × 1754 a 150 ppp y 2480 × 3508 a 300 ppp. Paperwork muestra el tamaño para tu documento antes de convertirlo.",
          "Usa 150 ppp para presentaciones y documentos, y 300 ppp para imprimir o recortar un detalle. 72 ppp bastan para vistas previas pequeñas.",
        ],
      },
      {
        title: "¿PNG o JPG?",
        paragraphs: [
          "PNG no pierde calidad, así que los bordes y el texto pequeño quedan limpios, pero una página llena de fotos genera un archivo grande. JPG ocupa mucho menos con fotos y suaviza un poco los bordes nítidos. Puedes cambiar a JPG más arriba y ajustar su calidad.",
        ],
      },
    ],
    faq: [
      {
        question: "¿El PNG tendrá el fondo transparente?",
        answer:
          "No. Las páginas se dibujan sobre blanco, tal como se ven en un lector de PDF.",
      },
      {
        question: "¿Puedo sacar solo una imagen del PDF?",
        answer:
          "Esta herramienta convierte páginas completas. Exporta la página a 300 ppp y recorta la imagen en cualquier editor.",
      },
      {
        question: "¿Se sube mi PDF para convertirlo?",
        answer:
          "No. Tu navegador dibuja las páginas y guarda las imágenes en tu dispositivo.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Haz anotaciones en un PDF sin darle una copia a nadie. Añade texto, resaltados, imágenes, formas y comentarios aquí arriba y guarda el resultado en tu dispositivo.",
    steps: {
      title: "Cómo editar un PDF en privado",
      items: [
        "Elige un PDF. Se abre en tu navegador y no se sube.",
        "Elige una herramienta, como «Texto», «Resaltar», «Imagen» o «Nota adhesiva», y añádela a la página.",
        "Selecciona cualquier cosa que hayas añadido para moverla, cambiar su tamaño o su estilo.",
        "Elige «Guardar» para descargar el PDF editado. El original no cambia.",
      ],
    },
    sections: [
      {
        title: "Qué puedes editar y qué no",
        paragraphs: [
          "Puedes añadir elementos a una página: texto en muchos alfabetos, resaltados, dibujos, formas, imágenes, firmas y comentarios. Con las demás herramientas puedes reordenar o eliminar páginas, añadir números de página y tachar texto de forma permanente.",
          "No puedes reescribir las frases que ya están en el PDF. Para corregir una errata del texto original, modifica el documento de origen y expórtalo de nuevo, o usa un editor de PDF completo instalado en tu ordenador.",
        ],
      },
      {
        title: "Qué significa aquí «privado»",
        paragraphs: [
          "Tu PDF se abre, se edita y se guarda con código que se ejecuta en tu navegador. No hay cuenta ni almacenamiento en la nube. Paperwork cuenta datos básicos de uso, como que se ha abierto una herramienta, sin cookies, nombres de archivo ni contenido.",
          "Para que no pierdas tu trabajo, las anotaciones sin guardar se conservan en tu navegador durante 7 días. En un ordenador compartido, usa una ventana privada o bórralas en la página «Privacidad» cuando termines.",
        ],
      },
      {
        title: "Pruébalo sin internet",
        paragraphs: [
          "Carga esta página, desconéctate y luego abre y edita un PDF. Un editor que dependiera de un servidor dejaría de funcionar. Este no.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Puedo ocultar texto dibujando un recuadro negro encima?",
        answer:
          "No. El recuadro solo tapa el texto, que se puede seguir copiando por debajo. Usa «Tachar PDF», que elimina el texto del archivo.",
      },
      {
        question: "¿El PDF editado contiene información oculta sobre mí?",
        answer:
          "Los PDF pueden incluir propiedades como el nombre del autor. Para compartir una copia limpia, usa «Quitar info oculta».",
      },
      {
        question: "¿Tengo que instalar algo?",
        answer:
          "No. Funciona en un navegador moderno en ordenador, tableta o móvil. Puedes instalarlo como app si lo quieres en su propia ventana.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Aviones, trenes, el wifi del hotel u oficinas con la red restringida: Paperwork sigue funcionando sin conexión, porque es tu dispositivo el que hace el trabajo.",
    steps: {
      title: "Cómo preparar Paperwork para usarlo sin conexión",
      items: [
        "Abre paperwork.tools en tu navegador mientras tienes conexión.",
        "Déjalo abierto un minuto para que terminen de descargarse las herramientas y las fuentes.",
        "Instálalo si quieres tener un icono de app. Este paso es opcional.",
        "Activa el modo avión y prueba una herramienta, para saber que todo está listo antes de viajar.",
      ],
    },
    sections: [
      {
        title: "Instálalo como app",
        paragraphs: [
          "Windows, Linux y ChromeOS: en Chrome o Edge, usa el icono de instalación de la barra de direcciones o la opción de instalar del menú del navegador.",
          "Mac: en Safari, elige Archivo > Añadir al Dock. Chrome y Edge también permiten instalarlo.",
          "iPhone y iPad: en Safari, toca «Compartir» y luego «Añadir a pantalla de inicio».",
          "Android: en Chrome, abre el menú y elige la opción de instalar o de añadir a la pantalla de inicio.",
        ],
      },
      {
        title: "Qué funciona sin conexión",
        paragraphs: [
          "Todas las herramientas PDF: unir, dividir, comprimir, firmar, anotar, organizar, girar, proteger, desbloquear, tachar, poner marcas de agua, numerar páginas y convertir a imágenes y desde ellas.",
          "Hay una excepción que conviene prever. Las fuentes para añadir texto en chino, japonés y coreano son grandes, así que se descargan la primera vez que las usas. Usa cada una una vez mientras tengas conexión. El formulario de comentarios también la necesita.",
        ],
      },
      {
        title: "Por qué no es una gran descarga",
        paragraphs: [
          "Paperwork es una aplicación web que tu navegador guarda en tu dispositivo. No hay que ejecutar ningún instalador ni, por lo general, pedir permisos de administrador. Se actualiza sola la próxima vez que te conectes.",
        ],
      },
    ],
    faq: [
      {
        question: "¿Seguirá disponible sin conexión?",
        answer:
          "Sí, hasta que borres los datos del sitio en tu navegador. Los navegadores también pueden eliminar los datos de sitios que llevas mucho tiempo sin usar, así que ábrelo una vez antes de un viaje.",
      },
      {
        question: "¿Funciona sin conexión en una ventana privada?",
        answer:
          "Solo mientras esa ventana siga abierta. Las ventanas privadas borran los datos guardados al cerrarlas, así que usa una ventana normal o instala la app.",
      },
      {
        question: "¿La versión sin conexión está limitada?",
        answer: "No. Es la misma app con las mismas herramientas, y es gratis.",
      },
    ],
  },
}
