import type { ArticleBody } from "../articles.ts"

export const LANDING: Record<string, ArticleBody> = {
  "/compress-pdf-to-100kb": {
    intro:
      "Sites de vagas, formulários de visto e páginas de inscrição em provas costumam limitar os arquivos a 100 KB. Comprima seu PDF aqui, no seu próprio dispositivo, e confira o novo tamanho antes de baixar.",
    steps: {
      title: "Como deixar um PDF com menos de 100 KB",
      items: [
        "Escolha o PDF. O tamanho atual aparece ao lado do nome do arquivo.",
        "Comece com “Recomendado”. Se o PDF tiver principalmente texto, isso pode bastar.",
        "Ainda passa de 100 KB? Escolha “Personalizado”, defina o maior lado da imagem em cerca de 800 px e a qualidade em cerca de 40%, e comprima de novo.",
        "Se o tamanho quase não mudar, escolha “Forte”, que transforma cada página em uma imagem.",
        "Compare “Antes” e “Depois” e baixe quando o resultado ficar abaixo de 100 KB.",
      ],
    },
    sections: [
      {
        title: "Dá para chegar a 100 KB com o seu arquivo?",
        paragraphs: [
          "O limite vale para o arquivo inteiro, então o número de páginas é o que mais pesa. Uma única página pode usar os 100 KB, mas com dez páginas sobram só 10 KB para cada uma, o que é muito pouco para uma digitalização.",
          "Algumas páginas só de texto costumam caber. Uma digitalização de uma página costuma caber com “Personalizado”. Um documento digitalizado longo não vai caber e continuar legível. O Paperwork não consegue mirar um tamanho exato, então teste um ajuste, veja o resultado e corrija.",
        ],
      },
      {
        title: "Ainda está grande demais?",
        paragraphs: [
          "Envie menos páginas. Use “Extrair páginas de PDF” para manter só as que o formulário pede.",
          "Digitalize de novo com um ajuste menor. Em preto e branco ou tons de cinza a 150 dpi, o arquivo fica bem menor do que colorido a 300 dpi.",
          "Se você tem o documento original, exporte-o de novo para PDF em vez de digitalizar a versão impressa. Texto de verdade ocupa muito menos espaço do que uma imagem de texto.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso comprimir um PDF para exatamente 100 KB?",
        answer:
          "Para um número exato, não. Os formulários só exigem que o arquivo fique dentro do limite, então basta ficar abaixo de 100 KB. O Paperwork mostra o tamanho antes de você baixar.",
      },
      {
        question: "Meu documento vai continuar legível?",
        answer:
          "Abra o resultado e amplie o menor texto antes de enviar. Se estiver borrado, aumente o tamanho da imagem em “Personalizado” ou envie menos páginas.",
      },
      {
        question:
          "É seguro comprimir um documento de identidade ou certificado aqui?",
        answer:
          "Seu arquivo é processado no navegador e não é enviado ao Paperwork. Ele só sai do seu dispositivo quando você o envia ao site que pediu.",
      },
    ],
  },
  "/compress-pdf-to-1mb": {
    intro:
      "O limite de 1 MB é comum em formulários de inscrição e portais de empresas. A maioria dos relatórios e das digitalizações curtas chega lá sem ficar difícil de ler.",
    steps: {
      title: "Como deixar um PDF com menos de 1 MB",
      items: [
        "Escolha o PDF que você quer reduzir.",
        "Mantenha “Recomendado” selecionado e escolha “Comprimir”. As fotos são reduzidas e o texto continua selecionável.",
        "Confira o tamanho em “Depois”. Se ainda passar de 1 MB, escolha “Personalizado” e diminua o maior lado da imagem para cerca de 1.000 px.",
        "Use “Forte” como último recurso, se você não precisar selecionar nem pesquisar o texto.",
        "Baixe o PDF menor.",
      ],
    },
    sections: [
      {
        title: "O que deixa um PDF maior que 1 MB",
        paragraphs: [
          "Quase sempre são as imagens. Uma única foto de celular pode ter vários megabytes, enquanto uma página de texto costuma ter algumas dezenas de kilobytes. As fontes incorporadas somam mais um pouco.",
          "Por isso um relatório de texto de 40 páginas pode já ter menos de 1 MB enquanto uma digitalização de 3 páginas passa de 10 MB, e por isso é a digitalização que diminui bem.",
        ],
      },
      {
        title: "Mantenha o texto selecionável",
        paragraphs: [
          "“Leve”, “Recomendado” e “Personalizado” só mexem nas imagens e em dados não usados, então você ainda pode selecionar, pesquisar e copiar o texto. “Forte” troca cada página por uma imagem. Evite usá-lo em currículos, já que os sistemas que os leem precisam de texto de verdade.",
          "“Recomendado” e “Personalizado” funcionam com fotos armazenadas em JPEG. Se a digitalização foi salva em outro formato, pode mudar pouco, e “Forte” é a opção que resolve.",
        ],
      },
    ],
    faq: [
      {
        question: "Quantas páginas cabem em 1 MB?",
        answer:
          "Depende do conteúdo. Podem caber dezenas de páginas de texto, enquanto páginas digitalizadas podem ocupar de 100 a 300 KB cada, então conte com algo entre três e dez.",
      },
      {
        question: "Por que meu PDF não ficou menor?",
        answer:
          "Ele pode já estar otimizado, ou o tamanho pode vir de fontes e gráficos em vez de fotos. Tente “Forte” ou divida o documento em partes.",
      },
      {
        question: "A compressão adiciona marca-d’água?",
        answer:
          "Não. O Paperwork não adiciona marcas-d’água nem logotipos aos seus arquivos.",
      },
    ],
  },
  "/compress-pdf-for-email": {
    intro:
      "Quando um e-mail volta porque o anexo é grande demais, normalmente o PDF tem fotos ou digitalizações com resolução muito maior do que o necessário para ver na tela.",
    steps: {
      title: "Como deixar um PDF pequeno o bastante para o e-mail",
      items: [
        "Escolha o PDF que está grande demais para enviar.",
        "Mantenha “Recomendado” selecionado e escolha “Comprimir”.",
        "Compare o tamanho antes e depois. Tente ficar bem abaixo do limite, não só no limite.",
        "Baixe o PDF menor e anexe ao seu e-mail.",
      ],
    },
    sections: [
      {
        title: "Que tamanho você deve buscar?",
        paragraphs: [
          "Muitos serviços de e-mail aceitam anexos de cerca de 20 a 25 MB, mas os servidores de empresas costumam ser mais rígidos, e o limite de quem recebe conta tanto quanto o seu.",
          "Os anexos também crescem cerca de um terço ao serem codificados para e-mail, então um PDF de 18 MB ocupa uns 24 MB. Menos de 10 MB é uma meta segura, e menos de 5 MB facilita para quem lê no celular.",
        ],
      },
      {
        title: "Se ainda estiver grande demais",
        paragraphs: [
          "Use “Dividir PDF” para enviar o documento em dois ou três e-mails, ou só as páginas que importam.",
          "Você também pode compartilhar um link da nuvem. Se o documento for confidencial, coloque antes uma senha em “Proteger PDF” e envie a senha separadamente.",
        ],
      },
    ],
    faq: [
      {
        question: "O PDF ainda vai ficar bom impresso?",
        answer:
          "“Recomendado” mantém as imagens com até 1.600 pixels no maior lado, o que é suficiente para impressão de escritório. Para um folheto ou fotos grandes, envie o original por um link.",
      },
      {
        question: "Posso compactar o PDF em ZIP?",
        answer:
          "Raramente ajuda. O conteúdo de um PDF normalmente já está comprimido, então o arquivo ZIP fica quase do mesmo tamanho.",
      },
      {
        question: "Posso fazer isso no celular?",
        answer:
          "Sim. Abra esta página no navegador do celular, escolha o PDF nos seus arquivos, comprima e anexe a cópia baixada.",
      },
    ],
  },
  "/merge-pdf-without-uploading": {
    intro:
      "Muitos sites de juntar PDF copiam primeiro seus arquivos para um servidor. Este funciona dentro do seu navegador, então seus documentos ficam onde estão.",
    steps: {
      title: "Como juntar PDFs no seu próprio dispositivo",
      items: [
        "Escolha dois ou mais PDFs, ou solte-os na página.",
        "Arraste os arquivos para a ordem que quiser.",
        "Para usar só parte de um arquivo, digite as páginas, por exemplo 1-3, 5.",
        "Escolha “Juntar PDFs”. O arquivo combinado é baixado na hora.",
      ],
    },
    sections: [
      {
        title: "Como um site consegue juntar arquivos sem fazer upload?",
        paragraphs: [
          "Quando você abre esta página, seu navegador baixa o código que junta PDFs. Quando você escolhe os arquivos, esse código os lê do disco para a memória do navegador, monta ali o novo PDF e o salva de volta no seu dispositivo.",
          "A política de segurança do Paperwork também informa ao navegador a quais endereços o código da página pode se conectar: o próprio Paperwork e o contador de visitas sem cookies da Cloudflare. Seus documentos não são enviados a nenhum dos dois.",
        ],
      },
      {
        title: "Confira você mesmo",
        steps: [
          "Abra esta página e espere terminar de carregar.",
          "Desligue o Wi-Fi ou ative o modo avião.",
          "Junte dois PDFs. Funciona, porque não há servidor envolvido.",
        ],
      },
      {
        title: "Quando isso importa",
        paragraphs: [
          "Contratos, holerites, prontuários médicos, extratos bancários e arquivos de clientes podem estar sujeitos a regras de confidencialidade que não permitem enviá-los a um serviço externo. Fazer o trabalho no seu dispositivo evita essa questão. Se a sua empresa tem uma política sobre isso, consulte-a antes.",
        ],
      },
    ],
    faq: [
      {
        question: "Existe um limite de PDFs que posso juntar?",
        answer:
          "O Paperwork não define nenhum. O limite prático é a memória do seu dispositivo, então um celular terá dificuldade com arquivos muito grandes antes de um computador.",
      },
      {
        question: "O Paperwork vê os nomes dos meus arquivos?",
        answer:
          "Não. O Paperwork conta que uma junção aconteceu, com o idioma e o país, mas nunca os nomes nem o conteúdo dos arquivos. A página “Privacidade” lista tudo o que é contado.",
      },
      {
        question: "Posso ver o código-fonte?",
        answer:
          "Sim. O código do Paperwork é público no GitHub, com link no rodapé de todas as páginas.",
      },
    ],
  },
  "/sign-pdf-free-no-account": {
    intro:
      "Alguém mandou um formulário para você assinar e devolver. Para isso, você não deveria precisar de conta, período de teste nem impressora.",
    steps: {
      title: "Como assinar um PDF sem conta",
      items: [
        "Escolha o PDF que você precisa assinar.",
        "Desenhe sua assinatura, digite seu nome ou envie uma imagem da assinatura.",
        "Escolha “Colocar na página”, arraste a assinatura para o lugar certo e ajuste o tamanho.",
        "Vá para qualquer outra página que precise de assinatura ou rubrica e coloque de novo.",
        "Escolha “Salvar” para baixar o PDF assinado e envie-o de volta.",
      ],
    },
    sections: [
      {
        title: "O que “grátis” significa aqui",
        paragraphs: [
          "Não há limite de assinaturas, marca-d’água nem uma etapa final pedindo e-mail ou cartão. O Paperwork não tem contas nem plano pago.",
          "Seu documento e sua assinatura ficam no seu dispositivo. As assinaturas que você salva para a próxima vez ficam no navegador, e você pode apagá-las na página “Privacidade”.",
        ],
      },
      {
        title: "Quando você precisa de outra coisa",
        paragraphs: [
          "O Paperwork coloca uma assinatura visível na página. Ele não verifica quem assinou, não registra uma trilha de auditoria nem coleta assinaturas de outras pessoas.",
          "Isso basta para muitos formulários do dia a dia, mas as regras variam conforme o país e o documento. Se a outra parte pedir uma assinatura digital, qualificada ou com certificado, use um serviço de assinatura que a ofereça.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso preencher também a data e meu nome?",
        answer:
          "Sim. Depois de assinar, escolha “Continuar em…” e depois “Anotar” para digitar texto em qualquer lugar da página. Você também pode fazer na ordem inversa.",
      },
      {
        question: "Como deixar a assinatura desenhada mais bonita?",
        answer:
          "Desenhe em um celular ou tablet com o dedo ou uma caneta, em vez do mouse. Ou assine em papel branco, tire uma foto, remova o fundo e envie como PNG.",
      },
      {
        question: "Alguém pode mover minha assinatura depois que eu salvar?",
        answer:
          "A assinatura passa a fazer parte da página, em vez de ser uma anotação solta. Mesmo assim, como acontece com qualquer assinatura visível, alguém com um programa de edição de PDF ainda poderia alterar o arquivo.",
      },
    ],
  },
  "/jpg-to-pdf": {
    intro:
      "Transforme recibos, lições de casa, fotos de documentos ou uma pilha de digitalizações em um único PDF organizado que qualquer pessoa pode abrir e imprimir.",
    steps: {
      title: "Como converter JPG em PDF",
      items: [
        "Escolha uma ou mais imagens JPG, ou solte-as na página.",
        "Arraste para colocar em ordem. Cada imagem vira uma página.",
        "Escolha um tamanho de página: A4, Carta ou o mesmo de cada imagem.",
        "Defina a margem e escolha “Criar PDF” para baixar.",
      ],
    },
    sections: [
      {
        title: "Que tamanho de página escolher",
        paragraphs: [
          "Escolha A4 ou Carta para tudo o que será impresso ou arquivado com outros documentos. Fotos na horizontal ganham uma página na horizontal, então nada é cortado.",
          "Escolha “Igual à imagem” para capturas de tela, ilustrações ou fotos que só serão vistas na tela. Sem margem, a imagem preenche a página.",
        ],
      },
      {
        title: "Consiga um resultado melhor com fotos do celular",
        paragraphs: [
          "Fotografe os documentos bem de cima, com luz uniforme e o papel preenchendo o quadro. Recorte cada foto no app de galeria antes de converter.",
          "Fotos de um celular moderno geram PDFs grandes. Quando o PDF estiver pronto, escolha “Continuar em…” e depois “Comprimir PDF” para reduzi-lo.",
        ],
      },
    ],
    faq: [
      {
        question: "Funciona com PNG, WebP ou HEIC?",
        answer:
          "PNG e WebP funcionam em todos os navegadores modernos, e você pode misturá-los com JPGs. Fotos HEIC de um iPhone abrem no Safari. Em outros navegadores, converta-as antes para JPG.",
      },
      {
        question: "Quantas imagens posso juntar?",
        answer:
          "O Paperwork não define um limite. Se o dispositivo ficar lento com muitas fotos grandes, crie dois PDFs e una-os com “Juntar PDF”.",
      },
      {
        question: "Posso adicionar imagens a um PDF que já tenho?",
        answer:
          "Sim. Converta as imagens aqui e use “Juntar PDF” para colocá-las antes ou depois do documento, ou “Organizar páginas” para inseri-las no meio.",
      },
    ],
  },
  "/pdf-to-png": {
    intro:
      "O PNG mantém textos, gráficos e desenhos de linha nítidos, por isso é a escolha certa para apresentações, sites e documentação.",
    steps: {
      title: "Como converter PDF em PNG",
      items: [
        "Escolha o PDF que você quer converter.",
        "Mantenha PNG selecionado e escolha uma resolução: 72, 150 ou 300 dpi.",
        "Digite as páginas de que precisa, por exemplo 1-3, 5, ou deixe o campo vazio para converter todas.",
        "Escolha “Converter em imagens”. Uma página é baixada como PNG; várias, como arquivo ZIP.",
      ],
    },
    sections: [
      {
        title: "Escolha uma resolução",
        paragraphs: [
          "Uma página A4 tem cerca de 595 × 842 pixels a 72 dpi, 1.240 × 1.754 a 150 dpi e 2.480 × 3.508 a 300 dpi. O Paperwork mostra o tamanho para o seu documento antes da conversão.",
          "Use 150 dpi para apresentações e documentos, e 300 dpi para imprimir ou recortar um detalhe. 72 dpi bastam para prévias pequenas.",
        ],
      },
      {
        title: "PNG ou JPG?",
        paragraphs: [
          "O PNG não perde qualidade, então bordas e textos pequenos ficam limpos, mas uma página cheia de fotos gera um arquivo grande. O JPG é bem menor para fotos e suaviza um pouco as bordas nítidas. Você pode mudar para JPG acima e definir a qualidade.",
        ],
      },
    ],
    faq: [
      {
        question: "O PNG terá fundo transparente?",
        answer:
          "Não. As páginas são desenhadas sobre branco, como aparecem em um leitor de PDF.",
      },
      {
        question: "Posso tirar só uma imagem do PDF?",
        answer:
          "Esta ferramenta converte páginas inteiras. Exporte a página a 300 dpi e recorte a imagem em qualquer editor.",
      },
      {
        question: "Meu PDF é enviado a um servidor para ser convertido?",
        answer:
          "Não. Seu navegador desenha as páginas e salva as imagens no seu dispositivo.",
      },
    ],
  },
  "/private-pdf-editor": {
    intro:
      "Faça marcações em um PDF sem dar uma cópia a ninguém. Adicione texto, destaques, imagens, formas e comentários acima e salve o resultado no seu dispositivo.",
    steps: {
      title: "Como editar um PDF com privacidade",
      items: [
        "Escolha um PDF. Ele abre no navegador e não é enviado a lugar nenhum.",
        "Escolha uma ferramenta, como “Texto”, “Destacar”, “Imagem” ou “Nota adesiva”, e adicione à página.",
        "Selecione qualquer item adicionado para mover, redimensionar ou mudar o estilo.",
        "Escolha “Salvar” para baixar o PDF editado. O original não muda.",
      ],
    },
    sections: [
      {
        title: "O que você pode e não pode editar",
        paragraphs: [
          "Você pode adicionar itens à página: texto em vários sistemas de escrita, destaques, desenhos, formas, imagens, assinaturas e comentários. Com as outras ferramentas, pode reordenar ou excluir páginas, numerar páginas e tarjar texto de forma permanente.",
          "Você não pode reescrever as frases que já estão no PDF. Para corrigir um erro no texto original, altere o documento de origem e exporte de novo, ou use um editor de PDF completo instalado no computador.",
        ],
      },
      {
        title: "O que “privado” significa aqui",
        paragraphs: [
          "Seu PDF é aberto, editado e salvo por código executado no seu navegador. Não há conta nem armazenamento na nuvem. O Paperwork conta o uso básico, como a abertura de uma ferramenta, sem cookies, nomes de arquivos nem conteúdo.",
          "Para você não perder trabalho, as anotações não salvas ficam no navegador por 7 dias. Em um computador compartilhado, use uma janela anônima ou apague-as na página “Privacidade” quando terminar.",
        ],
      },
      {
        title: "Teste sem internet",
        paragraphs: [
          "Carregue esta página, desconecte-se e depois abra e edite um PDF. Um editor que dependesse de um servidor pararia de funcionar. Este não para.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso esconder texto desenhando uma caixa preta por cima?",
        answer:
          "Não. A caixa só cobre o texto, que ainda pode ser copiado por baixo. Use “Tarjar PDF”, que remove o texto do arquivo.",
      },
      {
        question: "O PDF editado contém informações ocultas sobre mim?",
        answer:
          "PDFs podem trazer propriedades como o nome do autor. Para compartilhar uma cópia limpa, use “Remover informações ocultas”.",
      },
      {
        question: "Preciso instalar alguma coisa?",
        answer:
          "Não. Funciona em um navegador moderno no computador, tablet ou celular. Você pode instalar como app se quiser usá-lo em uma janela própria.",
      },
    ],
  },
  "/offline-pdf-tools": {
    intro:
      "Aviões, trens, Wi-Fi de hotel e escritórios com rede restrita: o Paperwork continua funcionando sem conexão, porque quem faz o trabalho é o seu dispositivo.",
    steps: {
      title: "Como preparar o Paperwork para usar offline",
      items: [
        "Abra paperwork.tools no navegador enquanto estiver online.",
        "Deixe aberto por um minuto para que as ferramentas e fontes terminem de baixar.",
        "Instale se quiser um ícone de app. Esta etapa é opcional.",
        "Ative o modo avião e teste uma ferramenta, para saber que está tudo pronto antes de viajar.",
      ],
    },
    sections: [
      {
        title: "Instale como app",
        paragraphs: [
          "Windows, Linux e ChromeOS: no Chrome ou Edge, use o ícone de instalação na barra de endereço ou a opção de instalar no menu do navegador.",
          "Mac: no Safari, escolha Arquivo > Adicionar ao Dock. O Chrome e o Edge também permitem instalar.",
          "iPhone e iPad: no Safari, toque em “Compartilhar” e depois em “Adicionar à Tela de Início”.",
          "Android: no Chrome, abra o menu e escolha a opção de instalar ou de adicionar à tela inicial.",
        ],
      },
      {
        title: "O que funciona offline",
        paragraphs: [
          "Todas as ferramentas de PDF: juntar, dividir, comprimir, assinar, anotar, organizar, girar, proteger, desbloquear, tarjar, colocar marca-d’água, numerar páginas e converter de e para imagens.",
          "Há uma exceção para planejar. As fontes para adicionar texto em chinês, japonês e coreano são grandes, então são baixadas na primeira vez que você as usa. Use cada uma delas uma vez enquanto estiver online. O formulário de feedback também precisa de conexão.",
        ],
      },
      {
        title: "Por que não é um download grande",
        paragraphs: [
          "O Paperwork é um aplicativo web que o navegador guarda no seu dispositivo. Não há instalador para executar e, em geral, não é preciso pedir permissão de administrador. Ele se atualiza sozinho na próxima vez que você estiver online.",
        ],
      },
    ],
    faq: [
      {
        question: "Ele vai continuar disponível offline?",
        answer:
          "Sim, até você limpar os dados do site no navegador. Os navegadores também podem remover dados de sites que você não usa há muito tempo, então abra uma vez antes de viajar.",
      },
      {
        question: "Funciona offline em uma janela anônima?",
        answer:
          "Só enquanto essa janela estiver aberta. Janelas anônimas apagam os dados armazenados ao serem fechadas, então use uma janela normal ou instale o app.",
      },
      {
        question: "A versão offline é limitada?",
        answer: "Não. É o mesmo app, com as mesmas ferramentas, e é grátis.",
      },
    ],
  },
}
