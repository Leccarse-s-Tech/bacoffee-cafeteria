export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetadataItem {
  readonly label: string;
  readonly value: string;
}

export interface PillarItem {
  readonly index: string;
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
  readonly caption: string;
  readonly items: readonly MenuItem[];
}

export interface HouseHighlight {
  readonly title: string;
  readonly description: string;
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
  readonly featured: boolean;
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
  shortTagline: 'Cafés especiais micro lote e brunch aos domingos no Centro de Guarulhos.',
  addressFull: 'Av. Salgado Filho, 1155, Centro, Guarulhos, SP, 07115-000',
  addressShort: 'Av. Salgado Filho, 1155',
  addressFooter: 'Av. Salgado Filho, 1155, Centro, Guarulhos, SP',
  phoneDisplay: '(11) 91360-3173',
  instagramHandle: '@bacoffeecafeteria',
  instagramUrl: 'https://www.instagram.com/bacoffeecafeteria/',
  googleMapsUrl:
    'https://www.google.com/maps/place/BACOFFEE+CAFETERIA/@-23.4556737,-46.5339581,17z/data=!3m6!1s0x94cef7f4ed1bdb69:0x142c132aa48e7271!8m2!3d-23.4556737!4d-46.5339581!16s%2Fg%2F11tjb5mpwn',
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
  { label: 'A Casa', href: '#a-casa' },
  { label: 'Brunch e Eventos', href: '#brunch-eventos' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Visite', href: '#visite' },
];

export const HERO_METADATA: readonly HeroMetadataItem[] = [
  { label: 'Horários', value: 'Ter a Sex 09h às 19h30 · Sáb 08h às 19h · Dom 08h às 12h' },
  { label: 'Investimento médio', value: 'R$ 40 a R$ 60 por pessoa' },
  { label: 'Localização', value: 'Av. Salgado Filho, 1155' },
];

export const PILLARS: readonly PillarItem[] = [
  {
    index: '01',
    title: 'Cafés Micro Lote',
    description: 'Expresso e bebidas quentes ou geladas com personalização de leite e sabores.',
  },
  {
    index: '02',
    title: 'Dois Pavimentos e Cobertura',
    description: 'Salão aconchegante, mesas externas, livros e jogos disponíveis para a mesa.',
  },
  {
    index: '03',
    title: 'Office e Pet Friendly',
    description: 'Wi-Fi gratuito e estrutura confortável para trabalhar com notebook ou vir com seu pet.',
  },
  {
    index: '04',
    title: 'Casa Acolhedora',
    description: 'Liderada por empreendedoras locais, com acessibilidade, espaço seguro e atendimento paciente.',
  },
];

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: 'cafes-e-bebidas',
    label: 'Cafés e Bebidas',
    image: 'assets/images/menu-cafes.webp',
    imageAlt: 'Taça de cappuccino especial com cobertura cremosa sobre jogo americano verde sálvia e planta na mesa da Bacoffee.',
    caption: 'Extrações frescas, bebidas geladas e personalização de leite e sabores.',
    items: [
      {
        name: 'Cafés Especiais Micro Lote',
        description: 'Preparados na hora, com escolha de bebida quente ou fria, diferentes tipos de leite e sabores.',
      },
      {
        name: 'Café Expresso',
        description: 'Extração equilibrada com grãos selecionados para acompanhar a mesa ou a pausa do dia.',
      },
      {
        name: 'Pistacchioccino',
        description: 'Destaque da casa, servido na versão quente ou gelada.',
      },
      {
        name: 'Cappuccino Gelado',
        description: 'Cremoso e refrescante, um dos favoritos mencionados pelos clientes.',
      },
      {
        name: 'Seleção de Chás',
        description: 'Opções quentes e aromáticas para quem prefere uma pausa sem café.',
      },
      {
        name: 'Bebidas Alcoólicas e Cervejas',
        description: 'Seleção para brindar encontros, fins de tarde e celebrações.',
      },
    ],
  },
  {
    id: 'brunch-e-salgados',
    label: 'Brunch e Salgados',
    image: 'assets/images/menu-brunch.webp',
    imageAlt: 'Avocado toast com ovos mexidos e minipães de queijo servidos em prato verde musgo na Bacoffee.',
    caption: 'Toasts em pão artesanal, ovos preparados na hora e clássicos brasileiros.',
    items: [
      {
        name: 'Avocado Toast',
        description: 'Torrada com abacate preparada na hora para o café da manhã ou brunch.',
      },
      {
        name: 'Tostado de Parma',
        description: 'Pão crocante e recheio bem servido, destaque constante nas avaliações da casa.',
      },
      {
        name: 'Torrada com Cogumelos',
        description: 'Combinação saborosa em pão artesanal dourado.',
      },
      {
        name: 'Torrada com Presunto',
        description: 'Clássico da cozinha para acompanhar cafés quentes ou gelados.',
      },
      {
        name: 'Ovos Mexidos e Torrada',
        description: 'Receita de conforto no ponto certo para começar o dia sem pressa.',
      },
      {
        name: 'Pão na Chapa',
        description: 'Simples, bem feito e crocante, ideal com expresso ou café coado.',
      },
      {
        name: 'Waffle de Pão de Queijo',
        description: 'Massa de pão de queijo servida no formato waffle, quentinha e dourada.',
      },
      {
        name: 'Porção de 6 Minipães de Queijo',
        description: 'Para compartilhar na mesa ou acompanhar a conversa.',
      },
    ],
  },
  {
    id: 'doces-e-confeitaria',
    label: 'Doces e Confeitaria',
    image: 'assets/images/menu-doces.webp',
    imageAlt: 'Fatia de torta cookie com creme de avelã servida em prato verde musgo ao lado de café expresso.',
    caption: 'Doces de vitrine e receitas artesanais pensadas para harmonizar com café.',
    items: [
      {
        name: 'Torta Cookie com Nutella',
        description: 'Sobremesa assinatura muito elogiada pelos clientes como o ponto alto da visita.',
      },
      {
        name: 'Bolos e Sobremesas Artesanais',
        description: 'Seleção preparada com cuidado para harmonizar com cafés micro lote e chás.',
      },
    ],
  },
  {
    id: 'opcoes-e-personalizacao',
    label: 'Opções e Personalização',
    image: 'assets/images/menu-opcoes.webp',
    imageAlt: 'Café gelado, café quente em xícara verde musgo e torrada com cogumelos sobre jogo americano sálvia.',
    caption: 'Cuidado em cada pedido para diferentes preferências alimentares e famílias.',
    items: [
      {
        name: 'Bebidas sob Medida',
        description: 'Personalize sua bebida escolhendo temperatura (quente ou fria), tipos de leite e sabores.',
      },
      {
        name: 'Opções Veganas',
        description: 'Preparos pensados para quem busca escolhas sem ingredientes de origem animal.',
      },
      {
        name: 'Opções Vegetarianas',
        description: 'Variedade de toasts, acompanhamentos e bebidas ao longo de todo o expediente.',
      },
      {
        name: 'Cardápio Infantil',
        description: 'Opções pensadas para receber famílias e crianças com cadeirinhas altas disponíveis.',
      },
    ],
  },
];

