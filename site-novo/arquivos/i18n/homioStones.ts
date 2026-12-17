import { Dicionario } from './index';

/**
 * Homio Stones, a landing do produto para quem vende pedra natural.
 *
 * Gerado de scripts/site-novo/textos.cjs do repositório vdf. O português é o da
 * página avulsa; o inglês é proposta. Os dois ainda esperam a aprovação final.
 *
 * Regra de copy da casa: sem travessão. Vírgula ou ponto no lugar.
 */
const pt = {
  topo: {
    tarja: 'Homio Stones',
    titulo1: 'Esteja à frente das próximas decisões de',
    titulo2: 'compra dos seus clientes.',
    subtitulo: 'Conecte informações sobre seus compradores, histórico de negociações e processos comerciais para fortalecer sua posição como fornecedor e expandir sua atuação no mercado com mais controle e previsibilidade.',
    botao: 'Agendar demonstração',
    botaoResultados: 'Ver resultados',
    prova: 'Para exportadoras e distribuidoras de mármore, granito e quartzito. No ar hoje na Stonera, com mais de 4 mil chapas à venda.',
    etiqueta: {
      codigo: 'Bundle 4812-01',
      detalhe: '7 chapas · 3,20 × 1,90 m',
      estado: 'Disponível agora',
      origem: 'Lido do ERP há 12 min',
    },
  },
  indice: {
    voltarAoComeco: 'Homio Stones, voltar ao começo',
    marca: 'Homio',
    produto: 'Stones',
    rotulo: 'Seções desta página',
    plataforma: 'Plataforma',
    resultados: 'Resultados',
    case: 'Case',
    duvidas: 'Dúvidas',
  },
  plataforma: {
    tarja: 'A plataforma',
    titulo: 'Toda a gestão comercial em um único sistema',
    intro: 'Com a Homio Stones, centralize toda a gestão comercial da sua empresa em um único sistema, da prospecção de clientes ao relacionamento pós-venda.',
    jornada: {
      comeco: 'Prospecção',
      fim: 'Pós-venda',
    },
    relacionamento: {
      tarja: 'Relacionamento',
      titulo: 'O histórico de cada cliente trabalhando por você',
      texto1: 'Conecte o',
      destaque: 'histórico de conversas, cotações e compras',
      texto2: 'de cada cliente e utilize essas informações para:',
      itens: [
        'Automatizar o acompanhamento de propostas',
        'Sinalizar possíveis períodos de reposição',
        'Reativar compradores',
        'Apresentar novos materiais de acordo com as preferências de cada um',
      ],
      desenho: {
        titulo: 'Histórico do cliente',
        conversa: 'Conversa',
        cotacao: 'Cotação',
        compra: 'Compra',
        aviso: 'Reposição prevista',
        acao: 'Acompanhar',
      },
    },
    atendimento: {
      tarja: 'Atendimento',
      titulo: 'Atendimento ativo em diferentes fusos horários',
      texto: 'Amplie também sua capacidade de atendimento com',
      destaque: 'agentes de IA',
      itens: [
        'Comunicação sempre ativa, em diferentes fusos horários',
        'Qualificação de novas demandas',
        'Oportunidades encaminhadas à equipe comercial',
      ],
      desenho: {
        titulo: 'Agente de IA',
        estado: 'Ativo',
        brasil: 'Brasil',
        horaBrasil: '09:00',
        eua: 'EUA',
        horaEua: '07:00',
        europa: 'Europa',
        horaEuropa: '13:00',
        nova: 'Nova demanda',
        qualificada: 'Qualificada',
        equipe: 'Equipe comercial',
      },
    },
    gestao: {
      tarja: 'Gestão',
      titulo: 'Indicadores que viram processo replicável',
      texto1: 'Na gestão, acompanhe',
      destaque1: 'indicadores',
      texto2: 'de:',
      itens: [
        'Conversão',
        'Volume de negociações',
        'Desempenho por vendedor',
        'Desempenho por carteira',
        'Desempenho por mercado',
      ],
      texto3: 'Identifique as estratégias que geram resultados e transforme-as em',
      destaque2: 'processos replicáveis',
      texto4: ', consolidando uma gestão comercial sólida e compartilhada por toda a equipe.',
      desenho: {
        titulo: 'Indicadores',
        vendedor: 'Vendedor',
        carteira: 'Carteira',
        mercado: 'Mercado',
      },
    },
    catalogo: {
      tarja: 'Apresentação de produtos',
      titulo: 'Catálogo digital de rochas ligado ao estoque',
      texto: 'Na apresentação de produtos, tenha o seu',
      destaque: 'catálogo digital de rochas conectado ao seu estoque',
      nota: 'À medida que um novo produto chega, o seu cliente já pode reservá-lo, nos preços e padrões que você definir.',
      desenho: {
        titulo: 'Catálogo',
        estado: 'Estoque conectado',
        novo: 'Novo',
        reservar: 'Reservar',
        reservado: 'Reservado',
      },
    },
    fecho: {
      titulo: 'Com essa estrutura, sua empresa:',
      itens: [
        'amplia o domínio sobre sua operação comercial',
        'ganha velocidade frente à concorrência',
        'constrói maior previsibilidade de receita',
        'desenvolve sua capacidade de vender mais, tanto para novos clientes quanto para os atuais',
      ],
    },
  },
  resultados: {
    tarja: 'Resultados',
    titulo: 'O que sua empresa pode alcançar com a Homio Stones',
    rotulo: 'Ferramentas da Homio Stones',
    ferramenta: 'Ferramenta',
    fichas: [
      {
        titulo: 'Mais autonomia de compra para seus clientes',
        texto: 'Disponibilize seus materiais em um catálogo online próprio, acessível a qualquer hora.',
        nome: 'Catálogo digital inteligente',
      },
      {
        titulo: 'Mais segurança nas negociações',
        texto: 'Conecte a disponibilidade dos materiais e as reservas ao seu estoque.',
        nome: 'Catálogo integrado ao estoque',
      },
      {
        titulo: 'Maior flexibilidade comercial',
        texto: 'Estabeleça preços diferentes para um mesmo material, conforme o perfil de cada comprador.',
        nome: 'Tabelas de preços personalizadas',
        moedas: [
          'US$',
          '€',
          'R$',
        ],
      },
      {
        titulo: 'Mais oportunidades para os materiais em estoque',
        texto: 'Crie ofertas de materiais e divulgue-as automaticamente à sua base de clientes.',
        nome: 'Ofertas automatizadas',
      },
      {
        titulo: 'Maior previsibilidade de vendas',
        texto: 'Acompanhe cotações, negociações e oportunidades em cada etapa do processo comercial.',
        nome: 'Pipeline comercial',
      },
      {
        titulo: 'Mais velocidade nas negociações',
        texto: 'Concentre as conversas com compradores em um único ambiente de atendimento.',
        nome: 'Atendimento multicanal',
      },
      {
        titulo: 'Atendimento em diferentes fusos horários',
        texto: 'Receba novas demandas, qualifique compradores e encaminhe oportunidades aos vendedores.',
        nome: 'Agentes de inteligência artificial',
      },
      {
        titulo: 'Processos comerciais replicáveis',
        texto: 'Automatize follow-ups, tarefas, comunicações e ações em cada etapa da negociação.',
        nome: 'Automações comerciais',
      },
      {
        titulo: 'Domínio sobre a performance comercial',
        texto: 'Identifique indicadores de desempenho, conversão e produtividade da operação.',
        nome: 'Relatórios e indicadores',
      },
      {
        titulo: 'Preservação do conhecimento comercial',
        texto: 'Mantenha informações, preferências e históricos de relacionamento acessíveis à equipe.',
        nome: 'CRM e gestão de clientes',
      },
      {
        titulo: 'Maior recorrência de compras',
        texto: 'Desenvolva campanhas direcionadas, trabalhe o relacionamento e reative compradores.',
        nome: 'Campanhas comerciais automatizadas',
      },
      {
        titulo: 'Conquista de novos compradores',
        texto: 'Capture contatos qualificados e amplie sua presença em diferentes mercados.',
        nome: 'Landing pages e formulários inteligentes',
      },
      {
        titulo: 'Melhor aproveitamento das feiras comerciais',
        texto: 'Capture contatos e inicie automaticamente ações de relacionamento após cada interação.',
        nome: 'QR Codes e links inteligentes',
      },
      {
        titulo: 'Mais agilidade nas reuniões comerciais',
        texto: 'Facilite agendamentos, distribua reuniões entre vendedores e automatize lembretes.',
        nome: 'Calendários inteligentes',
      },
      {
        titulo: 'Maior presença comercial nos canais digitais',
        texto: 'Planeje publicações, acompanhe interações e automatize respostas nas redes sociais.',
        nome: 'Gestão de mídias sociais',
      },
    ],
  },
  case: {
    tarja: 'Case',
    titulo: 'Dois depósitos, um catálogo só',
    desafio: {
      titulo: 'Desafio',
      frase: 'Uma distribuidora de pedras naturais tinha milhares de chapas espalhadas em dois depósitos, cada um com um sistema diferente.',
      texto1: 'Para saber o que havia disponível, o cliente precisava ligar ou visitar o depósito.',
      texto2: 'Como cada chapa é uma peça única, com medida, acabamento e foto próprios, um estoque desatualizado significa',
      destaque: 'oferecer uma pedra que já foi vendida',
      desenho: {
        pergunta: 'Esta chapa ainda está disponível?',
        deposito1: 'Depósito 1',
        sistemaA: 'Sistema A',
        vendida: 'Vendida',
        deposito2: 'Depósito 2',
        sistemaB: 'Sistema B',
      },
    },
    solucao: {
      titulo: 'Solução implementada',
      frase: 'A Homio integrou os dois estoques em um catálogo único, que alimenta o site da empresa.',
      desenho: {
        catalogo: 'Catálogo único',
        site: 'Site da empresa',
      },
    },
    vitrine: {
      titulo: 'Vitrine',
      texto: 'Busca por tipo de pedra, acabamento e espessura, com fotos e medidas.',
      filtros: [
        'Quartzito',
        'Polido',
        '2 cm',
      ],
    },
    reserva: {
      titulo: 'Reserva',
      texto: 'O comprador monta um carrinho de bundles e a equipe aprova ou recusa cada pedido.',
      bundles: [
        'Bundle 1',
        'Bundle 2',
        'Bundle 3',
      ],
      aprovado: 'Aprovado',
      recusado: 'Recusado',
    },
    preco: {
      titulo: 'Preço',
      texto: 'Cada cliente cadastrado vê o preço da sua faixa.',
      faixas: [
        'Faixa A',
        'Faixa B',
        'Faixa C',
      ],
      deste: 'Preço deste cliente',
    },
    ofertas: {
      titulo: 'Ofertas',
      texto1: 'A equipe seleciona bundles, define a margem, gera um link e envia por',
      email: 'e-mail',
      texto2: ', em português ou inglês.',
      oferta: 'Oferta',
      portugues: 'Português',
      ingles: 'English',
      link: 'Link da oferta',
    },
    resultados: {
      titulo: 'Resultados',
      chapas: {
        antes: 'Cerca de',
        numero: '4.500',
        texto: 'chapas disponíveis (27 mil m²) reunidas em um só catálogo.',
      },
      fotos: {
        numero: '97%',
        texto: 'dos bundles disponíveis com foto.',
      },
      leituras: {
        numero: '98%',
        texto: 'das leituras concluídas nos últimos 30 dias. Um dos depósitos é relido de hora em hora. O outro envia as próprias atualizações.',
      },
      vendidas: {
        antes: 'Mais de',
        numero: '3.700',
        texto: 'chapas marcadas como vendidas e fora da vitrine desde outubro.',
      },
      compradores: {
        numero: '63',
        texto: 'compradores cadastrados, e ofertas comerciais já criadas na plataforma.',
      },
    },
    chamada: {
      texto: 'Quer ver o seu estoque numa vitrine assim?',
      botao: 'Agendar demonstração',
    },
  },
  duvidas: {
    titulo: 'Principais Dúvidas',
    perguntas: [
      {
        p: 'Já utilizo um sistema como RedSIS ou Mobgran. Preciso substituí-lo?',
        r: 'Não. A Homio Stones complementa os sistemas de gestão existentes, atuando na inteligência comercial, no relacionamento com compradores e na automação dos processos de vendas. A possibilidade de integração é avaliada de acordo com a estrutura tecnológica da empresa.',
      },
      {
        p: 'É possível adaptar a Homio ao processo comercial da minha empresa?',
        r: 'Sim. A plataforma permite personalizar etapas de negociação, carteiras de clientes, permissões de acesso, automações e indicadores de desempenho, respeitando as particularidades da sua operação. O sistema é amplamente personalizável.',
      },
      {
        p: 'Posso importar minha carteira de clientes e informações comerciais?',
        r: 'Sim. A Homio permite importar bases de contatos e informações comerciais. A migração de históricos e dados mais complexos é avaliada durante o planejamento da implementação.',
      },
      {
        p: 'Como funciona o catálogo digital inteligente?',
        r: 'Sua empresa possui um catálogo online próprio, no qual pode disponibilizar materiais, gerenciar reservas, criar ofertas e estabelecer condições de preços específicas para diferentes compradores. A integração com o estoque depende da análise técnica dos sistemas utilizados.',
      },
      {
        p: 'A Homio atende operações comerciais internacionais?',
        r: 'Sim. A plataforma oferece recursos para atendimento em diferentes idiomas e fusos horários, centralização de canais de comunicação e segmentação de clientes por país, mercado e perfil de compra.',
      },
      {
        p: 'Como acompanho o desempenho da minha equipe comercial?',
        r: 'A Homio permite acompanhar negociações, taxas de conversão, volume de oportunidades e desempenho por vendedor, carteira de clientes e mercado. Os indicadores podem ser personalizados de acordo com os critérios de gestão da empresa e as conversas entre vendedores podem ter visibilidade privada, sendo visíveis amplamente apenas pelo gestor.',
      },
      {
        p: 'Existe cobrança adicional por volume de contatos, automações ou módulos?',
        r: 'A Homio oferece contatos e automações ilimitados, com todos os módulos disponíveis no plano completo por uma única mensalidade. Sua empresa pode ampliar a carteira de clientes e expandir seus processos comerciais sem pagar mais por isso. Serviços cobrados por consumo, como disparos de mensagens e inteligência artificial, seguem condições específicas.',
      },
    ],
  },
  agendar: {
    titulo1: 'Conheça o potencial da Homio\u00a0Stones',
    titulo2: 'para sua operação comercial',
    titulo3: 'em uma demonstração personalizada com um de nossos especialistas.',
    botao: 'Agende sua demonstração',
    nota: '45 minutos por Google Meet, sem compromisso e sem cartão.',
    whatsapp: {
      endereco: 'https://wa.me/?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20da%20Homio%20Stones%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.',
      texto: 'Gostaria de tirar uma dúvida',
      leitor: 'pelo WhatsApp, em outra aba',
    },
    passos: [
      {
        titulo: 'O seu ERP na mesa',
        texto: 'A gente olha o seu caso e diz qual caminho serve.',
      },
      {
        titulo: 'Uma oferta de exemplo',
        texto: 'Montada na hora, com o seu material.',
      },
      {
        titulo: 'Escopo e prazo por escrito',
        texto: 'Integração com ERP é projeto, não plugue.',
      },
    ],
  },
  voltar: {
    rotulo: 'Voltar ao topo',
  },
};

