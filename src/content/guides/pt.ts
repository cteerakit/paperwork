import type { ArticleBody } from "../articles.ts"

export const GUIDES: Record<string, ArticleBody> = {
  "/guides/merge-pdf": {
    intro:
      "Alguns dispositivos juntam PDFs sozinhos, outros precisam de uma ferramenta. Veja o jeito mais rápido em cada um, começando por um que funciona em qualquer lugar.",
    steps: {
      title: "Juntar PDFs em qualquer navegador",
      items: [
        "Abra “Juntar PDF” e escolha todos os arquivos que quer reunir.",
        "Arraste os arquivos até a ordem desejada.",
        "Para deixar páginas de fora, digite ao lado do arquivo as que você quer, como 1-3, 5.",
        "Escolha “Juntar PDFs”, abra o arquivo baixado e confira a ordem.",
      ],
    },
    sections: [
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. No Explorador de Arquivos, segure Ctrl para selecionar vários PDFs e arraste todos de uma vez para a página.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização faz junções simples. Abra o primeiro PDF, escolha Visualizar > Miniaturas e use Editar > Inserir > Página de Arquivo para adicionar outro. Arraste as miniaturas para reordenar as páginas. Trabalhe em uma cópia, para que o original fique como estava.",
          "Os passos no navegador são mais fáceis quando você tem muitos arquivos ou precisa só de algumas páginas de cada um.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Abra “Juntar PDF” no Safari e toque para escolher os arquivos. No seletor, toque em cada PDF que quiser e depois em Abrir. O PDF final fica na pasta de downloads do app Arquivos.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Abra “Juntar PDF” no Chrome. No seletor de arquivos, toque e segure o primeiro PDF e depois toque nos outros para selecioná-los juntos. O resultado é salvo na pasta de downloads.",
        ],
      },
      {
        title: "Problemas comuns",
        paragraphs: [
          "Um arquivo não abre: ele pode ter senha. Desbloqueie-o primeiro e depois junte a cópia desbloqueada.",
          "As páginas têm tamanhos diferentes: isso é normal. Ao juntar, cada página continua como era, então páginas A4 e Carta podem ficar lado a lado.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso juntar um documento do Word com um PDF?",
        answer:
          "Salve primeiro o documento do Word como PDF, no Word ou em outro editor, e depois junte os dois PDFs.",
      },
      {
        question: "O arquivo final vai ficar muito grande?",
        answer:
          "Ele fica mais ou menos do tamanho dos originais somados. Se for demais, passe-o depois pelo “Comprimir PDF”.",
      },
    ],
  },
  "/guides/split-pdf": {
    intro:
      "Divida um PDF longo em capítulos, partes iguais ou páginas avulsas. Funciona do mesmo jeito em qualquer dispositivo, e o original continua inteiro.",
    steps: {
      title: "Dividir um PDF em qualquer navegador",
      items: [
        "Abra “Dividir PDF” e escolha o arquivo.",
        "Escolha “Por intervalos de páginas” para indicar as páginas, “A cada N páginas” para partes iguais ou “Cada página” para páginas avulsas.",
        "Nos intervalos, digite as páginas que quer. Cada vírgula começa um novo arquivo.",
        "Confira a lista de arquivos que você vai receber e crie-os.",
        "Abra o download. Vários arquivos vêm juntos em um ZIP.",
      ],
    },
    sections: [
      {
        title: "Intervalos de páginas para copiar",
        paragraphs: [
          "5 gera um arquivo só com a página 5.",
          "1-3, 4-10 gera dois arquivos: páginas 1 a 3 e páginas 4 a 10.",
          "8- gera um arquivo da página 8 até o fim.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Para abrir um ZIP, clique nele com o botão direito no Explorador de Arquivos e escolha “Extrair tudo”. Para um único grupo de páginas, você também pode imprimir o PDF, escolher Microsoft Print to PDF como impressora e informar as páginas, mas assim os links e marcadores se perdem.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Na Pré-Visualização, escolha Visualizar > Miniaturas e arraste a miniatura de uma página para a mesa para salvá-la como um PDF separado. Para muitas páginas ou partes iguais, os passos no navegador são mais rápidos. Clique duas vezes em um ZIP para abri-lo.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Toque no ZIP baixado no app Arquivos para descompactá-lo em uma pasta.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Depois abra o ZIP da pasta de downloads com o gerenciador de arquivos do celular para extrair os PDFs.",
        ],
      },
    ],
    faq: [
      {
        question:
          "Que número eu digito se os números impressos forem diferentes?",
        answer:
          "Digite a posição no arquivo, não o número impresso. Se um relatório tem capa e sumário antes da página 1, a página 1 impressa é a página 3 do arquivo.",
      },
      {
        question: "Como removo páginas em vez de extraí-las?",
        answer:
          "Use “Excluir páginas de PDF”. Escolha as páginas que não quer, e o restante é baixado como um só PDF.",
      },
    ],
  },
  "/guides/compress-pdf": {
    intro:
      "Comprimir é, na maior parte, reduzir as imagens dentro do PDF. Escolha o nível mais leve que deixe o arquivo abaixo do seu limite.",
    steps: {
      title: "Comprimir um PDF em qualquer navegador",
      items: [
        "Abra “Comprimir PDF” e escolha o arquivo.",
        "Deixe “Recomendado” selecionado e escolha “Comprimir”.",
        "Compare o tamanho antes e depois.",
        "Se ainda estiver grande demais, tente “Personalizado” com um tamanho de imagem menor e depois “Forte”.",
        "Baixe o resultado e confira o menor texto antes de enviar.",
      ],
    },
    sections: [
      {
        title: "Qual nível usar",
        paragraphs: [
          "“Leve” remove dados não usados e não muda a aparência das páginas. “Recomendado” também reduz fotos grandes. “Personalizado” permite definir o tamanho e a qualidade das imagens. “Forte” transforma páginas inteiras em imagens, então não dá mais para selecionar o texto.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. Se ainda tiver o documento do Word, você também pode salvá-lo de novo como PDF e escolher a opção “Tamanho mínimo”.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização tem uma opção própria: escolha Arquivo > Exportar, abra o menu Filtro Quartz e escolha “Reduzir Tamanho do Arquivo”. Depois confira como ficaram as imagens. Para definir você mesmo o tamanho e a qualidade das imagens, use “Personalizado” nos passos acima.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Se o PDF estiver em um e-mail, salve-o primeiro no app Arquivos. Digitalizações muito grandes precisam de muita memória, então mude para um computador se a página recarregar.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome e compartilhe o arquivo menor a partir da pasta de downloads. Em novas digitalizações, diminua a qualidade no app de digitalização e talvez nem precise comprimir.",
        ],
      },
    ],
    faq: [
      {
        question: "Por que meu PDF continua do mesmo tamanho?",
        answer:
          "Ele provavelmente só tem texto ou já foi comprimido. O Paperwork avisa quando não há nada a ganhar. “Forte” ainda pode ajudar se você não precisar selecionar o texto.",
      },
      {
        question: "Posso comprimir o mesmo PDF duas vezes?",
        answer:
          "Pode, mas cada passagem reduz a qualidade das imagens e economiza menos. É melhor voltar ao original e escolher um nível mais forte.",
      },
    ],
  },
  "/guides/sign-pdf": {
    intro:
      "Você pode assinar um formulário e devolvê-lo em poucos minutos, sem impressora. Este guia trata de assinaturas visíveis, como as que você faria com uma caneta.",
    steps: {
      title: "Assinar um PDF em qualquer navegador",
      items: [
        "Abra “Assinar” e escolha o PDF.",
        "Desenhe sua assinatura, digite seu nome ou envie uma imagem da sua assinatura.",
        "Escolha “Colocar na página”, depois arraste e redimensione até caber na linha.",
        "Coloque-a de novo nos outros lugares que precisar assinar.",
        "Escolha “Salvar”, abra o arquivo baixado e confira cada assinatura.",
      ],
    },
    sections: [
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Com o mouse a assinatura sai tremida, então em um computador sem tela sensível ao toque é melhor digitar o nome ou enviar uma imagem. Você também pode assinar com a caneta de desenho do leitor de PDF do Microsoft Edge.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização também assina. Clique no botão que mostra a barra de ferramentas de Marcação, depois no botão de assinar, e crie uma assinatura com o trackpad, a câmera ou um iPhone ou iPad. Arraste-a para o lugar. Use a opção que já tiver sua assinatura salva.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Abra “Assinar” no Safari e desenhe com o dedo ou o Apple Pencil. Vire o celular na horizontal para ter mais espaço. Você também pode usar a Marcação da Apple em um PDF: toque no botão de Marcação, depois no de adicionar e em “Adicionar Assinatura”.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Abra “Assinar” no Chrome e desenhe com o dedo ou uma caneta stylus. O PDF assinado é salvo na pasta de downloads, pronto para anexar a um e-mail.",
        ],
      },
      {
        title: "Vão aceitar?",
        paragraphs: [
          "Muitos formulários do dia a dia aceitam uma assinatura visível. Alguns contratos e documentos oficiais exigem uma assinatura digital com certificado, que o Paperwork não cria. Na dúvida, pergunte a quem enviou o formulário.",
        ],
      },
    ],
    faq: [
      {
        question: "Como assino com uma foto da minha assinatura?",
        answer:
          "Assine em papel branco liso com uma caneta escura, fotografe com boa luz e recorte bem rente. Um PNG sem fundo fica melhor, porque uma caixa branca pode cobrir a linha da assinatura.",
      },
      {
        question: "Duas pessoas podem assinar o mesmo PDF?",
        answer:
          "Sim, uma depois da outra. Assine, salve e envie o arquivo salvo para a próxima pessoa assinar.",
      },
    ],
  },
  "/guides/annotate-pdf": {
    intro:
      "Revise um rascunho, anote o material da aula ou digite em um formulário sem campos. O principal é escolher um tipo de nota que o leitor realmente vá ver.",
    steps: {
      title: "Anotar em um PDF em qualquer navegador",
      items: [
        "Abra “Anotar” e escolha o PDF.",
        "Escolha uma ferramenta, como “Texto”, “Destacar”, “Caneta”, “Seta”, “Imagem” ou “Nota adesiva”.",
        "Clique ou arraste na página para adicioná-la.",
        "Selecione a anotação para mudar o estilo, o tamanho ou a posição.",
        "Escolha “Salvar” para baixar uma cópia com suas anotações.",
      ],
    },
    sections: [
      {
        title: "Texto na página ou comentário?",
        paragraphs: [
          "Use “Texto” para tudo que precisa ser visto ou impresso, porque ele passa a fazer parte da página. Use “Nota adesiva” para observações a quem revisa. Elas são salvas como comentários do PDF, que aparecem em um painel de comentários e podem não ser impressos.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "O Microsoft Edge destaca, adiciona comentários e desenha em PDFs, o que é prático para notas rápidas de leitura. Siga os passos acima para formas, imagens ou texto em qualquer lugar da página.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Na Pré-Visualização, clique no botão que mostra a barra de ferramentas de Marcação para adicionar destaques, formas e caixas de texto. Os passos no navegador sempre salvam um novo arquivo, então o original fica limpo.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari, com o dedo ou o Apple Pencil. Para um desenho rápido, você também pode usar a Marcação da Apple no PDF.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Amplie antes de desenhar ou colocar texto pequeno e depois reduza o zoom para conferir a página inteira.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso continuar depois?",
        answer:
          "Sim. O Paperwork guarda as anotações não salvas no seu navegador por 7 dias. Abra o mesmo PDF no mesmo navegador e elas voltam.",
      },
      {
        question: "Posso mudar uma anotação depois de salvar?",
        answer:
          "Textos, formas e desenhos passam a fazer parte da página, então não podem ser movidos na cópia salva. Guarde o original, caso precise recomeçar.",
      },
    ],
  },
  "/guides/reorder-pdf-pages": {
    intro:
      "A digitalização saiu de trás para a frente ou uma página foi parar no capítulo errado? Arraste as páginas para o lugar e salve uma nova cópia.",
    steps: {
      title: "Reordenar páginas em qualquer navegador",
      items: [
        "Abra “Organizar páginas” e escolha o PDF. Cada página aparece como miniatura.",
        "Arraste as páginas até a ordem certa.",
        "Aproveite para girar ou excluir as páginas que precisarem.",
        "Escolha “Salvar” para baixar o novo PDF.",
      ],
    },
    sections: [
      {
        title: "Adicione páginas além de movê-las",
        paragraphs: [
          "Insira uma página em branco, por exemplo para que um capítulo comece do lado direito na impressão. Você também pode inserir as páginas de outro PDF ou duplicar uma página que já está lá. “Redefinir” volta ao original.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. Deixe a janela o mais larga possível, para caber mais miniaturas por linha e você arrastar distâncias menores.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização também faz isso. Escolha Visualizar > Miniaturas e arraste as páginas para movê-las. Para adicionar páginas, escolha Editar > Inserir. Duplique o arquivo antes, para poder voltar atrás.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Vire o celular na horizontal para ver mais páginas por linha.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Em documentos longos, um tablet ou computador mostra mais páginas de uma vez e facilita arrastar.",
        ],
      },
    ],
    faq: [
      {
        question: "Os números de página impressos vão mudar?",
        answer:
          "Não. Os números impressos nas páginas fazem parte do conteúdo e se movem com elas. Reordene primeiro e depois adicione novos números com “Números de página”, se precisar.",
      },
      {
        question: "Isso muda meu arquivo original?",
        answer:
          "Não. Você recebe um novo PDF, e o original fica como estava. Confira se está enviando o novo.",
      },
    ],
  },
  "/guides/rotate-pdf": {
    intro:
      "Girar a página em um leitor de PDF muitas vezes só muda a sua visualização. Para corrigir para todos, a rotação precisa ser salva no arquivo.",
    steps: {
      title: "Girar um PDF em qualquer navegador",
      items: [
        "Abra “Girar PDF” e escolha o arquivo.",
        "Para girar todas as páginas, escolha “Girar para a esquerda” ou “Girar para a direita”.",
        "Para girar só algumas, clique nelas primeiro ou use as setas de cada página.",
        "Escolha “Salvar” e abra o arquivo baixado para conferir.",
      ],
    },
    sections: [
      {
        title: "Deitada ou de cabeça para baixo?",
        paragraphs: [
          "Cada clique gira a página um quarto de volta. Se o topo do texto estiver à esquerda, gire uma vez para a direita. Se estiver à direita, gire uma vez para a esquerda. Para uma página de cabeça para baixo, gire duas vezes para qualquer lado.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. Se um PDF parece certo na sua tela, mas a outra pessoa o vê deitado, você provavelmente girou a visualização, não o arquivo.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização gira páginas: escolha Visualizar > Miniaturas, selecione as páginas, use o botão de girar na barra de ferramentas e salve. Use os passos no navegador se quiser deixar o original intacto.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Bloqueie antes a orientação da tela, para que a página não gire junto com o celular enquanto você confere.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Se a rotação automática estiver ativada, desative-a enquanto confere para que lado as páginas estão viradas.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso endireitar uma digitalização um pouco torta?",
        answer:
          "Não. As páginas giram em passos de 90 graus. Para uma página com poucos graus de desvio, digitalize de novo ou use um app de digitalização que endireite páginas.",
      },
      {
        question: "Por que só algumas páginas são impressas deitadas?",
        answer:
          "O documento provavelmente mistura páginas em retrato e paisagem. As impressoras costumam resolver isso sozinhas, então confira a orientação na janela de impressão antes de girar qualquer coisa.",
      },
    ],
  },
  "/guides/delete-pdf-pages": {
    intro:
      "Digitalizações em branco, folhas de rosto, páginas destinadas a outra pessoa: tire-as antes de enviar o arquivo.",
    steps: {
      title: "Excluir páginas em qualquer navegador",
      items: [
        "Abra “Excluir páginas de PDF” e escolha o arquivo.",
        "Clique nas páginas que quer remover ou digite os números, como 2, 5-8.",
        "Confira as páginas marcadas e escolha o botão de excluir.",
        "Abra o arquivo baixado e dê uma olhada completa antes de compartilhar.",
      ],
    },
    sections: [
      {
        title: "Remover páginas particulares",
        paragraphs: [
          "A exclusão vale para páginas inteiras. Se uma página tem partes para compartilhar e partes para esconder, use “Tarjar PDF” para remover só o texto sensível.",
          "Confira também o resto do documento. Um sumário, um resumo ou um marcador ainda pode mencionar o que estava nas páginas removidas.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. Você também pode imprimir só as páginas desejadas com Microsoft Print to PDF, mas assim os links e marcadores se perdem.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Na Pré-Visualização, escolha Visualizar > Miniaturas, selecione uma página e pressione a tecla Apagar. Trabalhe em uma cópia do arquivo, para poder recuperar a página.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Em um documento longo, digitar os números das páginas é mais rápido do que rolar até cada uma.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. O novo arquivo tem “pages-deleted” no nome, então você consegue diferenciá-lo do original ao anexar.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso recuperar uma página excluída?",
        answer:
          "Do novo arquivo, não. O original não muda, então guarde-o até ter certeza de que não precisa mais dele.",
      },
      {
        question: "Devo excluir ou extrair?",
        answer:
          "Exclua quando quiser manter a maior parte do documento. Se precisar só de algumas páginas de um documento longo, “Extrair páginas de PDF” é mais rápido.",
      },
    ],
  },
  "/guides/extract-pdf-pages": {
    intro:
      "Quando alguém precisa de duas páginas de um relatório de 80, envie duas páginas. O resto do documento fica com você.",
    steps: {
      title: "Extrair páginas em qualquer navegador",
      items: [
        "Abra “Extrair páginas de PDF” e escolha o arquivo.",
        "Clique nas páginas que quer ou digite os números, como 1-3, 5.",
        "Escolha o botão de extrair. As páginas são baixadas juntas em um só PDF.",
        "Abra o novo arquivo para conferir se não falta nada.",
      ],
    },
    sections: [
      {
        title: "Intervalos de páginas para copiar",
        paragraphs: [
          "4 pega só a página 4.",
          "1-3, 7 pega as páginas 1, 2, 3 e 7.",
          "10- pega tudo da página 10 até o fim.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no Edge, Chrome ou Firefox. O outro método comum, imprimir as páginas escolhidas com Microsoft Print to PDF, também funciona, mas perde links e marcadores.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Na Pré-Visualização, escolha Visualizar > Miniaturas e arraste a miniatura de uma página para a mesa para salvá-la como um PDF separado. Para páginas de partes diferentes de um documento longo, os passos no navegador são mais fáceis.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari e compartilhe o novo PDF pelo app Arquivos.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Procure na pasta de downloads o arquivo com “extracted” no nome.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso mudar a ordem das páginas extraídas?",
        answer:
          "Elas mantêm a ordem do original. Para reorganizá-las, escolha “Continuar em…” e depois “Organizar páginas”.",
      },
      {
        question: "Qual é a diferença entre extrair e dividir?",
        answer:
          "Extrair gera um PDF com as páginas que você escolheu. Dividir separa o documento em vários arquivos.",
      },
    ],
  },
  "/guides/remove-pdf-password": {
    intro:
      "Extratos bancários e holerites costumam chegar bloqueados. Se você sabe a senha, pode salvar uma cópia que abre sem ela.",
    steps: {
      title: "Remover uma senha em qualquer navegador",
      items: [
        "Abra “Desbloquear PDF” e escolha o arquivo protegido.",
        "Digite a senha atual.",
        "Escolha “Desbloquear PDF”.",
        "Baixe a cópia e confira se ela abre sem senha.",
      ],
    },
    sections: [
      {
        title: "Você precisa da senha",
        paragraphs: [
          "O Paperwork abre o arquivo com a senha que você digita, como faz um leitor de PDF, e depois salva uma cópia sem proteção. Ele não adivinha, quebra nem recupera senhas.",
          "Não tem a senha? Veja o e-mail ou a carta que veio com o arquivo, pois bancos e empresas costumam explicar como ela é formada. Se não achar, peça uma nova cópia a quem enviou. Desbloqueie apenas documentos que você tem permissão para desbloquear.",
        ],
      },
      {
        title: "Antes de guardar a cópia desbloqueada",
        paragraphs: [
          "Qualquer pessoa que conseguir o novo arquivo poderá abri-lo. Guarde-o em um lugar protegido, como um disco criptografado ou um gerenciador de senhas que armazene arquivos, e mantenha também o original.",
          "Quer só uma senha mais fácil de lembrar? Abra o arquivo em “Proteger PDF”, digite a senha atual e defina uma nova.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no navegador. A cópia tem “unlocked” no nome, então é fácil diferenciá-la do original.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Siga os passos acima no navegador. Para conferir o resultado, abra a cópia na Pré-Visualização. Ela não deve pedir senha.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Se o PDF estiver em um e-mail, salve-o primeiro no app Arquivos. Depois siga os passos acima no Safari.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Baixe primeiro o PDF do e-mail ou do app do banco. Depois siga os passos acima no Chrome.",
        ],
      },
    ],
    faq: [
      {
        question:
          "O PDF abre sem senha, mas não me deixa imprimir nem copiar. Isso ajuda?",
        answer:
          "Um arquivo assim tem restrições de edição definidas por uma senha de proprietário. Tente com o campo de senha vazio. Se não der certo, você precisa da senha de proprietário.",
      },
      {
        question: "É seguro digitar minha senha aqui?",
        answer:
          "A senha é usada dentro do seu navegador para abrir o arquivo. Ela não é enviada ao Paperwork nem salva.",
      },
      {
        question: "Desbloquear muda o documento?",
        answer:
          "As páginas continuam iguais. Se o documento tiver uma assinatura digital com certificado, salvar uma nova cópia pode invalidá-la, então guarde o original.",
      },
    ],
  },
  "/guides/password-protect-pdf": {
    intro:
      "Uma senha mantém o PDF fechado para quem não a tem, mesmo que o e-mail vá para a pessoa errada. O quanto ela protege depende da senha que você escolher.",
    steps: {
      title: "Adicionar uma senha em qualquer navegador",
      items: [
        "Abra “Proteger PDF” e escolha o arquivo.",
        "Digite uma nova senha e digite-a de novo para confirmar.",
        "Escolha “Proteger PDF” e baixe a cópia protegida.",
        "Abra a cópia para conferir se ela pede a senha.",
      ],
    },
    sections: [
      {
        title: "Escolha e compartilhe bem a senha",
        paragraphs: [
          "Use uma senha longa, como quatro ou cinco palavras sem relação entre si. Evite aniversários, telefones e números de documentos, que são fáceis de adivinhar.",
          "Envie a senha por um meio diferente do arquivo. Se mandar o PDF por e-mail, passe a senha por telefone ou em um app de mensagens. Salve-a no seu gerenciador de senhas, porque o Paperwork não recupera uma senha esquecida.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Se estiver partindo de um documento do Word, o próprio Word também pode criptografar o PDF com senha ao salvar, nas opções de PDF.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Na Pré-Visualização, escolha Arquivo > Exportar e clique em Permissões. Selecione “Solicitar Senha para Abrir Documentos”, digite as senhas e escolha Aplicar e Salvar. Os passos no navegador precisam de uma só senha.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Salve a senha no seu gerenciador de senhas antes de sair da página.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Envie a cópia com “protected” no nome, não o original.",
        ],
      },
    ],
    faq: [
      {
        question: "Posso impedir que as pessoas imprimam ou copiem?",
        answer:
          "O Paperwork define uma senha para abrir o arquivo. Ele não tem opções para restringir impressão ou cópia, que alguns leitores de PDF ignoram de qualquer forma.",
      },
      {
        question: "Como mudo a senha depois?",
        answer:
          "Abra o arquivo protegido em “Proteger PDF”, digite a senha atual e defina uma nova. As cópias que você já enviou continuam com a senha antiga.",
      },
    ],
  },
  "/guides/remove-pdf-metadata": {
    intro:
      "Um PDF pode dizer mais do que suas páginas mostram, como quem o escreveu, quando e com qual aplicativo. Apague isso antes de publicar um arquivo ou enviá-lo a alguém que você não conhece.",
    steps: {
      title: "Remover metadados em qualquer navegador",
      items: [
        "Abra “Remover informações ocultas” e escolha o arquivo.",
        "Se o PDF tiver senha, digite-a.",
        "Escolha “Remover informações ocultas”.",
        "Baixe a cópia e compartilhe essa, não o original.",
      ],
    },
    sections: [
      {
        title: "O que é removido e o que fica",
        paragraphs: [
          "A cópia não tem propriedades do documento, metadados XMP, marcadores, tags, scripts nem anexos. O conteúdo das páginas, os links e os campos de formulário ficam.",
          "Tudo que se vê em uma página também fica, inclusive nomes em cabeçalhos e rodapés. Use “Tarjar PDF” para remover texto. Confira também o nome do arquivo, pois ele pode revelar um nome ou uma data.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima no navegador. Para conferir o resultado, abra a cópia em um leitor de PDF que mostre as propriedades do documento e procure um autor ou título.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Siga os passos acima no navegador. Para conferir o resultado, abra a cópia na Pré-Visualização e escolha Ferramentas > Mostrar Inspetor.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Compartilhe a cópia com “cleaned” no nome.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Compartilhe a cópia com “cleaned” no nome.",
        ],
      },
    ],
    faq: [
      {
        question: "A cópia ainda vai ter senha?",
        answer:
          "Não. Mesmo que o original tivesse uma, a cópia abre sem ela. Adicione uma nova senha em “Proteger PDF”, se precisar.",
      },
      {
        question: "Por que guardar o original?",
        answer:
          "A cópia perde os marcadores e as tags, que ajudam leitores de tela a acompanhar o documento. Uma assinatura digital com certificado também pode ficar inválida.",
      },
    ],
  },
  "/guides/redact-pdf": {
    intro:
      "Desenhar uma caixa preta sobre o texto muitas vezes só o esconde. As palavras ainda podem estar no arquivo, onde qualquer um pode copiá-las. Tarjar do jeito certo é removê-las.",
    steps: {
      title: "Tarjar texto em qualquer navegador",
      items: [
        "Abra “Tarjar PDF” e escolha o arquivo.",
        "Arraste sobre o texto que quer remover e escolha “Tarjar texto selecionado”.",
        "Para não deixar passar nada, pesquise um nome ou número, ou use a busca rápida de e-mails, telefones e números de cartão.",
        "Ative “Remover informações ocultas” para apagar também as propriedades do documento, os marcadores e os anexos.",
        "Revise todas as páginas e escolha “Salvar PDF tarjado”.",
      ],
    },
    sections: [
      {
        title: "Confira o resultado antes de compartilhar",
        steps: [
          "Abra o arquivo tarjado, não o original.",
          "Pressione Ctrl+F, ou Command+F no Mac, e procure as palavras que removeu.",
          "Selecione o texto em volta de uma tarja preta, copie e cole em uma nota. As palavras removidas não devem aparecer.",
          "Procure as mesmas informações em cabeçalhos, rodapés, imagens e no nome do arquivo.",
        ],
      },
      {
        title: "Páginas digitalizadas e imagens",
        paragraphs: [
          "“Tarjar PDF” funciona com texto real, que pode ser selecionado. Não remove palavras que fazem parte de uma imagem, como uma digitalização ou a foto de um documento de identidade. Nesses casos, cubra a área de preto em um editor de imagens, exporte uma imagem sem camadas e crie um novo PDF com ela.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Não use a caneta nem o marca-texto de um leitor de PDF para esconder texto. Eles desenham por cima e podem deixar as palavras no lugar.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Siga os passos acima no Safari ou em outro navegador. Um retângulo preto feito com uma ferramenta de formas é só uma cobertura, então não confie nele para esconder texto.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Não esconda texto com a caneta da Marcação, mesmo que o traço pareça sólido. Em uma tela pequena, pesquisar é mais fácil do que selecionar o texto à mão.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Para documentos jurídicos ou médicos, faça a conferência final em uma tela maior, onde é mais fácil notar o que passou.",
        ],
      },
    ],
    faq: [
      {
        question: "É possível desfazer a tarja?",
        answer:
          "No arquivo salvo, não, porque o texto não está mais lá. Guarde o original em um lugar seguro, caso precise dele.",
      },
      {
        question: "O comprimento da tarja preta revela alguma coisa?",
        answer:
          "Pode dar uma pista do tamanho de uma palavra. Se isso importar, tarje também parte do texto ao redor.",
      },
    ],
  },
  "/guides/watermark-pdf": {
    intro:
      "Uma marca d’água diz ao leitor o que ele está vendo: um rascunho, uma cópia confidencial ou o seu trabalho. Ela deve ser fácil de notar e não atrapalhar a leitura.",
    steps: {
      title: "Adicionar marca d’água em qualquer navegador",
      items: [
        "Abra “Marca d’água” e escolha o PDF.",
        "Escolha “Texto” e digite o que quiser, ou “Imagem ou logotipo” e selecione um arquivo.",
        "No caso de texto, escolha “Centro” para uma só marca ou “Repetir” para preencher a página.",
        "Ajuste a aparência enquanto vê a prévia.",
        "Escolha as páginas que quer marcar e depois “Adicionar marca d’água”.",
      ],
    },
    sections: [
      {
        title: "Ajustes que mantêm a leitura",
        paragraphs: [
          "Deixe a opacidade baixa o bastante para ler o documento através da marca e confira na página com mais texto. Cinza funciona na maioria dos documentos. Vermelho chama mais atenção para RASCUNHO ou CANCELADO.",
          "Escolha “Repetir” quando quiser que seja mais difícil recortá-la. Escolha “Centro” para um visual mais limpo. Para um logotipo, use um PNG com fundo transparente e coloque-o em um canto.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Se tiver o documento do Word, você também pode adicionar uma marca d’água na guia Design do Word antes de salvá-lo como PDF.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Siga os passos acima. Você pode adicionar uma caixa de texto a uma única página na Pré-Visualização, mas, para a mesma marca em todas, os passos no navegador são mais rápidos.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Salve antes seu logotipo em Fotos ou no app Arquivos, para poder escolhê-lo quando for pedido.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. A prévia é pequena no celular, então abra o PDF pronto e amplie antes de enviar.",
        ],
      },
    ],
    faq: [
      {
        question: "Alguém pode remover a marca d’água?",
        answer:
          "Uma pessoa determinada e com um programa de edição consegue. A marca d’água desencoraja o uso indevido e identifica o arquivo, mas não o protege. Adicione uma senha se precisar controlar quem o abre.",
      },
      {
        question: "Posso colocar o nome de cada destinatário na cópia dele?",
        answer:
          "Sim, uma cópia por vez. Adicione uma marca d’água com o primeiro nome, baixe e recomece a partir do original com o próximo nome.",
      },
    ],
  },
  "/guides/add-page-numbers-to-pdf": {
    intro:
      "Números de página facilitam falar sobre um PDF longo e colocá-lo em ordem depois de imprimir. Adicione-os por último, quando a ordem das páginas estiver definida.",
    steps: {
      title: "Numerar páginas em qualquer navegador",
      items: [
        "Abra “Números de página” e escolha o PDF.",
        "Escolha uma posição, como “Inferior central”.",
        "Defina o formato. {n} é o número da página e {total} é o último número.",
        "Defina o primeiro número e o intervalo de páginas a numerar.",
        "Escolha “Adicionar números de página” e confira a primeira e a última página.",
      ],
    },
    sections: [
      {
        title: "Formatos para copiar",
        paragraphs: [
          "{n} gera 1, 2, 3.",
          "Página {n} de {total} gera Página 1 de 10.",
          "Anexo A-{n} gera Anexo A-1.",
        ],
      },
      {
        title: "Pular a capa",
        paragraphs: [
          "Digite 2- como intervalo de páginas e comece em 1. A capa fica limpa, e a segunda página vira a página 1. Com capa e sumário, use 3-.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Se tiver o documento do Word, adicione os números nele com Inserir > Número de Página e salve de novo como PDF, para que combinem com o estilo do documento.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "Siga os passos acima no Safari ou em outro navegador. Se o documento veio do Pages ou do Word, também dá para adicionar os números neles e exportar de novo.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. As chaves de {n} ficam na página de símbolos do teclado: toque em 123 e depois em #+=. Ou mantenha o formato que já vem preenchido.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Se um número cair em cima do texto, mude a posição ou diminua a fonte.",
        ],
      },
    ],
    faq: [
      {
        question: "Como numero vários PDFs como um só conjunto?",
        answer:
          "Junte-os primeiro e depois numere o arquivo final. Para mantê-los separados, comece cada arquivo pelo número seguinte ao da última página do anterior.",
      },
      {
        question: "Posso remover os números de página que adicionei?",
        answer:
          "Da cópia salva, não. É preciso voltar à versão sem números, então guarde o original.",
      },
    ],
  },
  "/guides/pdf-to-jpg-or-png": {
    intro:
      "Imagens das páginas são úteis em slides, apps de mensagens e sites que não aceitam PDF. Escolha o formato de acordo com o que há na página.",
    steps: {
      title: "Converter um PDF em imagens em qualquer navegador",
      items: [
        "Abra “PDF para imagens” e escolha o arquivo.",
        "Escolha PNG para texto e gráficos, ou JPG para fotos.",
        "Escolha 72, 150 ou 300 dpi.",
        "Digite as páginas de que precisa ou deixe o campo vazio para converter todas.",
        "Escolha “Converter em imagens”. Várias páginas são baixadas em um arquivo ZIP.",
      ],
    },
    sections: [
      {
        title: "Quais ajustes usar",
        paragraphs: [
          "Para um slide ou documento: PNG a 150 dpi. Para imprimir: PNG ou JPG a 300 dpi. Para uma conversa ou uma prévia pequena: JPG a 72 ou 150 dpi.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Para uma única página com qualidade de tela, você também pode fazer uma captura com Windows+Shift+S, mas ela fica sem nitidez quando ampliada ou impressa.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização exporta como imagem: escolha Arquivo > Exportar e selecione um tipo no menu Formato. Use os passos no navegador quando quiser muitas páginas de uma vez em arquivos separados.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari. Ao converter uma página, você recebe direto uma imagem, que pode compartilhar pelo app Arquivos. Várias páginas vêm em um ZIP, então toque nele para descompactar.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome. Se a página avisar sobre memória, converta menos páginas por vez ou escolha uma resolução menor.",
        ],
      },
    ],
    faq: [
      {
        question: "Por que o texto está borrado?",
        answer:
          "A resolução é baixa demais para o tamanho em que você a exibe. Converta de novo a 300 dpi em vez de ampliar a imagem.",
      },
      {
        question: "Posso transformar as imagens de volta em PDF?",
        answer:
          "Sim, com “Imagens para PDF”, mas o texto fará parte das imagens e não poderá mais ser selecionado. Guarde o PDF original.",
      },
    ],
  },
  "/guides/images-to-pdf": {
    intro:
      "Um PDF é mais fácil de enviar, imprimir e arquivar do que doze fotos separadas. Veja como criar um com as páginas na ordem certa.",
    steps: {
      title: "Criar um PDF com fotos em qualquer navegador",
      items: [
        "Abra “Imagens para PDF” e escolha suas fotos.",
        "Arraste-as para a ordem certa. Cada foto vira uma página.",
        "Escolha A4 ou Carta para imprimir, ou “Igual à imagem” para ver na tela.",
        "Escolha uma margem e depois “Criar PDF”.",
      ],
    },
    sections: [
      {
        title: "Prepare suas fotos",
        paragraphs: [
          "Recorte e gire as fotos antes, no app de galeria. Leva alguns segundos para cada uma e faz a diferença entre um monte de fotos soltas e algo que parece digitalizado.",
          "Se o PDF pronto for grande demais para enviar, escolha “Continuar em…” e depois “Comprimir PDF”.",
        ],
      },
      {
        title: "No Windows",
        paragraphs: [
          "Siga os passos acima. Você também pode selecionar as imagens no Explorador de Arquivos, imprimi-las e escolher Microsoft Print to PDF como impressora, mas tem menos controle sobre a ordem e o layout das páginas.",
        ],
      },
      {
        title: "No Mac",
        paragraphs: [
          "A Pré-Visualização converte uma imagem: escolha Arquivo > Exportar e depois PDF no menu Formato. Para reunir muitas fotos com um mesmo tamanho de página, use os passos no navegador.",
        ],
      },
      {
        title: "No iPhone e iPad",
        paragraphs: [
          "Siga os passos acima no Safari, que abre as fotos HEIC tiradas pelo iPhone. Se for fotografar papéis, o scanner de documentos do app Notas endireita as páginas para você.",
        ],
      },
      {
        title: "No Android",
        paragraphs: [
          "Siga os passos acima no Chrome e escolha as fotos da galeria. Se o seu celular salva fotos em HEIC, mude a câmera para JPG ou converta-as antes.",
        ],
      },
    ],
    faq: [
      {
        question: "Por que minha foto HEIC não abre?",
        answer:
          "A maioria dos navegadores, fora o Safari, não lê HEIC. Abra “Imagens para PDF” no Safari ou salve a foto como JPG antes.",
      },
      {
        question: "Posso adicionar mais fotos depois?",
        answer:
          "Sim. Crie um segundo PDF com as novas fotos e junte os dois com “Juntar PDF”.",
      },
    ],
  },
}
