export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetadataItem {
  readonly label: string;
  readonly value: string;
}

export interface PillarItem {
  readonly title: string;
  readonly description: string;
}

export interface MenuItem {
  readonly name: string;
  readonly description: string;
}

export interface MenuCategory {
  readonly id: string;
  readonly label: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly items: readonly MenuItem[];
}

export interface BrunchEventPanel {
  readonly id: string;
  readonly overline: string;
  readonly title: string;
  readonly copy: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export interface GoogleReview {
  readonly author: string;
  readonly rating: 5;
  readonly text: string;
  readonly column: 1 | 2 | 3;
}

export interface OpeningHourRow {
  readonly day: string;
  readonly hours: string;
  readonly closed?: boolean;
}

export const BUSINESS_INFO = {
  name: 'BACOFFEE',
  subtitle: 'CAFETERIA',
  fullName: 'BACOFFEE CAFETERIA',
  shortTagline: 'Cafés especiais e brunch aos domingos no Centro de Guarulhos.',
  addressFull: 'Av. Salgado Filho, 1155, Centro, Guarulhos, SP, 07115-000',
  addressShort: 'Av. Salgado Filho, 1155',
  addressFooter: 'Av. Salgado Filho, 1155, Centro, Guarulhos, SP',
  phoneDisplay: '(11) 91360-3173',
  instagramHandle: '@bacoffeecafeteria',
  instagramUrl: 'https://www.instagram.com/bacoffeecafeteria/',
  googleMapsUrl:
    'https://www.google.com/maps/place/BACOFFEE+CAFETERIA/@-23.4556688,-46.536533,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef7f4ed1bdb69:0x142c132aa48e7271!8m2!3d-23.4556737!4d-46.5339581!16s%2Fg%2F11tjb5mpwn',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=BACOFFEE+CAFETERIA,+Av.+Salgado+Filho,+1155,+Guarulhos+-+SP&output=embed',
  ratingValue: '4,8',
  reviewCount: '445',
  priceRange: 'R$ 40 a R$ 60 por pessoa',
  whatsappHeaderUrl:
    'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Bacoffee%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.',
  whatsappHeroReserveUrl:
    'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20fazer%20uma%20reserva%20na%20Bacoffee.',
  whatsappMenuUrl:
    'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20o%20card%C3%A1pio%20do%20dia%20da%20Bacoffee.',
  whatsappVisitUrl:
    'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Bacoffee%20e%20quero%20falar%20com%20voc%C3%AAs.',
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Visite', href: '#visite' },
];

export const FOOTER_LINKS: readonly NavLink[] = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'A Casa', href: '#a-casa' },
  { label: 'Brunch e Eventos', href: '#brunch-eventos' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Visite', href: '#visite' },
];

export const HERO_METADATA: readonly HeroMetadataItem[] = [
  { label: 'Horários', value: 'Ter a Sex 09h às 19h30 · Sáb 08h às 19h · Dom 08h às 12h' },
  { label: 'Faixa de preço', value: 'R$ 40 a R$ 60 por pessoa' },
  { label: 'Endereço', value: 'Av. Salgado Filho, 1155' },
];

