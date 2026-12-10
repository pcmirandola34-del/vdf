# Tarefas da Homio Stones

Lista de execução. Cada item é uma tarefa que uma pessoa começa e termina, não
um assunto. Quando uma tarefa fecha, ela sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `git` é versionar, `operação` é máquina ou conta.

**Tamanho** mede complexidade: P até 2 horas, M meio dia, G um dia ou mais.

**Depende de** trava o início. "livre" significa que pode começar hoje.

Última atualização: 10/12/2026.

---

## Fase 0. Conferir e guardar o que já existe

A conferência automática (`pwsh scripts/conferir/conferir.ps1`) passou inteira
no Chrome deste computador em 10/12/2026: 32 de 32 itens, já com a moldura
dos Benefícios. A varredura de defeitos (`pwsh scripts/varrer/varrer.ps1`)
também. Falta o olhar de gente.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: a sensação do movimento das peças e da linha do trilho | conferência | P | livre |
| 0.3 | Ajustar as molas das peças e da linha do trilho, se o olhar no Opera pedir (`interface/pecas.js` e `interface/cena.js`) | site | P | 0.2 |
| 0.4 | Olhar a moldura dos Benefícios e decidir se o teste de movimento fica: o voo do ícone ao abrir e o desenho traçado ao fundo ([decisão](decisoes/moldura-beneficios.md), que diz como tirar) | conferência | P | livre |
| 0.5 | No celular, decidir se a moldura aberta pode ficar alta e vazia embaixo até os detalhes chegarem, ou se deve encolher ao abrir | decisão | P | 0.4 |
| 0.6 | Ligar o repositório à Vercel, uma vez: vercel.com/new, escolher `vdf`, "Other", "Deploy" ([passo a passo](decisoes/vercel.md)). Depois disso, cada envio à `main` publica sozinho | operação | P | livre |
| 0.7 | Conferir o endereço da Vercel: a página abre, `/TAREFAS.md` dá "não encontrado" e a resposta traz `X-Robots-Tag: noindex` | conferência | P | 0.6 |

## Fase 1. Decisões com o time

Nenhuma exige código. Todas travam a publicação.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 1.1 | Aprovar o texto curto de 09/12, os títulos e as linhas de cada seção | texto | P | livre |
| 1.2 | Confirmar as duas funções que o texto cita e ainda são suposição: orçamento com material e medidas, e acompanhamento até a instalação | decisão | P | livre |
| 1.3 | Definir com o Eduardo o destino e o texto do botão final. Hoje vai para a home da Homio; a página de rocha ornamental do site usa "Agendar demonstração" | decisão | P | livre |
| 1.4 | Decidir a barra de abas dentro do site da Homio: manter, tirar ou fixar logo abaixo do cabeçalho de lá (se as duas forem fixas, se sobrepõem) | decisão | P | livre |
| 1.5 | Decidir como a página entra no site da Homio, que é React + Vite, enquanto esta é HTML puro | decisão | M | 1.4 |
| 1.6 | Escrever os detalhes de cada um dos seis benefícios, que aparecem ao abrir o item na moldura (hoje o painel repete o título e a linha) | texto | M | 0.4 |
| 1.7 | Colocar os detalhes no painel (`interface/beneficios.js` e `index.html`) | site | P | 1.6 |
| 1.8 | Igualar o botão do cabeçalho ("Fale com a Homio") e o do fim da página ("Falar com a Homio") | texto | P | 1.3 |

**O que o site da Homio já faz**, para apoiar as decisões 1.3 a 1.5. Lido em
`../sitenovo` em 10/12/2026 (commit `ac18b99`, de 17/11/2026):

- **Botão (1.3).** Na página de rocha ornamental (`/granito`), "Agendar
  demonstração" não sai da página: rola até um calendário no fim dela
  (`BookingCalendar tipo="granito"`), e o contato nasce com a etiqueta do
  segmento. A agenda geral fica em `/agendar-demo`. O calendário tem quatro
  etiquetas (demo, parceiros, granito e construtora); nenhuma é da Stones.
- **Barra de abas (1.4).** O cabeçalho de lá é fixo e fica na frente
  (`z-50`): 80 px transparente no topo e, depois de rolar, uma pílula
  flutuante de 70 px a 16 px do topo, ou seja, os primeiros 86 px da tela.
- **Entrada no site (1.5).** Lá cada página é um componente React em `pages/`,
  com rota no `App.tsx`, registro em `scripts/rotas.js` (título, descrição e
  sitemap) e HTML gerado no build (`scripts/prerender.js`). Cabeçalho e rodapé
  são componentes que cada página chama, e os textos ficam em `i18n/`, em
  português e inglês. O site não troca de tema com o navegador: cada página
  escolhe se o cabeçalho é claro ou escuro.

## Fase 2. Dados da Stonera

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 2.1 | Pedir autorização para citar a Stonera pelo nome | Stonera | P | livre |
| 2.2 | Trazer os três números reais do case (hoje 87%, +32% e 15 min, inventados) | Stonera | M | livre |
| 2.3 | Trazer o depoimento, de até 20 palavras, com nome e cargo | Stonera | P | 2.1 |
| 2.4 | Trocar números e depoimento no `index.html`. Os desenhos acompanham sozinhos | site | P | 2.2, 2.3 |
| 2.5 | Apagar o bloco `headers` do `vercel.json`, para a página poder aparecer na busca ([decisão](decisoes/vercel.md)) | site | P | 2.4 e a fase 1 |

## Fase 3. Opcionais

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.1 | Usar a Young Serif também nos títulos das seções (hoje só no título principal) | site | P | 1.1 |
| 3.2 | Trazer para `scripts/` os testes com Puppeteer de 08/12, se ainda existirem no outro computador (`C:\Users\opera\AppData\Local\Temp\claude\s\467055346064\scratchpad\pp`) | operação | P | livre |
