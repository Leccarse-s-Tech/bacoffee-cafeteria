export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetadataItem {
  readonly label: string;
  readonly value: string;
}

export interface FoodCarouselItem {
  readonly id: string;
  readonly title: string;
  readonly image: string;
  readonly alt: string;
  readonly objectPosition?: string;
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
    'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20o%20card%C3%A1pio%20completo%20da%20Bacoffee.',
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
  { label: 'Horários', value: 'Ter a Sex 09h às 19h30, Sáb 08h às 19h, Dom 08h às 12h' },
  { label: 'Faixa de preço', value: 'R$ 40 a R$ 60 por pessoa' },
];

export const FOOD_CAROUSEL_ITEMS: readonly FoodCarouselItem[] = [
  {
    id: 'avocado-pao-de-queijo',
    title: 'Avocado Toast e Minipães de Queijo',
    image: 'assets/images/food-01-avocado-pao-de-queijo.webp',
    alt: 'Prato verde sálvia da Bacoffee com avocado toast, minipães de queijo, doce de leite e xícara azul-marinho.',
  },
  {
    id: 'pistacchioccino',
    title: 'Pistacchioccino',
    image: 'assets/images/food-02-pistacchioccino.webp',
    alt: 'Taça de Pistacchioccino da Bacoffee com borda de creme de pistache e chantilly sobre jogo americano verde.',
  },
  {
    id: 'torta-cookie-nutella',
    title: 'Torta Cookie com Nutella',
    image: 'assets/images/food-03-torta-cookie-nutella.webp',
    alt: 'Fatia de Torta Cookie com Nutella servida em prato estampado da Bacoffee com lavanda ao fundo.',
  },
  {
    id: 'bolo-artesanal-cafe',
    title: 'Bolo Artesanal e Café Filtrado',
    image: 'assets/images/food-04-bolo-limao-cafe.webp',
    alt: 'Fatia de bolo artesanal de limão com cobertura cremosa e café filtrado em jarra de vidro ao fundo.',
  },
  {
    id: 'pao-italiano-artesanal',
    title: 'Pão Italiano Artesanal',
    image: 'assets/images/food-05-pao-italiano.webp',
    alt: 'Pão italiano artesanal fatiado sobre tábua de madeira na mesa da Bacoffee.',
    objectPosition: '48% 50%',
  },
  {
    id: 'cafe-expresso',
    title: 'Café Expresso',
    image: 'assets/images/food-06-cafe-expresso.webp',
    alt: 'Xícara cerâmica de café expresso sobre pires verde escuro e grãos de café na mesa da Bacoffee.',
  },
  {
    id: 'mesa-de-brunch',
    title: 'Mesa de Brunch',
    image: 'assets/images/food-07-mesa-brunch.webp',
    alt: 'Mesa posta na Bacoffee com dois toasts artesanais, cappuccino gelado e café.',
  },
  {
    id: 'tostado-de-parma',
    title: 'Tostado de Parma',
    image: 'assets/images/food-08-tostado-parma-soda.webp',
    alt: 'Tostado de Parma servido em prato escuro fosco acompanhado de soda artesanal sobre jogo americano verde.',
  },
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