export const PILLARS: readonly PillarItem[] = [
  {
    title: 'Cafés especiais na medida',
    description: 'Quentes ou gelados, com escolha de leite e sabores.',
  },
  {
    title: 'Dois pavimentos e cobertura',
    description: 'Mesas internas, área externa, livros e jogos.',
  },
  {
    title: 'Notebook e pet bem-vindos',
    description: 'Wi-Fi gratuito e salão confortável para trabalhar.',
  },
  {
    title: 'Casa acolhedora',
    description: 'Empreendedoras locais, acessibilidade e espaço seguro.',
  },
];

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: 'cafes-e-bebidas',
    label: 'Cafés e Bebidas',
    image: 'assets/images/menu-cafes.webp',
    imageAlt: 'Cappuccino gelado cremoso em taça transparente e expresso em xícara verde musgo sobre mesa de madeira.',
    items: [
      {
        name: 'Cafés Especiais Micro Lote',
        description: 'Bebida quente ou fria, com escolha de leite e sabores.',
      },
      {
        name: 'Café Expresso',
        description: 'Extração equilibrada com grãos selecionados.',
      },
      {
        name: 'Pistacchioccino',
        description: 'Receita da casa servida quente ou gelada.',
      },
      {
        name: 'Cappuccino Gelado',
        description: 'Cremoso e refrescante, favorito entre os clientes.',
      },
      {
        name: 'Seleção de Chás',
        description: 'Infusões quentes e aromáticas.',
      },
      {
        name: 'Bebidas Alcoólicas e Cervejas',
        description: 'Opções para acompanhar o fim de tarde.',
      },
    ],
  },
  {
    id: 'brunch-e-salgados',
    label: 'Brunch e Salgados',
    image: 'assets/images/menu-brunch.webp',
    imageAlt: 'Avocado toast com ovos mexidos e minipães de queijo servidos em prato verde musgo.',
    items: [
      {
        name: 'Avocado Toast',
        description: 'Torrada artesanal com abacate preparada na hora.',
      },
      {
        name: 'Tostado de Parma',
        description: 'Pão crocante e recheio bem servido.',
      },
      {
        name: 'Torrada com Cogumelos',
        description: 'Pão artesanal dourado com cogumelos.',
      },
      {
        name: 'Torrada com Presunto',
        description: 'Clássico da cozinha para acompanhar seu café.',
      },
      {
        name: 'Ovos Mexidos e Torrada',
        description: 'Cremosos, feitos na hora sobre pão tostado.',
      },
      {
        name: 'Pão na Chapa',
        description: 'Simples, quente e crocante para acompanhar o expresso.',
      },
      {
        name: 'Waffle de Pão de Queijo',
        description: 'Massa de pão de queijo dourada no formato waffle.',
      },
      {
        name: 'Porção de 6 Minipães de Queijo',
        description: 'Quentinhos para dividir na mesa.',
      },
    ],
  },
  {
    id: 'doces-e-confeitaria',
    label: 'Doces e Confeitaria',
    image: 'assets/images/menu-doces.webp',
    imageAlt: 'Fatia de torta cookie com creme de avelã servida ao lado de café expresso.',
    items: [
      {
        name: 'Torta Cookie com Nutella',
        description: 'Assinatura da vitrine, servida morna com creme de avelã.',
      },
      {
        name: 'Bolos e Sobremesas Artesanais',
        description: 'Preparos do dia para acompanhar cafés e chás.',
      },
    ],
  },
  {
    id: 'opcoes-e-personalizacao',
    label: 'Opções e Personalização',
    image: 'assets/images/menu-opcoes.webp',
    imageAlt: 'Café gelado, café quente em xícara verde musgo e torrada com cogumelos sobre jogo americano sálvia.',
    items: [
      {
        name: 'Bebidas sob Medida',
        description: 'Escolha temperatura (quente ou fria), tipos de leite e sabores.',
      },
      {
        name: 'Opções Veganas',
        description: 'Preparos sem ingredientes de origem animal.',
      },
      {
        name: 'Opções Vegetarianas',
        description: 'Toasts, acompanhamentos e bebidas ao longo do dia.',
      },
      {
        name: 'Cardápio Infantil',
        description: 'Opções para crianças, com cadeirinhas altas no salão.',
      },
    ],
  },
];

export const HOUSE_TAGS: readonly string[] = [
  'Dois pavimentos e cobertura',
  'Livros e jogos no salão',
  'Wi-Fi e mesas para notebook',
  'Pet friendly',
  'Entrada e banheiro acessíveis',
  'Espaço seguro LGBTQ+',
];

