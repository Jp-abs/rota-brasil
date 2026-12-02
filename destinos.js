/* ==========================================================
   Rota Brasil – Dados dos destinos
   ----------------------------------------------------------
   Este arquivo é a ÚNICA fonte de conteúdo dos cartões, da galeria
   e da janela de detalhes. Para adicionar um destino, copie um dos
   blocos abaixo, troque os textos e salve a imagem na pasta img/.

   Campos:
   - id          identificador sem espaços nem acentos
   - nome        nome exibido (também usado na busca)
   - local       estado(s)
   - regiao      Norte | Nordeste | Centro-Oeste | Sudeste | Sul
   - exp         praia | natureza | cultura   (filtro "Passeios")
   - expRotulo   texto exibido na etiqueta do cartão
   - orc         $ | $$ | $$$                (filtro "Hospedagem")
   - img / alt   imagem e texto alternativo
   - legenda     frase curta exibida na galeria
   - resumo      texto curto do cartão
   - sobre       parágrafo da janela de detalhes
   - epocaCurta  resumo da melhor época (cartão)
   - epoca, chegar, duracao, clima, fazer[], dica
   - hoteis[]    nome, tipo, faixa, desc, itens[]

   Os hotéis são hospedagens reais, escolhidas a partir de guias de
   viagem. As faixas de preço ($, $$, $$$) são aproximadas: confira
   preços, disponibilidade e dados atuais no site oficial de cada
   hospedagem antes de reservar.
   ========================================================== */
