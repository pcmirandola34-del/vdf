// Os textos da landing nos dois idiomas do site da Homio. Usado pelo gerar.cjs.
//
// Um bloco por componente. Cada linha é [chave, português, inglês]:
//   - o português tem que ser IGUAL ao do index.html. Mudou lá, mude aqui (e o
//     inglês junto): o gerador para e diz qual texto não bateu;
//   - a chave vira o caminho no i18n/homioStones.ts. Número no caminho é lista:
//     'perguntas.0.p' vira perguntas: [{ p: '...' }].
// O mesmo texto repetido no mesmo componente entra uma vez só.
//
// O inglês é proposta nossa e AINDA NÃO FOI APROVADO (site-novo/LEIA-ME.md).
// Regra do site da Homio nos dois idiomas: sem travessão.

// "Homio Stones" não se parte no fim da linha
const NB = ' ';

// Os rótulos de dentro dos desenhos das fichas (nomes de pedra, códigos, preços e
// horas de exemplo). Eles são escritos em scripts/desenhos/fichas.cjs, cada um
// como 'texto' ou ['português', 'inglês']: mudar lá, não aqui
const ROTULOS_DOS_DESENHOS = require('../desenhos/fichas.cjs').rotulos();

module.exports = {
  Topo: {
    secao: 'topo',
    textos: [
      ['tarja', 'Homio Stones', 'Homio Stones'],
      ['titulo1', 'Esteja à frente das próximas decisões de', 'Stay ahead of the next buying'],
      ['titulo2', 'compra dos seus clientes.', 'decisions your customers make.'],
      ['subtitulo',
        'Conecte informações sobre seus compradores, histórico de negociações e processos comerciais para fortalecer sua posição como fornecedor e expandir sua atuação no mercado com mais controle e previsibilidade.',
        'Connect buyer information, negotiation history and sales processes to strengthen your position as a supplier and grow in the market with more control and predictability.'],
      ['botao', 'Agendar demonstração', 'Book a demo'],
      ['botaoResultados', 'Ver resultados', 'See the results'],
      ['prova',
        'Para exportadoras e distribuidoras de mármore, granito e quartzito. No ar hoje na Stonera, com mais de 4 mil chapas à venda.',
        'For exporters and distributors of marble, granite and quartzite. Live today at Stonera, with more than 4,000 slabs for sale.'],
      ['etiqueta.codigo', 'Bundle 4812-01', 'Bundle 4812-01'],
      ['etiqueta.detalhe', '7 chapas · 3,20 × 1,90 m', '7 slabs · 3.20 × 1.90 m'],
      ['etiqueta.estado', 'Disponível agora', 'Available now'],
      ['etiqueta.origem', 'Lido do ERP há 12 min', 'Read from the ERP 12 min ago'],
    ],
  },

  Plataforma: {
    secao: 'plataforma',
    textos: [
      ['tarja', 'A plataforma', 'The platform'],
      ['titulo', 'Toda a gestão comercial em um único sistema', 'Your whole sales operation in a single system'],
      ['intro',
        'Com a Homio Stones, centralize toda a gestão comercial da sua empresa em um único sistema, da prospecção de clientes ao relacionamento pós-venda.',
        'With Homio Stones, bring your company’s whole sales operation into a single system, from prospecting to after-sales relationships.'],
      ['jornada.comeco', 'Prospecção', 'Prospecting'],
      ['jornada.fim', 'Pós-venda', 'After-sales'],

      ['relacionamento.tarja', 'Relacionamento', 'Relationships'],
      ['relacionamento.titulo', 'O histórico de cada cliente trabalhando por você', 'Every customer’s history working for you'],
      ['relacionamento.texto1', 'Conecte o', 'Connect each customer’s'],
      ['relacionamento.destaque', 'histórico de conversas, cotações e compras', 'history of conversations, quotes and purchases'],
      ['relacionamento.texto2', 'de cada cliente e utilize essas informações para:', 'and use that information to:'],
      ['relacionamento.itens.0', 'Automatizar o acompanhamento de propostas', 'Automate proposal follow-up'],
      ['relacionamento.itens.1', 'Sinalizar possíveis períodos de reposição', 'Flag likely restocking periods'],
      ['relacionamento.itens.2', 'Reativar compradores', 'Win back inactive buyers'],
      ['relacionamento.itens.3', 'Apresentar novos materiais de acordo com as preferências de cada um', 'Present new materials based on what each buyer prefers'],
      ['relacionamento.desenho.titulo', 'Histórico do cliente', 'Customer history'],
      ['relacionamento.desenho.conversa', 'Conversa', 'Chat'],
      ['relacionamento.desenho.cotacao', 'Cotação', 'Quote'],
      ['relacionamento.desenho.compra', 'Compra', 'Purchase'],
      ['relacionamento.desenho.aviso', 'Reposição prevista', 'Restock expected'],
      ['relacionamento.desenho.acao', 'Acompanhar', 'Follow up'],

      ['atendimento.tarja', 'Atendimento', 'Customer service'],
      ['atendimento.titulo', 'Atendimento ativo em diferentes fusos horários', 'Always answering, across time zones'],
      ['atendimento.texto', 'Amplie também sua capacidade de atendimento com', 'Expand your service capacity with'],
      ['atendimento.destaque', 'agentes de IA', 'AI agents'],
      ['atendimento.itens.0', 'Comunicação sempre ativa, em diferentes fusos horários', 'Communication that is always on, across time zones'],
      ['atendimento.itens.1', 'Qualificação de novas demandas', 'Qualification of new inquiries'],
      ['atendimento.itens.2', 'Oportunidades encaminhadas à equipe comercial', 'Opportunities routed to the sales team'],
      ['atendimento.desenho.titulo', 'Agente de IA', 'AI agent'],
      ['atendimento.desenho.estado', 'Ativo', 'Active'],
      ['atendimento.desenho.brasil', 'Brasil', 'Brazil'],
      ['atendimento.desenho.horaBrasil', '09:00', '09:00'],
      ['atendimento.desenho.eua', 'EUA', 'USA'],
      ['atendimento.desenho.horaEua', '07:00', '07:00'],
      ['atendimento.desenho.europa', 'Europa', 'Europe'],
      ['atendimento.desenho.horaEuropa', '13:00', '13:00'],
      ['atendimento.desenho.nova', 'Nova demanda', 'New inquiry'],
      ['atendimento.desenho.qualificada', 'Qualificada', 'Qualified'],
      ['atendimento.desenho.equipe', 'Equipe comercial', 'Sales team'],

      ['gestao.tarja', 'Gestão', 'Management'],
      ['gestao.titulo', 'Indicadores que viram processo replicável', 'Metrics that become a repeatable process'],
      ['gestao.texto1', 'Na gestão, acompanhe', 'As a manager, track'],
      ['gestao.destaque1', 'indicadores', 'metrics'],
      ['gestao.texto2', 'de:', 'such as:'],
      ['gestao.itens.0', 'Conversão', 'Conversion'],
      ['gestao.itens.1', 'Volume de negociações', 'Deal volume'],
      ['gestao.itens.2', 'Desempenho por vendedor', 'Performance by rep'],
      ['gestao.itens.3', 'Desempenho por carteira', 'Performance by account book'],
      ['gestao.itens.4', 'Desempenho por mercado', 'Performance by market'],
      ['gestao.texto3', 'Identifique as estratégias que geram resultados e transforme-as em', 'Identify the strategies that deliver results and turn them into'],
      ['gestao.destaque2', 'processos replicáveis', 'repeatable processes'],
      ['gestao.texto4',
        ', consolidando uma gestão comercial sólida e compartilhada por toda a equipe.',
        ', building solid sales management that the whole team shares.'],
      ['gestao.desenho.titulo', 'Indicadores', 'Metrics'],
      ['gestao.desenho.vendedor', 'Vendedor', 'Rep'],
      ['gestao.desenho.carteira', 'Carteira', 'Accounts'],
      ['gestao.desenho.mercado', 'Mercado', 'Market'],

      ['catalogo.tarja', 'Apresentação de produtos', 'Product presentation'],
      ['catalogo.titulo', 'Catálogo digital de rochas ligado ao estoque', 'A digital stone catalog linked to your inventory'],
      ['catalogo.texto', 'Na apresentação de produtos, tenha o seu', 'To present your products, have your own'],
      ['catalogo.destaque', 'catálogo digital de rochas conectado ao seu estoque', 'digital stone catalog connected to your inventory'],
      ['catalogo.nota',
        'À medida que um novo produto chega, o seu cliente já pode reservá-lo, nos preços e padrões que você definir.',
        'As soon as a new product arrives, your customer can reserve it, at the prices and terms you set.'],
      ['catalogo.desenho.estado', 'Estoque conectado', 'Inventory connected'],
      ['catalogo.desenho.novo', 'Novo', 'New'],
      ['catalogo.desenho.reservar', 'Reservar', 'Reserve'],
      ['catalogo.desenho.reservado', 'Reservado', 'Reserved'],

      ['unico.texto1', 'A Homio integra todos os estoques da sua empresa em um', 'Homio brings all of your company’s inventories into a'],
      ['unico.destaque', 'catálogo único', 'single catalog'],
      ['unico.texto2', ', que alimenta o seu site.', ', which feeds your website.'],
      ['unico.desenho.deposito1', 'Depósito 1', 'Warehouse 1'],
      ['unico.desenho.deposito2', 'Depósito 2', 'Warehouse 2'],
      ['unico.desenho.catalogo', 'Catálogo único', 'Single catalog'],
      ['unico.desenho.site', 'Site da empresa', 'Company website'],
    ],
  },

  Diferenciais: {
    secao: 'diferenciais',
    textos: [
      ['titulo', 'Diferenciais Homio', 'What sets Homio apart'],
      ['frase',
        'Todas as mais fortes ferramentas de vendas, atendimento e marketing em um único sistema.',
        'All the strongest sales, service and marketing tools in a single system.'],

      ['rochas.titulo', 'Tecnologia especializada no setor de rochas ornamentais', 'Technology built for the natural stone industry'],
      ['rochas.texto',
        'Recursos desenvolvidos para atender às particularidades da comercialização de rochas, incluindo:',
        'Features designed for the particular ways stone is sold, including:'],
      ['rochas.itens.0', 'Catálogo digital próprio inteligente', 'Your own smart digital catalog'],
      ['rochas.itens.1', 'Gestão de reservas', 'Reservation management'],
      ['rochas.itens.2', 'Políticas de preços por comprador', 'Pricing policies by buyer'],
      ['rochas.itens.3', 'Divulgação automatizada de materiais', 'Automated material promotion'],

      ['unico.frase',
        'Único sistema do mercado com possibilidade de ativação de catálogo digital inteligente conectado ao estoque de rochas em tempo real.',
        'The only system on the market that can activate a smart digital catalog connected to your stone inventory in real time.'],
      ['unico.desenho.vendida', 'Vendida', 'Sold'],
      ['unico.desenho.estoque', 'Estoque', 'Inventory'],
      ['unico.desenho.catalogo', 'Catálogo', 'Catalog'],

      ['sistemas.titulo', 'Integração com sistemas de gestão do setor', 'Integration with the industry’s management systems'],
      ['sistemas.texto',
        'Possibilidade de integração com sistemas como Mobgran e ERPs próprios, conectando informações operacionais à gestão comercial sem exigir a substituição das ferramentas existentes.',
        'Possible integration with systems such as Mobgran and in-house ERPs, connecting operational information to sales management without replacing the tools you already have.'],
      ['sistemas.desenho.mobgran', 'Mobgran', 'Mobgran'],
      ['sistemas.desenho.proprio', 'ERP próprio', 'In-house ERP'],
      ['sistemas.desenho.homio', 'Homio Stones', 'Homio Stones'],

      ['ferramentas.numero', '+40', '40+'],
      ['ferramentas.titulo', 'Integração com mais de 40 ferramentas do mercado', 'Integration with more than 40 market tools'],
      ['ferramentas.texto1', 'Conexão com ferramentas como', 'Connection with tools such as'],
      ['ferramentas.lista.0', 'WhatsApp', 'WhatsApp'],
      ['ferramentas.lista.1', 'Google Agenda', 'Google Calendar'],
      ['ferramentas.lista.2', 'Google Ads', 'Google Ads'],
      ['ferramentas.lista.3', 'Instagram', 'Instagram'],
      ['ferramentas.lista.4', 'Facebook', 'Facebook'],
      ['ferramentas.lista.5', 'Shopify', 'Shopify'],
      ['ferramentas.lista.6', 'WooCommerce', 'WooCommerce'],
      ['ferramentas.lista.7', 'Stripe', 'Stripe'],
      ['ferramentas.texto2', 'e outras soluções que fazem parte da operação empresarial.', 'and other solutions that are part of running a business.'],

      ['internacional.titulo', 'Plataforma preparada para operações internacionais', 'A platform ready for international operations'],
      ['internacional.texto',
        'Atuação em diferentes idiomas, canais de comunicação e fusos horários, com acesso via computador e aplicativo para dispositivos móveis.',
        'Works across languages, communication channels and time zones, with access on the computer and a mobile app.'],
      ['internacional.desenho.portugues', 'Olá!', 'Olá!'],
      ['internacional.desenho.ingles', 'Hello!', 'Hello!'],
      ['internacional.desenho.espanhol', 'Hola!', 'Hola!'],

      ['jornada.titulo', 'Centralização de toda a jornada comercial', 'The whole sales journey in one place'],
      ['jornada.texto',
        'Uma única plataforma para conectar prospecção, atendimento, negociações, relacionamento, marketing, automação e inteligência artificial.',
        'A single platform to connect prospecting, service, negotiations, relationships, marketing, automation and artificial intelligence.'],

      ['escala.titulo', 'Escalabilidade sem cobrança por volume de contatos', 'Scale with no charge per contact volume'],
      ['escala.texto', 'Carteiras de clientes e automações ilimitadas, sem acréscimo de valor.', 'Unlimited customer lists and automations, at no extra cost.'],

      ['preco.moeda', 'R$', 'US$'],
      ['preco.frase',
        'Sistema com o melhor preço do mercado e maior conhecimento sobre a área de rochas ornamentais.',
        'The best price on the market and the deepest knowledge of the natural stone industry.'],

      ['apoio.titulo', 'Acompanhamento especializado', 'Specialized support'],
      ['apoio.texto',
        'Possibilidade de apoio na implantação, migração de dados, treinamento da equipe e evolução da utilização da plataforma.',
        'Support available for implementation, data migration, team training and the evolution of how you use the platform.'],
    ],
  },

  Depoimento: {
    secao: 'depoimento',
    textos: [
      ['titulo1', 'Nós ouvimos o mercado', 'We listened to the market'],
      ['titulo2', 'e trouxemos a', 'and brought the'],
      ['titulo3', 'solução', 'solution'],
      ['problema.tarja', 'O problema', 'The problem'],
      // A fala do Eduardo, palavra por palavra (17/12/2026): não mexer no português. O inglês
      // é tradução nossa
      ['problema.fala1', 'O que eu mais vejo no mercado hoje é gente sofrendo com', 'What I see most in the market today is people struggling with'],
      ['problema.dor1', 'falta de organização e de processo padronizado', 'a lack of organization and of standardized processes'],
      ['problema.dor2', 'Sem monitoramento', 'Without monitoring'],
      ['problema.fala2',
        'do que acontece na operação, a venda simplesmente não escala. E o cenário fica ainda mais crítico quando você vê profissional caro da equipe',
        'what happens in the operation, sales simply don’t scale. And the picture gets even more critical when you see an expensive professional on the team'],
      ['problema.dor3', 'preso em serviço repetitivo', 'stuck in repetitive work'],
      ['problema.fala3', ', que deveria estar rodando no automático ou em outro nível.', ', which should be running on autopilot or at another level.'],
      ['problema.inicial', 'E', 'E'],
      ['problema.nome', 'Eduardo', 'Eduardo'],
      ['problema.papel', 'Parceiro da Homio', 'Homio partner'],

      ['solucao.tarja', 'A solução', 'The solution'],
      ['solucao.processo.titulo', 'Processo padronizado', 'Standardized process'],
      ['solucao.processo.texto',
        'Toda a gestão comercial em um único sistema, com processos replicáveis por toda a equipe.',
        'All of your sales management in a single system, with processes the whole team can repeat.'],
      ['solucao.operacao.titulo', 'Operação monitorada', 'Monitored operation'],
      ['solucao.operacao.texto',
        'Indicadores de conversão, volume de negociações e desempenho por vendedor, carteira e mercado.',
        'Metrics for conversion, deal volume and performance by rep, account book and market.'],
      ['solucao.rotina.titulo', 'Rotina no automático', 'Routine on autopilot'],
      ['solucao.rotina.texto',
        'Follow-ups e tarefas automatizados, com agentes de IA na qualificação de novas demandas.',
        'Automated follow-ups and tasks, with AI agents qualifying new inquiries.'],
    ],
  },

  Fecho: {
    secao: 'fecho',
    textos: [
      ['titulo', 'Com essa estrutura, sua empresa:', 'With this structure, your company:'],
      ['itens.0', 'amplia o domínio sobre sua operação comercial', 'gains more command of its sales operation'],
      ['itens.1', 'ganha velocidade frente à concorrência', 'moves faster than the competition'],
      ['itens.2', 'constrói maior previsibilidade de receita', 'builds more predictable revenue'],
      ['itens.3',
        'desenvolve sua capacidade de vender mais, tanto para novos clientes quanto para os atuais',
        'grows its ability to sell more, to new customers as well as current ones'],
    ],
  },

  Resultados: {
    secao: 'resultados',
    textos: [
      ['tarja', 'Resultados', 'Results'],
      ['titulo', 'O que sua empresa pode alcançar com a Homio Stones', 'What your company can achieve with Homio Stones'],
      ['rotulo', 'Ferramentas da Homio Stones', 'Homio Stones tools'],
      ['ferramenta', 'Ferramenta', 'Tool'],
      ['setas.rotulo', 'Passar as ferramentas', 'Browse the tools'],
      ['setas.anterior', 'Ferramenta anterior', 'Previous tool'],
      ['setas.proxima', 'Próxima ferramenta', 'Next tool'],

      ['fichas.0.titulo', 'Mais autonomia de compra para seus clientes', 'More buying autonomy for your customers'],
      ['fichas.0.texto', 'Disponibilize seus materiais em um catálogo online próprio, acessível a qualquer hora.', 'Offer your materials in your own online catalog, open at any time.'],
      ['fichas.0.nome', 'Catálogo digital inteligente', 'Smart digital catalog'],

      ['fichas.1.titulo', 'Mais segurança nas negociações', 'More certainty in every deal'],
      ['fichas.1.texto', 'Conecte a disponibilidade dos materiais e as reservas ao seu estoque.', 'Connect material availability and reservations to your inventory.'],
      ['fichas.1.nome', 'Catálogo integrado ao estoque', 'Catalog integrated with inventory'],

      ['fichas.2.titulo', 'Maior flexibilidade comercial', 'More commercial flexibility'],
      ['fichas.2.texto', 'Estabeleça preços diferentes para um mesmo material, conforme o perfil de cada comprador.', 'Set different prices for the same material, according to each buyer’s profile.'],
      ['fichas.2.nome', 'Tabelas de preços personalizadas', 'Custom price lists'],

      ['fichas.3.titulo', 'Mais oportunidades para os materiais em estoque', 'More opportunities for the materials in stock'],
      ['fichas.3.texto', 'Crie ofertas de materiais e divulgue-as automaticamente à sua base de clientes.', 'Create material offers and send them to your customer base automatically.'],
      ['fichas.3.nome', 'Ofertas automatizadas', 'Automated offers'],

      ['fichas.4.titulo', 'Maior previsibilidade de vendas', 'More predictable sales'],
      ['fichas.4.texto', 'Acompanhe cotações, negociações e oportunidades em cada etapa do processo comercial.', 'Track quotes, negotiations and opportunities at every stage of the sales process.'],
      ['fichas.4.nome', 'Pipeline comercial', 'Sales pipeline'],

      ['fichas.5.titulo', 'Mais velocidade nas negociações', 'Faster negotiations'],
      ['fichas.5.texto', 'Concentre as conversas com compradores em um único ambiente de atendimento.', 'Keep every conversation with buyers in a single inbox.'],
      ['fichas.5.nome', 'Atendimento multicanal', 'Multichannel inbox'],

      ['fichas.6.titulo', 'Atendimento em diferentes fusos horários', 'Service across time zones'],
      ['fichas.6.texto', 'Receba novas demandas, qualifique compradores e encaminhe oportunidades aos vendedores.', 'Receive new inquiries, qualify buyers and route opportunities to your reps.'],
      ['fichas.6.nome', 'Agentes de inteligência artificial', 'Artificial intelligence agents'],

      ['fichas.7.titulo', 'Processos comerciais replicáveis', 'Repeatable sales processes'],
      ['fichas.7.texto', 'Automatize follow-ups, tarefas, comunicações e ações em cada etapa da negociação.', 'Automate follow-ups, tasks, messages and actions at every stage of the deal.'],
      ['fichas.7.nome', 'Automações comerciais', 'Sales automations'],

      ['fichas.8.titulo', 'Domínio sobre a performance comercial', 'Command of sales performance'],
      ['fichas.8.texto', 'Identifique indicadores de desempenho, conversão e produtividade da operação.', 'See the performance, conversion and productivity metrics of your operation.'],
      ['fichas.8.nome', 'Relatórios e indicadores', 'Reports and metrics'],

      ['fichas.9.titulo', 'Preservação do conhecimento comercial', 'Sales knowledge that stays'],
      ['fichas.9.texto', 'Mantenha informações, preferências e históricos de relacionamento acessíveis à equipe.', 'Keep information, preferences and relationship history within the team’s reach.'],
      ['fichas.9.nome', 'CRM e gestão de clientes', 'CRM and customer management'],

      ['fichas.10.titulo', 'Maior recorrência de compras', 'More repeat purchases'],
      ['fichas.10.texto', 'Desenvolva campanhas direcionadas, trabalhe o relacionamento e reative compradores.', 'Run targeted campaigns, nurture relationships and win back buyers.'],
      ['fichas.10.nome', 'Campanhas comerciais automatizadas', 'Automated sales campaigns'],

      ['fichas.11.titulo', 'Conquista de novos compradores', 'New buyers won'],
      ['fichas.11.texto', 'Capture contatos qualificados e amplie sua presença em diferentes mercados.', 'Capture qualified contacts and expand your presence in different markets.'],
      ['fichas.11.nome', 'Landing pages e formulários inteligentes', 'Smart landing pages and forms'],

      ['fichas.12.titulo', 'Melhor aproveitamento das feiras comerciais', 'More out of every trade show'],
      ['fichas.12.texto', 'Capture contatos e inicie automaticamente ações de relacionamento após cada interação.', 'Capture contacts and start relationship actions automatically after each interaction.'],
      ['fichas.12.nome', 'QR Codes e links inteligentes', 'Smart QR codes and links'],

      ['fichas.13.titulo', 'Mais agilidade nas reuniões comerciais', 'Quicker sales meetings'],
      ['fichas.13.texto', 'Facilite agendamentos, distribua reuniões entre vendedores e automatize lembretes.', 'Simplify scheduling, distribute meetings among reps and automate reminders.'],
      ['fichas.13.nome', 'Calendários inteligentes', 'Smart calendars'],

      ['fichas.14.titulo', 'Maior presença comercial nos canais digitais', 'A stronger presence on digital channels'],
      ['fichas.14.texto', 'Planeje publicações, acompanhe interações e automatize respostas nas redes sociais.', 'Plan posts, follow interactions and automate replies on social media.'],
      ['fichas.14.nome', 'Gestão de mídias sociais', 'Social media management'],

      // desenhos.0, desenhos.1...: na ordem em que aparecem, da primeira ficha à última
      ...ROTULOS_DOS_DESENHOS.map(([pt, en], i) => [`desenhos.${i}`, pt, en]),
    ],
  },

  Duvidas: {
    secao: 'duvidas',
    textos: [
      ['titulo', 'Principais Dúvidas', 'Common questions'],
      ['perguntas.0.p', 'Já utilizo um sistema como RedSIS ou Mobgran. Preciso substituí-lo?', 'I already use a system such as RedSIS or Mobgran. Do I need to replace it?'],
      ['perguntas.0.r',
        'Não. A Homio Stones complementa os sistemas de gestão existentes, atuando na inteligência comercial, no relacionamento com compradores e na automação dos processos de vendas. A possibilidade de integração é avaliada de acordo com a estrutura tecnológica da empresa.',
        'No. Homio Stones complements your existing management system, working on sales intelligence, buyer relationships and the automation of sales processes. Whether an integration is possible is assessed according to your company’s technology.'],
      ['perguntas.1.p', 'É possível adaptar a Homio ao processo comercial da minha empresa?', 'Can Homio be adapted to my company’s sales process?'],
      ['perguntas.1.r',
        'Sim. A plataforma permite personalizar etapas de negociação, carteiras de clientes, permissões de acesso, automações e indicadores de desempenho, respeitando as particularidades da sua operação. O sistema é amplamente personalizável.',
        'Yes. The platform lets you customize deal stages, account books, access permissions, automations and performance metrics, respecting what is particular to your operation. The system is highly customizable.'],
      ['perguntas.2.p', 'Posso importar minha carteira de clientes e informações comerciais?', 'Can I import my customer base and sales information?'],
      ['perguntas.2.r',
        'Sim. A Homio permite importar bases de contatos e informações comerciais. A migração de históricos e dados mais complexos é avaliada durante o planejamento da implementação.',
        'Yes. Homio lets you import contact lists and sales information. Migrating history and more complex data is assessed during implementation planning.'],
      ['perguntas.3.p', 'Como funciona o catálogo digital inteligente?', 'How does the smart digital catalog work?'],
      ['perguntas.3.r',
        'Sua empresa possui um catálogo online próprio, no qual pode disponibilizar materiais, gerenciar reservas, criar ofertas e estabelecer condições de preços específicas para diferentes compradores. A integração com o estoque depende da análise técnica dos sistemas utilizados.',
        'Your company has its own online catalog, where it can list materials, manage reservations, create offers and set specific pricing for different buyers. Integration with your inventory depends on a technical review of the systems in use.'],
      ['perguntas.4.p', 'A Homio atende operações comerciais internacionais?', 'Does Homio support international sales operations?'],
      ['perguntas.4.r',
        'Sim. A plataforma oferece recursos para atendimento em diferentes idiomas e fusos horários, centralização de canais de comunicação e segmentação de clientes por país, mercado e perfil de compra.',
        'Yes. The platform offers features for service in different languages and time zones, centralized communication channels and customer segmentation by country, market and buying profile.'],
      ['perguntas.5.p', 'Como acompanho o desempenho da minha equipe comercial?', 'How do I track my sales team’s performance?'],
      ['perguntas.5.r',
        'A Homio permite acompanhar negociações, taxas de conversão, volume de oportunidades e desempenho por vendedor, carteira de clientes e mercado. Os indicadores podem ser personalizados de acordo com os critérios de gestão da empresa e as conversas entre vendedores podem ter visibilidade privada, sendo visíveis amplamente apenas pelo gestor.',
        'Homio lets you track deals, conversion rates, opportunity volume and performance by rep, account book and market. Metrics can be customized to your management criteria, and conversations between reps can be private, fully visible only to the manager.'],
      ['perguntas.6.p', 'Existe cobrança adicional por volume de contatos, automações ou módulos?', 'Is there an extra charge for the volume of contacts, automations or modules?'],
      ['perguntas.6.r',
        'A Homio oferece contatos e automações ilimitados, com todos os módulos disponíveis no plano completo por uma única mensalidade. Sua empresa pode ampliar a carteira de clientes e expandir seus processos comerciais sem pagar mais por isso. Serviços cobrados por consumo, como disparos de mensagens e inteligência artificial, seguem condições específicas.',
        'Homio offers unlimited contacts and automations, with every module available in the full plan for a single monthly fee. Your company can grow its customer base and expand its sales processes without paying more for it. Services billed by usage, such as message broadcasts and artificial intelligence, follow specific terms.'],
    ],
  },

  Agendar: {
    secao: 'agendar',
    textos: [
      ['titulo1', `Conheça o potencial da Homio${NB}Stones`, `See what Homio${NB}Stones can do`],
      ['titulo2', 'para sua operação comercial', 'for your sales operation'],
      ['titulo3', 'em uma demonstração personalizada com um de nossos especialistas.', 'in a personalized demo with one of our specialists.'],
      ['botao', 'Agende sua demonstração', 'Book your demo'],
      ['whatsapp.endereco',
        'https://wa.me/?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20da%20Homio%20Stones%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.',
        'https://wa.me/?text=Hello!%20I%20came%20from%20the%20Homio%20Stones%20page%20and%20I%20have%20a%20question.'],
      ['whatsapp.texto', 'Gostaria de tirar uma dúvida', 'I have a question'],
      ['whatsapp.leitor', 'pelo WhatsApp, em outra aba', 'on WhatsApp, in another tab'],
      ['passos.0.titulo', 'O seu ERP na mesa', 'Your ERP on the table'],
      ['passos.0.texto', 'A gente olha o seu caso e diz qual caminho serve.', 'We look at your case and tell you which path fits.'],
      ['passos.1.titulo', 'Uma oferta de exemplo', 'A sample offer'],
      ['passos.1.texto', 'Montada na hora, com o seu material.', 'Put together on the spot, with your material.'],
      ['passos.2.titulo', 'Escopo e prazo por escrito', 'Scope and timeline in writing'],
      ['passos.2.texto', 'Integração com ERP é projeto, não plugue.', 'An ERP integration is a project, not a plug.'],
    ],
  },

  VoltarAoTopo: {
    secao: 'voltar',
    textos: [['rotulo', 'Voltar ao topo', 'Back to top']],
  },
};