const en: typeof pt = {
  topo: {
    tarja: 'Homio Stones',
    titulo1: 'Stay ahead of the next buying',
    titulo2: 'decisions your customers make.',
    subtitulo: 'Connect buyer information, negotiation history and sales processes to strengthen your position as a supplier and grow in the market with more control and predictability.',
    botao: 'Book a demo',
    botaoResultados: 'See the results',
    prova: 'For exporters and distributors of marble, granite and quartzite. Live today at Stonera, with more than 4,000 slabs for sale.',
    etiqueta: {
      codigo: 'Bundle 4812-01',
      detalhe: '7 slabs · 3.20 × 1.90 m',
      estado: 'Available now',
      origem: 'Read from the ERP 12 min ago',
    },
  },
  indice: {
    voltarAoComeco: 'Homio Stones, back to the start',
    marca: 'Homio',
    produto: 'Stones',
    rotulo: 'Sections on this page',
    plataforma: 'Platform',
    resultados: 'Results',
    case: 'Case study',
    duvidas: 'FAQ',
  },
  plataforma: {
    tarja: 'The platform',
    titulo: 'Your whole sales operation in a single system',
    intro: 'With Homio Stones, bring your company’s whole sales operation into a single system, from prospecting to after-sales relationships.',
    jornada: {
      comeco: 'Prospecting',
      fim: 'After-sales',
    },
    relacionamento: {
      tarja: 'Relationships',
      titulo: 'Every customer’s history working for you',
      texto1: 'Connect each customer’s',
      destaque: 'history of conversations, quotes and purchases',
      texto2: 'and use that information to:',
      itens: [
        'Automate proposal follow-up',
        'Flag likely restocking periods',
        'Win back inactive buyers',
        'Present new materials based on what each buyer prefers',
      ],
      desenho: {
        titulo: 'Customer history',
        conversa: 'Chat',
        cotacao: 'Quote',
        compra: 'Purchase',
        aviso: 'Restock expected',
        acao: 'Follow up',
      },
    },
    atendimento: {
      tarja: 'Customer service',
      titulo: 'Always answering, across time zones',
      texto: 'Expand your service capacity with',
      destaque: 'AI agents',
      itens: [
        'Communication that is always on, across time zones',
        'Qualification of new inquiries',
        'Opportunities routed to the sales team',
      ],
      desenho: {
        titulo: 'AI agent',
        estado: 'Active',
        brasil: 'Brazil',
        horaBrasil: '09:00',
        eua: 'USA',
        horaEua: '07:00',
        europa: 'Europe',
        horaEuropa: '13:00',
        nova: 'New inquiry',
        qualificada: 'Qualified',
        equipe: 'Sales team',
      },
    },
    gestao: {
      tarja: 'Management',
      titulo: 'Metrics that become a repeatable process',
      texto1: 'As a manager, track',
      destaque1: 'metrics',
      texto2: 'such as:',
      itens: [
        'Conversion',
        'Deal volume',
        'Performance by rep',
        'Performance by account book',
        'Performance by market',
      ],
      texto3: 'Identify the strategies that deliver results and turn them into',
      destaque2: 'repeatable processes',
      texto4: ', building solid sales management that the whole team shares.',
      desenho: {
        titulo: 'Metrics',
        vendedor: 'Rep',
        carteira: 'Accounts',
        mercado: 'Market',
      },
    },
    catalogo: {
      tarja: 'Product presentation',
      titulo: 'A digital stone catalog linked to your inventory',
      texto: 'To present your products, have your own',
      destaque: 'digital stone catalog connected to your inventory',
      nota: 'As soon as a new product arrives, your customer can reserve it, at the prices and terms you set.',
      desenho: {
        titulo: 'Catalog',
        estado: 'Inventory connected',
        novo: 'New',
        reservar: 'Reserve',
        reservado: 'Reserved',
      },
    },
    fecho: {
      titulo: 'With this structure, your company:',
      itens: [
        'gains more command of its sales operation',
        'moves faster than the competition',
        'builds more predictable revenue',
        'grows its ability to sell more, to new customers as well as current ones',
      ],
    },
  },
  resultados: {
    tarja: 'Results',
    titulo: 'What your company can achieve with Homio Stones',
    rotulo: 'Homio Stones tools',
    ferramenta: 'Tool',
    fichas: [
      {
        titulo: 'More buying autonomy for your customers',
        texto: 'Offer your materials in your own online catalog, open at any time.',
        nome: 'Smart digital catalog',
      },
      {
        titulo: 'More certainty in every deal',
        texto: 'Connect material availability and reservations to your inventory.',
        nome: 'Catalog integrated with inventory',
      },
      {
        titulo: 'More commercial flexibility',
        texto: 'Set different prices for the same material, according to each buyer’s profile.',
        nome: 'Custom price lists',
        moedas: [
          'US$',
          '€',
          'R$',
        ],
      },
      {
        titulo: 'More opportunities for the materials in stock',
        texto: 'Create material offers and send them to your customer base automatically.',
        nome: 'Automated offers',
      },
      {
        titulo: 'More predictable sales',
        texto: 'Track quotes, negotiations and opportunities at every stage of the sales process.',
        nome: 'Sales pipeline',
      },
      {
        titulo: 'Faster negotiations',
        texto: 'Keep every conversation with buyers in a single inbox.',
        nome: 'Multichannel inbox',
      },
      {
        titulo: 'Service across time zones',
        texto: 'Receive new inquiries, qualify buyers and route opportunities to your reps.',
        nome: 'Artificial intelligence agents',
      },
      {
        titulo: 'Repeatable sales processes',
        texto: 'Automate follow-ups, tasks, messages and actions at every stage of the deal.',
        nome: 'Sales automations',
      },
      {
        titulo: 'Command of sales performance',
        texto: 'See the performance, conversion and productivity metrics of your operation.',
        nome: 'Reports and metrics',
      },
      {
        titulo: 'Sales knowledge that stays',
        texto: 'Keep information, preferences and relationship history within the team’s reach.',
        nome: 'CRM and customer management',
      },
      {
        titulo: 'More repeat purchases',
        texto: 'Run targeted campaigns, nurture relationships and win back buyers.',
        nome: 'Automated sales campaigns',
      },
      {
        titulo: 'New buyers won',
        texto: 'Capture qualified contacts and expand your presence in different markets.',
        nome: 'Smart landing pages and forms',
      },
      {
        titulo: 'More out of every trade show',
        texto: 'Capture contacts and start relationship actions automatically after each interaction.',
        nome: 'Smart QR codes and links',
      },
      {
        titulo: 'Quicker sales meetings',
        texto: 'Simplify scheduling, distribute meetings among reps and automate reminders.',
        nome: 'Smart calendars',
      },
      {
        titulo: 'A stronger presence on digital channels',
        texto: 'Plan posts, follow interactions and automate replies on social media.',
        nome: 'Social media management',
      },
    ],
  },
  case: {
    tarja: 'Case study',
    titulo: 'Two warehouses, a single catalog',
    desafio: {
      titulo: 'Challenge',
      frase: 'A natural stone distributor had thousands of slabs spread across two warehouses, each one on a different system.',
      texto1: 'To find out what was available, the customer had to call or visit the warehouse.',
      texto2: 'Since each slab is a one-of-a-kind piece, with its own size, finish and photo, outdated inventory means',
      destaque: 'offering a stone that has already been sold',
      desenho: {
        pergunta: 'Is this slab still available?',
        deposito1: 'Warehouse 1',
        sistemaA: 'System A',
        vendida: 'Sold',
        deposito2: 'Warehouse 2',
        sistemaB: 'System B',
      },
    },
    solucao: {
      titulo: 'The solution',
      frase: 'Homio brought both inventories into a single catalog, which feeds the company’s website.',
      desenho: {
        catalogo: 'Single catalog',
        site: 'Company website',
      },
    },
    vitrine: {
      titulo: 'Showroom',
      texto: 'Search by stone type, finish and thickness, with photos and sizes.',
      filtros: [
        'Quartzite',
        'Polished',
        '2 cm',
      ],
    },
    reserva: {
      titulo: 'Reservations',
      texto: 'The buyer fills a cart with bundles and the team approves or declines each request.',
      bundles: [
        'Bundle 1',
        'Bundle 2',
        'Bundle 3',
      ],
      aprovado: 'Approved',
      recusado: 'Declined',
    },
    preco: {
      titulo: 'Pricing',
      texto: 'Each registered customer sees the price for their own tier.',
      faixas: [
        'Tier A',
        'Tier B',
        'Tier C',
      ],
      deste: 'This customer’s price',
    },
    ofertas: {
      titulo: 'Offers',
      texto1: 'The team picks bundles, sets the margin, creates a link and sends it by',
      email: 'email',
      texto2: ', in Portuguese or English.',
      oferta: 'Offer',
      portugues: 'Português',
      ingles: 'English',
      link: 'Offer link',
    },
    resultados: {
      titulo: 'Results',
      chapas: {
        antes: 'About',
        numero: '4,500',
        texto: 'available slabs (27,000 m²) brought together in a single catalog.',
      },
      fotos: {
        numero: '97%',
        texto: 'of available bundles have a photo.',
      },
      leituras: {
        numero: '98%',
        texto: 'of readings completed in the last 30 days. One warehouse is read again every hour. The other sends its own updates.',
      },
      vendidas: {
        antes: 'More than',
        numero: '3,700',
        texto: 'slabs marked as sold and taken off the showroom since October.',
      },
      compradores: {
        numero: '63',
        texto: 'registered buyers, with sales offers already created on the platform.',
      },
    },
    chamada: {
      texto: 'Want to see your inventory in a showroom like this?',
      botao: 'Book a demo',
    },
  },
  duvidas: {
    titulo: 'Common questions',
    perguntas: [
      {
        p: 'I already use a system such as RedSIS or Mobgran. Do I need to replace it?',
        r: 'No. Homio Stones complements your existing management system, working on sales intelligence, buyer relationships and the automation of sales processes. Whether an integration is possible is assessed according to your company’s technology.',
      },
      {
        p: 'Can Homio be adapted to my company’s sales process?',
        r: 'Yes. The platform lets you customize deal stages, account books, access permissions, automations and performance metrics, respecting what is particular to your operation. The system is highly customizable.',
      },
      {
        p: 'Can I import my customer base and sales information?',
        r: 'Yes. Homio lets you import contact lists and sales information. Migrating history and more complex data is assessed during implementation planning.',
      },
      {
        p: 'How does the smart digital catalog work?',
        r: 'Your company has its own online catalog, where it can list materials, manage reservations, create offers and set specific pricing for different buyers. Integration with your inventory depends on a technical review of the systems in use.',
      },
      {
        p: 'Does Homio support international sales operations?',
        r: 'Yes. The platform offers features for service in different languages and time zones, centralized communication channels and customer segmentation by country, market and buying profile.',
      },
      {
        p: 'How do I track my sales team’s performance?',
        r: 'Homio lets you track deals, conversion rates, opportunity volume and performance by rep, account book and market. Metrics can be customized to your management criteria, and conversations between reps can be private, fully visible only to the manager.',
      },
      {
        p: 'Is there an extra charge for the volume of contacts, automations or modules?',
        r: 'Homio offers unlimited contacts and automations, with every module available in the full plan for a single monthly fee. Your company can grow its customer base and expand its sales processes without paying more for it. Services billed by usage, such as message broadcasts and artificial intelligence, follow specific terms.',
      },
    ],
  },
  agendar: {
    titulo1: 'See what Homio\u00a0Stones can do',
    titulo2: 'for your sales operation',
    titulo3: 'in a personalized demo with one of our specialists.',
    botao: 'Book your demo',
    nota: '45 minutes on Google Meet, no commitment and no card.',
    whatsapp: {
      endereco: 'https://wa.me/?text=Hello!%20I%20came%20from%20the%20Homio%20Stones%20page%20and%20I%20have%20a%20question.',
      texto: 'I have a question',
      leitor: 'on WhatsApp, in another tab',
    },
    passos: [
      {
        titulo: 'Your ERP on the table',
        texto: 'We look at your case and tell you which path fits.',
      },
      {
        titulo: 'A sample offer',
        texto: 'Put together on the spot, with your material.',
      },
      {
        titulo: 'Scope and timeline in writing',
        texto: 'An ERP integration is a project, not a plug.',
      },
    ],
  },
  voltar: {
    rotulo: 'Back to top',
  },
};

export const HOMIO_STONES: Dicionario<typeof pt> = { pt, en };