export const BRUNCH_AND_EVENTS: readonly BrunchEventPanel[] = [
  {
    id: 'brunch-domingo',
    overline: 'DOMINGOS DAS 08H ÀS 12H',
    title: 'Café da manhã demorado e mesa farta aos domingos.',
    copy: 'Toasts na chapa, ovos mexidos, waffle de pão de queijo, cafés e doces para dividir com quem você gosta. Chegue cedo ou reserve sua mesa pelo WhatsApp.',
    ctaLabel: 'Reservar mesa para o brunch',
    ctaHref:
      'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20reservar%20mesa%20para%20o%20brunch%20de%20domingo%20na%20Bacoffee.',
  },
  {
    id: 'espaco-privativo',
    overline: 'RESERVAS E COMEMORAÇÕES',
    title: 'Espaço privativo para aniversários e encontros.',
    copy: 'A casa recebe reservas e conta com espaço reservado para celebrações, aniversários e cafés de equipe.',
    ctaLabel: 'Consultar disponibilidade de espaço',
    ctaHref:
      'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20disponibilidade%20do%20espa%C3%A7o%20privativo%20para%20evento%20na%20Bacoffee.',
  },
];

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    author: 'Weber de Queiroz',
    rating: 5,
    column: 1,
    text: 'Minha experiência na Bacoffee, em Guarulhos, foi simplesmente excelente! Desde a chegada, tudo me agradou. O atendimento foi impecável, com muita atenção, simpatia e cordialidade, fazendo com que a experiência fosse ainda mais agradável. O ambiente é muito aconchegante, agradável e bem cuidado, perfeito para desfrutar de um bom café, colocar a conversa em dia ou simplesmente fazer uma pausa na correria do dia a dia. Outro ponto que merece destaque é a variedade de opções oferecidas. Tudo muito convidativo, com sabores deliciosos e uma qualidade que faz toda a diferença. A localização também é excelente, tornando o acesso fácil e contribuindo ainda mais para a experiência positiva. É muito bom encontrar estabelecimentos que demonstram cuidado em cada detalhe e preocupação genuína com a satisfação dos clientes. Na Bacoffee, encontrei um conjunto de qualidades que fazem a diferença: atendimento, ambiente, localização, variedade e, principalmente, sabor! Estão todos de parabéns! Continuem com esse excelente trabalho e com esse carinho no atendimento. Com certeza voltarei muitas outras vezes e farei questão de indicar a Bacoffee aos amigos, familiares e conhecidos. Experiência nota 10! Recomendo de olhos fechados!',
  },
  {
    author: 'Bruna Roberta',
    rating: 5,
    column: 2,
    text: 'É um lugar extremamente aconchegante, com livros e jogos, uma cafeteria que sabe ser cafeteria, muitas opções de salgados, doces e bebidas, muitas opções de personalização como bebida quente ou fria, tipos de leite, sabores e etc. Preciso pontuar o atendimento excelente e muito atencioso, eu e uma amiga ficamos lá até depois da hora de fechar, pois, o meu banco estava com problemas e meu cartão estava bloqueado por eu ter pedido uma 2° via dias antes. Mesmo com a demora, o atendente não me apressou, foi gentil e paciente mesmo sabendo que deveria estar incomodando com a demora do pagamento. Estou muito ansiosa para retornar!',
  },
  {
    author: 'Luana Santos',
    rating: 5,
    column: 2,
    text: 'Experiência muito gostosa. Atendimento de primeira, muito atenciosos, tudo estava muito delicioso, pão italiano super crocante.!',
  },
  {
    author: 'Bruna Spada Damasceno',
    rating: 5,
    column: 3,
    text: 'Tive uma ótima experiência na Bacoffee, em Guarulhos! Pedimos o tostado de Parma, que estava muito saboroso e bem preparado. Tomei também o cappuccino gelado, que achei um pouco mais doce do que o meu gosto pessoal, mas ainda assim muito gostoso. Para finalizar, experimentamos o cookie de Nutella, que estava delicioso e foi o ponto alto da visita. O ambiente é agradável, o atendimento foi excelente e a qualidade dos produtos nos surpreendeu positivamente. Recomendo a experiência e, com certeza, voltarei em breve!',
  },
  {
    author: 'Douglas Alan',
    rating: 5,
    column: 3,
    text: 'Desejo, de coração, que essa cafeteria cresça muito e se transforme em uma grande rede! Um café excelente, pães deliciosos e produtos de extrema qualidade, merecem conquistar cada vez mais pessoas. Que venham muitas unidades e muito sucesso! É muito, muito, muito bom, parabéns, nota 1000.',
  },
];

export const OPENING_HOURS: readonly OpeningHourRow[] = [
  { day: 'Segunda-feira', hours: 'Fechado', closed: true },
  { day: 'Terça-feira a sexta-feira', hours: '09h às 19h30' },
  { day: 'Sábado', hours: '08h às 19h' },
  { day: 'Domingo', hours: '08h às 12h' },
];