export const HOUSE_HIGHLIGHTS: readonly HouseHighlight[] = [
  {
    title: 'Dois pavimentos, cobertura e mesas externas',
    description: 'Luz natural, madeira carvalho e plantas em cada ambiente.',
  },
  {
    title: 'Livros e jogos no salão',
    description: 'Títulos e jogos disponíveis para transformar o café em um encontro sem pressa.',
  },
  {
    title: 'Estrutura para trabalhar (Office Friendly)',
    description: 'Wi-Fi gratuito e mesas confortáveis para trazer seu notebook.',
  },
  {
    title: 'Pet Friendly',
    description: 'Seu pet é bem-vindo para acompanhar sua visita.',
  },
  {
    title: 'Acessibilidade e famílias',
    description: 'Entrada e banheiro acessíveis para cadeirantes e cadeirinhas altas para crianças.',
  },
  {
    title: 'Espaço inclusivo e seguro',
    description: 'Casa liderada por empreendedoras locais que acolhe a comunidade LGBTQ+ e oferece um ambiente seguro para pessoas transgênero.',
  },
];

export const BRUNCH_AND_EVENTS: readonly BrunchEventPanel[] = [
  {
    id: 'brunch-domingo',
    overline: 'DOMINGOS DAS 08H ÀS 12H',
    title: 'A mesa de domingo que virou ritual em Guarulhos.',
    copy: 'Aos domingos pela manhã, a casa ganha ritmo de brunch com cafés especiais micro lote, toasts artesanais, ovos mexidos, waffle de pão de queijo e sobremesas feitas para dividir. Chegue cedo ou garanta sua mesa pelo WhatsApp.',
    ctaLabel: 'Reservar mesa para o brunch',
    ctaHref:
      'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20reservar%20mesa%20para%20o%20brunch%20de%20domingo%20na%20Bacoffee.',
  },
  {
    id: 'espaco-privativo',
    overline: 'RESERVAS E COMEMORAÇÕES',
    title: 'Espaço privativo para eventos, aniversários e encontros.',
    copy: 'A Bacoffee aceita reservas e conta com espaço privativo para receber aniversários, cafés de equipe e celebrações intimistas com cardápio artesanal e atendimento dedicado.',
    ctaLabel: 'Consultar disponibilidade de espaço',
    ctaHref:
      'https://wa.me/5511913603173?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20disponibilidade%20do%20espa%C3%A7o%20privativo%20para%20evento%20na%20Bacoffee.',
  },
];

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    author: 'Weber de Queiroz',
    rating: 5,
    featured: true,
    text: 'Minha experiência na Bacoffee, em Guarulhos, foi simplesmente excelente! Desde a chegada, tudo me agradou. O atendimento foi impecável, com muita atenção, simpatia e cordialidade, fazendo com que a experiência fosse ainda mais agradável. O ambiente é muito aconchegante, agradável e bem cuidado, perfeito para desfrutar de um bom café, colocar a conversa em dia ou simplesmente fazer uma pausa na correria do dia a dia. Outro ponto que merece destaque é a variedade de opções oferecidas. Tudo muito convidativo, com sabores deliciosos e uma qualidade que faz toda a diferença. A localização também é excelente, tornando o acesso fácil e contribuindo ainda mais para a experiência positiva. É muito bom encontrar estabelecimentos que demonstram cuidado em cada detalhe e preocupação genuína com a satisfação dos clientes. Na Bacoffee, encontrei um conjunto de qualidades que fazem a diferença: atendimento, ambiente, localização, variedade e, principalmente, sabor! Estão todos de parabéns! Continuem com esse excelente trabalho e com esse carinho no atendimento. Com certeza voltarei muitas outras vezes e farei questão de indicar a Bacoffee aos amigos, familiares e conhecidos. Experiência nota 10! Recomendo de olhos fechados!',
  },
  {
    author: 'Bruna Roberta',
    rating: 5,
    featured: true,
    text: 'É um lugar extremamente aconchegante, com livros e jogos, uma cafeteria que sabe ser cafeteria, muitas opções de salgados, doces e bebidas, muitas opções de personalização como bebida quente ou fria, tipos de leite, sabores e etc. Preciso pontuar o atendimento excelente e muito atencioso, eu e uma amiga ficamos lá até depois da hora de fechar, pois, o meu banco estava com problemas e meu cartão estava bloqueado por eu ter pedido uma 2° via dias antes. Mesmo com a demora, o atendente não me apressou, foi gentil e paciente mesmo sabendo que deveria estar incomodando com a demora do pagamento. Estou muito ansiosa para retornar!',
  },
  {
    author: 'Luana Santos',
    rating: 5,
    featured: false,
    text: 'Experiência muito gostosa. Atendimento de primeira, muito atenciosos, tudo estava muito delicioso, pão italiano super crocante.!',
  },
  {
    author: 'Bruna Spada Damasceno',
    rating: 5,
    featured: false,
    text: 'Tive uma ótima experiência na Bacoffee, em Guarulhos! Pedimos o tostado de Parma, que estava muito saboroso e bem preparado. Tomei também o cappuccino gelado, que achei um pouco mais doce do que o meu gosto pessoal, mas ainda assim muito gostoso. Para finalizar, experimentamos o cookie de Nutella, que estava delicioso e foi o ponto alto da visita. O ambiente é agradável, o atendimento foi excelente e a qualidade dos produtos nos surpreendeu positivamente. Recomendo a experiência e, com certeza, voltarei em breve!',
  },
  {
    author: 'Douglas Alan',
    rating: 5,
    featured: false,
    text: 'Desejo, de coração, que essa cafeteria cresça muito e se transforme em uma grande rede! Um café excelente, pães deliciosos e produtos de extrema qualidade, merecem conquistar cada vez mais pessoas. Que venham muitas unidades e muito sucesso! É muito, muito, muito bom, parabéns, nota 1000.',
  },
];

export const OPENING_HOURS: readonly OpeningHourRow[] = [
  { day: 'Segunda-feira', hours: 'Fechado', closed: true },
  { day: 'Terça-feira a sexta-feira', hours: '09h às 19h30' },
  { day: 'Sábado', hours: '08h às 19h' },
  { day: 'Domingo', hours: '08h às 12h' },
];