window.DESTINOS = [
  {
    id: "noronha",
    nome: "Fernando de Noronha",
    local: "Pernambuco",
    regiao: "Nordeste",
    exp: "praia",
    expRotulo: "Praia",
    orc: "$$$",
    img: "img/praia.jpg",
    alt: "Praia de areia clara e mar azul-turquesa, com um morro rochoso ao fundo",
    legenda: "Mar transparente e areia clara.",
    resumo: "Arquipélago com águas cristalinas, mergulho e golfinhos. Ideal para quem busca natureza preservada.",
    sobre: "Fernando de Noronha é um arquipélago de origem vulcânica a mais de 300 km da costa do Nordeste. Grande parte do território é área de proteção ambiental e uma parte forma um parque nacional marinho, por isso o número de visitantes é controlado.",
    epocaCurta: "agosto a janeiro",
    epoca: "De agosto a janeiro, período de menos chuva. Entre fevereiro e julho chove mais.",
    chegar: "De avião, saindo de Recife ou de Natal. Na chegada é cobrada uma taxa de preservação ambiental, proporcional ao tempo de permanência.",
    duracao: "4 a 7 dias",
    clima: "Tropical, em geral entre 25 °C e 30 °C o ano todo.",
    fazer: [
      "Fazer snorkel e mergulho nas águas transparentes, como as da Baía do Sancho.",
      "Observar golfinhos-rotadores a partir do mirante da Baía dos Golfinhos.",
      "Visitar o Projeto Tamar, dedicado à conservação das tartarugas marinhas.",
      "Ver o pôr do sol na região da Vila dos Remédios."
    ],
    dica: "Reserve voo e hospedagem com bastante antecedência: a procura é alta e a oferta de quartos é limitada.",
    hoteis: [
      {
        nome: "Pousada Maravilha",
        tipo: "Pousada",
        faixa: "$$$",
        desc: "Uma das pousadas mais conhecidas da ilha, no fim da rodovia, perto da Baía do Sueste.",
        itens: ["Perto da Baía do Sueste"]
      },
      {
        nome: "Pousada do Vale",
        tipo: "Pousada",
        faixa: "$$",
        desc: "Pousada com 11 suítes, inaugurada em 2016, a uma curta caminhada da Vila dos Remédios.",
        itens: ["11 suítes", "Perto da Vila dos Remédios"]
      }
    ]
  },
  {
    id: "chapada",
    nome: "Chapada dos Veadeiros",
    local: "Goiás",
    regiao: "Centro-Oeste",
    exp: "natureza",
    expRotulo: "Natureza",
    orc: "$$",
    img: "img/chapada.jpg",
    alt: "Cachoeira com várias quedas sobre rochas e uma piscina natural onde pessoas nadam",
    legenda: "Cachoeiras e trilhas no Cerrado.",
    resumo: "Cachoeiras, cânions e trilhas no coração do Cerrado, a poucas horas de Brasília.",
    sobre: "A Chapada dos Veadeiros fica no norte de Goiás, em pleno Cerrado, um dos biomas mais ricos em biodiversidade do país. O Parque Nacional protege cânions, cachoeiras e campos de altitude, e as vilas de Alto Paraíso de Goiás e São Jorge servem de base para as trilhas.",
    epocaCurta: "maio a setembro",
    epoca: "De maio a setembro (época seca), quando as trilhas ficam mais seguras e as águas, mais claras. De novembro a março chove bastante e o acesso a algumas trilhas pode ser restrito.",
    chegar: "De carro a partir de Brasília, cerca de 230 km até Alto Paraíso de Goiás. O aeroporto de Brasília é o mais usado por quem vem de longe.",
    duracao: "3 a 5 dias",
    clima: "Dias quentes e secos na estiagem, com noites frescas. No verão, chuvas fortes e frequentes.",
    fazer: [
      "Caminhar até os Saltos do Rio Preto, com quedas de 80 m e 120 m.",
      "Banhar-se nas piscinas naturais do Vale da Lua, esculpidas pelo rio na rocha.",
      "Fazer a trilha dos cânions dentro do Parque Nacional.",
      "Conhecer a vila de São Jorge, porta de entrada do parque."
    ],
    dica: "Consulte as regras de visitação do parque antes de ir: o acesso a algumas trilhas depende de ingresso, agendamento ou guia credenciado.",
    hoteis: [
      {
        nome: "Pousada Inácia",
        tipo: "Pousada de luxo",
        faixa: "$$$",
        desc: "Pousada em zona rural, entre Alto Paraíso e São Jorge, com piscinas (uma delas termal), banho turco e camas king-size. As reservas são feitas pelo WhatsApp e pelo Instagram.",
        itens: ["Piscina termal", "Banho turco", "Parquinho infantil"]
      },
      {
        nome: "Pousada Recanto da Grande Paz",
        tipo: "Pousada",
        faixa: "$$",
        desc: "Pousada perto do centro de Alto Paraíso, com piscina e jardins amplos. O chalé mais barato tem ventilador de teto, sem ar-condicionado.",
        itens: ["Piscina", "Jardins", "Área de redes"]
      }
    ]
  },
  {
    id: "amazonia",
    nome: "Amazônia",
    busca: "amazonia manaus",
    local: "Amazonas",
    regiao: "Norte",
    exp: "natureza",
    expRotulo: "Natureza",
    orc: "$$",
    img: "img/amazonia.jpg",
    alt: "Vila ribeirinha com casas coloridas, barcos e palmeiras na margem de um rio",
    legenda: "Rios, vilas e floresta lado a lado.",
    resumo: "Passeios de barco, vilas ribeirinhas e hospedagem em lodges na maior floresta tropical do mundo.",
    sobre: "A Amazônia abriga a maior floresta tropical do planeta e a maior bacia hidrográfica do mundo. Manaus é o principal ponto de partida: de lá saem passeios de barco, estadias em lodges na floresta e visitas a comunidades ribeirinhas. A cidade também tem atrações culturais, como o Teatro Amazonas.",
    epocaCurta: "agosto a novembro",
    epoca: "Entre dezembro e maio chove mais e os rios sobem. De agosto a novembro o nível baixa, aparecem praias de rio e as trilhas a pé ficam mais fáceis.",
    chegar: "De avião até Manaus (aeroporto Eduardo Gomes), com voos de várias capitais. De lá, os passeios seguem de barco, lancha ou carro.",
    duracao: "5 a 7 dias",
    clima: "Quente e úmido o ano todo, com chuvas frequentes.",
    fazer: [
      "Ver o Encontro das Águas, onde o Rio Negro e o Solimões correm lado a lado.",
      "Visitar o Teatro Amazonas, símbolo do ciclo da borracha.",
      "Passear de barco pelos igarapés e visitar comunidades ribeirinhas.",
      "Fazer uma trilha guiada na floresta para observar aves e plantas."
    ],
    dica: "Use roupas leves de manga longa, repelente e capa de chuva, e contrate sempre guias e operadores credenciados.",
    hoteis: [
      {
        nome: "Juma Lodge",
        tipo: "Lodge na floresta",
        faixa: "$$$",
        desc: "Eco-lodge de luxo em Autazes, na região de Manaus, com bangalôs sobre palafitas no lago e varandas privativas.",
        itens: ["Bangalôs sobre palafitas", "Varanda privativa", "Passeios guiados"]
      },
      {
        nome: "Hotel Saint Paul Manaus",
        tipo: "Hotel",
        faixa: "$$",
        desc: "Hotel no Centro de Manaus, a cerca de duas quadras do Teatro Amazonas, com 70 quartos com ar-condicionado.",
        itens: ["Piscina", "Academia", "Wi-Fi", "Restaurante 24 h"]
      }
    ]
  },
  {
    id: "ouropreto",
    nome: "Ouro Preto",
    local: "Minas Gerais",
    regiao: "Sudeste",
    exp: "cultura",
    expRotulo: "Cultura",
    orc: "$",
    img: "img/cidade-historica.jpg",
    alt: "Igreja barroca amarela e branca entre casarios coloniais e morros verdes",
    legenda: "Arquitetura barroca e ladeiras de pedra.",
    resumo: "Patrimônio da Humanidade, com arquitetura barroca, museus e ladeiras históricas.",
    sobre: "Nascida no auge do ciclo do ouro, no início do século XVIII, Ouro Preto foi uma das primeiras cidades brasileiras reconhecidas como Patrimônio Mundial pela UNESCO, em 1980. Suas igrejas barrocas, praças e casarões guardam obras de Aleijadinho e de outros artistas do período.",
    epocaCurta: "maio a setembro",
    epoca: "De maio a setembro, com dias secos e noites frescas. De dezembro a março chove bastante e as ladeiras de pedra ficam escorregadias.",
    chegar: "De carro ou ônibus a partir de Belo Horizonte, cerca de 100 km (em torno de 2 horas).",
    duracao: "2 a 3 dias",
    clima: "De montanha: dias agradáveis e noites frias, principalmente de junho a agosto.",
    fazer: [
      "Visitar a Igreja de São Francisco de Assis, com projeto de Aleijadinho.",
      "Passear pela Praça Tiradentes e conhecer o Museu da Inconfidência.",
      "Descer à Mina do Chico Rei, uma antiga mina de ouro.",
      "Provar a culinária mineira: tutu de feijão, feijão-tropeiro e doces."
    ],
    dica: "Use calçado fechado e confortável: as ruas são de pedra e têm ladeiras íngremes, o que dificulta o passeio para quem tem mobilidade reduzida.",
    hoteis: [
      {
        nome: "Grande Hotel de Ouro Preto",
        tipo: "Hotel",
        faixa: "$$",
        desc: "Hotel central com projeto de Oscar Niemeyer, piscina e restaurante com vista da cidade. Tem quartos para famílias de até 5 pessoas.",
        itens: ["Piscina", "Restaurante com vista", "Quartos para famílias"]
      },
      {
        nome: "Pouso do Chico Rey",
        tipo: "Pousada",
        faixa: "$",
        desc: "Pousada em casarão de estilo colonial, na parte alta do centro histórico, com jardim e piscina externa.",
        itens: ["Piscina", "Jardim", "Café da manhã"]
      }
    ]
  },
  {
    id: "pantanal",
    nome: "Pantanal",
    local: "Mato Grosso e Mato Grosso do Sul",
    regiao: "Centro-Oeste",
    exp: "natureza",
    expRotulo: "Natureza",
    orc: "$$$",
    img: "img/pantanal.jpg",
    alt: "Vista aérea de um rio e lagoas cercados por mata no Pantanal",
    legenda: "Safári de fauna a céu aberto.",
    resumo: "Maior planície alagável do planeta, famosa pela observação de onças-pintadas e aves.",
    sobre: "O Pantanal é a maior planície alagável do planeta e abriga uma das maiores concentrações de vida selvagem do continente. É um dos melhores lugares do mundo para ver onça-pintada, jacaré, capivara e aves como o tuiuiú, símbolo da região.",
    epocaCurta: "maio a setembro",
    epoca: "De maio a setembro (seca), quando é mais fácil ver animais perto da água e as estradas ficam transitáveis. De outubro a abril, na época das chuvas e da cheia, predominam os passeios de barco.",
    chegar: "Pelo lado de Mato Grosso, via Cuiabá e Poconé, onde começa a Transpantaneira. Pelo lado de Mato Grosso do Sul, via Campo Grande ou Corumbá.",
    duracao: "4 a 6 dias",
    clima: "Quente, com chuvas concentradas entre outubro e março. Na seca, as noites podem ser frescas.",
    fazer: [
      "Fazer safári de barco na região de Porto Jofre em busca de onças-pintadas.",
      "Percorrer a Transpantaneira, estrada de terra com mais de cem pontes de madeira.",
      "Observar aves, como o tuiuiú e a arara-azul.",
      "Cavalgar ou caminhar com guia pelas fazendas-pousada."
    ],
    dica: "A maior parte dos passeios é organizada por pousadas e fazendas, que cuidam de hospedagem, refeições e saídas guiadas. Escolha operadores credenciados.",
    hoteis: [
      {
        nome: "Pousada Piuval",
        tipo: "Pousada",
        faixa: "$$$",
        desc: "Pousada no início da Transpantaneira, em Poconé, com piscina, quartos com ar-condicionado e passeios a cavalo, de bicicleta e de barco.",
        itens: ["Piscina", "Ar-condicionado", "Playground"]
      },
      {
        nome: "Santa Rosa Pantanal Hotel",
        tipo: "Hotel boutique",
        faixa: "$$$",
        desc: "Hotel boutique em Porto Jofre, perto do Parque Estadual Encontro das Águas, com 23 chalés-suíte e píer.",
        itens: ["Piscina", "Sala de estar", "Passeios"]
      }
    ]
  },
  {
    id: "lencois",
    nome: "Lençóis Maranhenses",
    local: "Maranhão",
    regiao: "Nordeste",
    exp: "natureza",
    expRotulo: "Natureza",
    orc: "$$",
    img: "img/lencois.jpg",
    alt: "Vista aérea de dunas de areia clara com lagoas de água azul-esverdeada entre elas e vegetação verde ao lado",
    legenda: "Dunas brancas e lagoas azuis.",
    resumo: "Dunas brancas e lagoas de água cristalina que se formam com a chuva, em uma paisagem que lembra lençóis estendidos.",
    sobre: "O Parque Nacional dos Lençóis Maranhenses reúne um enorme campo de dunas de areia clara, com inúmeras lagoas de água da chuva entre elas. A base para visitar a região costuma ser Barreirinhas, de onde saem passeios em veículos 4x4 e de barco pelo Rio Preguiças.",
    epocaCurta: "junho a setembro",
    epoca: "As lagoas ficam mais cheias e azuis de junho a setembro, logo depois da época de chuvas (janeiro a junho). De outubro a dezembro, muitas secam.",
    chegar: "Voo até São Luís e depois cerca de 260 km por estrada até Barreirinhas (4 a 5 horas). Dentro do parque, o acesso às dunas é feito em veículos 4x4.",
    duracao: "3 a 4 dias",
    clima: "Quente o ano todo, com chuvas concentradas entre janeiro e junho.",
    fazer: [
      "Caminhar pelas dunas até as lagoas Azul e Bonita e tomar banho.",
      "Descer o Rio Preguiças de barco, passando por pequenos vilarejos.",
      "Ver o pôr do sol do alto das dunas.",
      "Provar peixes e frutos do mar da culinária maranhense."
    ],
    dica: "Leve chapéu, óculos escuros e protetor solar: a areia clara reflete bastante o sol. Faça os passeios com guias credenciados.",
    hoteis: [
      {
        nome: "Porto Preguiças Resort",
        tipo: "Resort",
        faixa: "$$",
        desc: "Resort às margens do Rio Preguiças, a cerca de 3 km do centro de Barreirinhas, com quartos amplos e café da manhã incluso.",
        itens: ["Piscinas", "Ar-condicionado", "Café da manhã", "Restaurante"]
      },
      {
        nome: "Pousada Lins",
        tipo: "Pousada",
        faixa: "$",
        desc: "Pousada econômica em Barreirinhas, perto dos restaurantes da orla e das agências de passeio.",
        itens: ["Ar-condicionado", "Piscina"]
      }
    ]
  },
  {
    id: "foz",
    nome: "Foz do Iguaçu",
    local: "Paraná",
    regiao: "Sul",
    exp: "natureza",
    expRotulo: "Natureza",
    orc: "$$",
    img: "img/foz.jpg",
    alt: "Cataratas do Iguaçu ao entardecer, com a água caindo em véu suave, névoa e floresta ao fundo",
    legenda: "Cataratas e floresta na fronteira.",
    resumo: "Cataratas gigantes, floresta preservada e o encontro de três países em uma só viagem.",
    sobre: "As Cataratas do Iguaçu formam um conjunto de cerca de 275 quedas-d'água na fronteira entre o Brasil e a Argentina, dentro de um parque nacional reconhecido pela UNESCO como Patrimônio Natural da Humanidade. A cidade também tem a Usina de Itaipu, o Parque das Aves e o Marco das Três Fronteiras, onde se encontram Brasil, Argentina e Paraguai.",
    epocaCurta: "o ano todo",
    epoca: "O ano todo. De dezembro a março chove mais e as quedas ficam mais volumosas. De abril a setembro o tempo é mais ameno.",
    chegar: "De avião até o Aeroporto Internacional de Foz do Iguaçu, com voos de várias capitais. O parque fica a menos de 30 km do centro.",
    duracao: "3 dias",
    clima: "Subtropical, com verões quentes e úmidos e invernos amenos.",
    fazer: [
      "Percorrer a trilha das Cataratas, no lado brasileiro, até a passarela sobre a Garganta do Diabo.",
      "Visitar o Parque das Aves e seus viveiros.",
      "Conhecer a Usina de Itaipu.",
      "Ver o pôr do sol no Marco das Três Fronteiras."
    ],
    dica: "O trajeto principal do lado brasileiro é pavimentado e tem passarelas. Para visitar o lado argentino, leve documento de identidade válido e confira as regras da fronteira.",
    hoteis: [
      {
        nome: "Belmond Hotel das Cataratas",
        tipo: "Hotel de luxo",
        faixa: "$$$",
        desc: "Único hotel dentro do Parque Nacional do Iguaçu, no lado brasileiro, com acesso antecipado às trilhas e aos mirantes.",
        itens: ["Piscina aquecida", "Spa", "Academia", "Quadra de tênis"]
      },
      {
        nome: "Rafain Palace Hotel & Convention Center",
        tipo: "Hotel",
        faixa: "$$",
        desc: "Hotel com 270 apartamentos e grande área verde, apontado em guias como bom custo-benefício.",
        itens: ["Três piscinas", "Spa", "Academia", "Espaço infantil"]
      }
    ]
  },
  {
    id: "rio",
    nome: "Rio de Janeiro",
    local: "Rio de Janeiro",
    regiao: "Sudeste",
    exp: "praia",
    expRotulo: "Praia e cidade",
    orc: "$$$",
    img: "img/rio.jpg",
    alt: "Vista aérea da Baía de Guanabara com o Pão de Açúcar, barcos ancorados, prédios na orla e morros ao fundo",
    legenda: "Praias, morros e mar na mesma vista.",
    resumo: "Praias famosas, montanhas dentro da cidade, cultura e vistas de tirar o fôlego.",
    sobre: "O Rio combina praias urbanas, florestas e morros de granito em uma mesma paisagem, reconhecida pela UNESCO como Patrimônio Mundial em 2012. Entre os cartões-postais estão o Pão de Açúcar, o Corcovado com o Cristo Redentor, as praias de Copacabana e Ipanema e o Parque Nacional da Tijuca.",
    epocaCurta: "abril a junho e setembro a outubro",
    epoca: "De abril a junho e de setembro a outubro, com temperaturas mais amenas e menos chuva. O verão (dezembro a março) é quente e movimentado.",
    chegar: "De avião, pelos aeroportos do Galeão (internacional) e Santos Dumont (voos nacionais), ou de ônibus a partir de São Paulo, em cerca de 6 horas.",
    duracao: "4 a 6 dias",
    clima: "Tropical, com verões quentes e úmidos e invernos amenos.",
    fazer: [
      "Subir ao Corcovado para ver o Cristo Redentor e a vista da cidade.",
      "Ir ao Pão de Açúcar de bondinho, de preferência no fim da tarde.",
      "Caminhar pela orla de Copacabana e Ipanema e ver o pôr do sol no Arpoador.",
      "Visitar o Jardim Botânico, a Floresta da Tijuca e o centro histórico."
    ],
    dica: "Compre com antecedência os ingressos do Pão de Açúcar e do Corcovado, evite os horários de pico e cuide dos pertences em locais cheios.",
    hoteis: [
      {
        nome: "Copacabana Palace",
        tipo: "Hotel",
        faixa: "$$$",
        desc: "Hotel clássico de Copacabana, com 239 apartamentos e suítes, piscina, spa e o Teatro Copacabana Palace.",
        itens: ["Piscina", "Spa", "Academia", "Quadra de tênis"]
      },
      {
        nome: "Santa Teresa Hotel RJ – MGallery",
        tipo: "Hotel",
        faixa: "$$$",
        desc: "Hotel em Santa Teresa instalado em uma antiga fazenda de café de 1850, com 44 quartos e piscina voltada para a Baía de Guanabara.",
        itens: ["Piscina", "Spa", "Restaurante"]
      }
    ]
  },
  {
    id: "salvador",
    nome: "Salvador",
    local: "Bahia",
    regiao: "Nordeste",
    exp: "cultura",
    expRotulo: "Cultura",
    orc: "$$",
    img: "img/salvador.jpg",
    alt: "Pôr do sol sobre o mar em Salvador, com a torre do Elevador Lacerda à direita, uma fonte na praça e barcos no porto",
    legenda: "Casarões coloridos e história à beira-mar.",
    resumo: "Primeira capital do Brasil, com centro histórico colorido, música, culinária afro-baiana e praias.",
    sobre: "Salvador foi a primeira capital do Brasil e é um dos principais centros da cultura afro-brasileira. O Pelourinho, no centro histórico, tem casarões coloridos e igrejas barrocas e foi reconhecido pela UNESCO como Patrimônio Mundial em 1985. A cidade também é conhecida pela música, pelo carnaval e pela culinária baiana, com acarajé, moqueca e vatapá.",
    epocaCurta: "setembro a março",
    epoca: "De setembro a março, com mais sol e menos chuva. Entre abril e julho chove mais. O carnaval, em fevereiro ou março, é a época mais disputada.",
    chegar: "De avião, pelo Aeroporto Internacional de Salvador, com voos de todo o país. O centro histórico fica a cerca de 30 km do aeroporto.",
    duracao: "4 a 5 dias",
    clima: "Tropical e quente o ano todo, em geral entre 25 °C e 30 °C.",
    fazer: [
      "Passear pelo Pelourinho e visitar a Igreja e Convento de São Francisco, com interior coberto de ouro.",
      "Pegar o Elevador Lacerda, que liga a Cidade Alta à Cidade Baixa.",
      "Ver o pôr do sol no Farol da Barra.",
      "Provar acarajé e moqueca e conhecer o Mercado Modelo."
    ],
    dica: "O centro histórico tem ladeiras e calçamento irregular. Para ir da Cidade Baixa à Cidade Alta, use o Elevador Lacerda ou o Plano Inclinado Gonçalves.",
    hoteis: [
      {
        nome: "Villa Bahia",
        tipo: "Hotel",
        faixa: "$$$",
        desc: "Hotel no Pelourinho, ao lado da Igreja de São Francisco, com quartos decorados individualmente com antiguidades e artesanato.",
        itens: ["Centro histórico", "Decoração com antiguidades"]
      },
      {
        nome: "Pousada do Baluarte",
        tipo: "Pousada",
        faixa: "$",
        desc: "Pousada atrás da praça da igreja, em área residencial, descrita em guias como boa, bonita e barata.",
        itens: ["Econômica", "Área residencial"]
      }
    ]
  },
  {
    id: "gramado",
    nome: "Gramado",
    local: "Rio Grande do Sul",
    regiao: "Sul",
    exp: "cultura",
    expRotulo: "Cultura",
    orc: "$$$",
    img: "img/gramado.jpg",
    alt: "Avenida de Gramado ao entardecer, com construções de estilo alpino em madeira, relógio de cuco e torre de igreja ao fundo",
    legenda: "Chalés, pinheiros e clima de serra.",
    resumo: "Cidade de serra com clima frio, arquitetura de inspiração europeia, chocolate e o famoso Natal Luz.",
    sobre: "Gramado fica na Serra Gaúcha, a cerca de 800 m de altitude, e foi colonizada por imigrantes europeus, sobretudo alemães e italianos, o que aparece na arquitetura e na gastronomia. A cidade é conhecida pelos chocolates, pelo fondue, pelo Festival de Cinema, em agosto, e pelo Natal Luz, com decoração e espetáculos no fim do ano.",
    epocaCurta: "junho a agosto e novembro a janeiro",
    epoca: "De junho a agosto, para quem gosta de frio (as temperaturas podem chegar perto de 0 °C), e de novembro a janeiro, época do Natal Luz.",
    chegar: "De carro ou ônibus a partir de Porto Alegre, cerca de 115 km (em torno de 2 horas). O aeroporto de Porto Alegre é o principal acesso para quem vem de longe.",
    duracao: "3 a 4 dias",
    clima: "Subtropical de altitude: verões amenos e invernos frios, com possibilidade de geada.",
    fazer: [
      "Passear pela Rua Coberta e pela Avenida Borges de Medeiros.",
      "Visitar o Lago Negro, cercado de árvores.",
      "Conhecer fábricas e lojas de chocolate.",
      "Ir a Canela e ver a Cascata do Caracol."
    ],
    dica: "Leve agasalhos mesmo fora do inverno e reserve a hospedagem com antecedência na alta temporada (julho e fim de ano).",
    hoteis: [
      {
        nome: "Hotel Casa da Montanha",
        tipo: "Hotel",
        faixa: "$$$",
        desc: "Hotel na Avenida Borges de Medeiros, em estilo rústico-romântico, com spa, piscina interna, chá da tarde incluso e café da manhã reforçado.",
        itens: ["Spa", "Piscina interna", "Chá da tarde", "Café da manhã"]
      },
      {
        nome: "Hotel Vovó Carolina",
        tipo: "Hotel",
        faixa: "$",
        desc: "Hotel na Avenida Borges de Medeiros, com piso e móveis de madeira, café da manhã com receitas de família e alguns quartos com varanda.",
        itens: ["Café da manhã caseiro", "Varanda em alguns quartos"]
      }
    ]
  }
];

/* Rótulos das faixas de preço (usados na janela de detalhes) */
window.FAIXAS = {
  "$": "$ – econômico",
  "$$": "$$ – intermediário",
  "$$$": "$$$ – premium"
};
