# Tarefas da Homio Stones

Lista de execução. Cada item é uma tarefa que uma pessoa começa e termina, não
um assunto. Quando uma tarefa fecha, ela sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `git` é versionar, `operação` é máquina ou conta.

**Tamanho** mede complexidade: P até 2 horas, M meio dia, G um dia ou mais.

**Depende de** trava o início. "livre" significa que pode começar hoje.

Última atualização: 11/12/2026.

---

## Fase 0. Conferir e guardar o que já existe

A conferência automática (`pwsh scripts/conferir/conferir.ps1`) passou inteira
no Chrome deste computador em 11/12/2026: 32 de 32 itens, já com a moldura
dos Benefícios. A varredura de defeitos (`pwsh scripts/varrer/varrer.ps1`)
também. Falta o olhar de gente, e os defeitos da varredura ampliada, na
segunda tabela.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: a sensação do movimento das peças e da linha do trilho | conferência | P | livre |
| 0.3 | Ajustar as molas das peças e da linha do trilho, se o olhar no Opera pedir (`interface/pecas.js` e `interface/cena.js`) | site | P | 0.2 |
| 0.4 | Olhar a moldura dos Benefícios e decidir se o teste de movimento fica: o voo do ícone ao abrir e o desenho traçado ao fundo ([decisão](decisoes/moldura-beneficios.md), que diz como tirar) | conferência | P | livre |
| 0.5 | No celular, decidir se a moldura aberta pode ficar alta e vazia embaixo até os detalhes chegarem, ou se deve encolher ao abrir | decisão | P | 0.4 |

### Defeitos da varredura de 11/12/2026

Nenhum foi corrigido ainda. O caso citado roda com
`pwsh scripts/varrer/casos.ps1 -So <caso>` e passa a dar "ok" quando o defeito
some.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.8 | Firefox: os anéis do case e o anel de leitura ficam sempre cheios (o "87%" e o "15 min" saem completos). O Firefox recusa `calc()` sem unidade em `stroke-dashoffset`: multiplicar por `1px` nas três regras do `css/style.css` (`.arte__valor`, `.arte--relogio .arte__valor` e `.topo__anel circle`). Ver no Firefox, ou com `varrer-firefox.ps1 -Perguntar` no `strokeDashoffset` do `.arte__valor` (dá `0px`) | site | P | livre |
| 0.9 | O ícone da aba é o símbolo branco (`assets/simbolo-off.png`) e some na aba clara do navegador. Usar o grafite, ou um por tema com `media="(prefers-color-scheme: dark)"` no `<link rel="icon">` | site | P | livre |
| 0.10 | Menu compacto pelo teclado (até 960 px): Enter abre, mas o Tab seguinte sai do menu e ele fica aberto (o botão vem depois das abas no HTML). Levar o foco ao primeiro item ao abrir, ou fechar quando o foco sai (`interface/navegacao.js`). Caso `menu-teclado` | site | P | livre |
| 0.11 | Celular deitado e baixo (568 × 320 px): o último item do menu fica 48 px abaixo da tela, e rolar a página não chega nele. Dar ao menu altura máxima com rolagem própria (`css/style.css`). Caso `menu-deitado` | site | P | livre |
| 0.12 | No celular, os três números do case contam juntos quando o alto do case aparece: o "15 min" conta 155 px abaixo da tela, antes do desenho dele. Contar cada número quando a métrica dele aparece (`interface/revelar.js`). Caso `case-celular` | site | P | livre |
| 0.13 | Com menos de 320 px de largura útil (Firefox com barra de rolagem em 320 px, zoom alto, celular dobrável): a página rola 3 px para o lado, o botão do menu passa da borda e o "Falar com a Homio" corta o texto. Ver com `varrer-firefox.ps1 -Larguras 320` | site | P | livre |
| 0.14 | Botão roxo com o mouse em cima: texto branco sobre `--accent` (#a552fb) dá cerca de 4,0:1, abaixo do mínimo de 4,5. Conta feita à mão: confirmar com o caso `botao-com-mouse` | site | P | livre |
| 0.15 | Dois cliques seguidos no seletor de tema deixaram a página sem resposta no Chrome sem janela. Pode ser só do Chrome de teste: repetir à vista (`casos.ps1 -So tema-dois-cliques -Janela`) e no Opera. Se travar também, o defeito é do `tema/tema.js` | conferência | P | livre |
| 0.16 | Rodar os casos que ficaram para trás (botão com mouse, alto contraste, fonte do título, moldura parada, Esc longe, impressão, voltar pelo navegador, # quebrado, sem JavaScript, peso e rolagem: `pwsh scripts/varrer/casos.ps1`) e virar tarefa o que der defeito | conferência | P | livre |
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O Safari nunca foi testado: cabeçalho embaçado, anéis do case, troca de tema em círculo | conferência | P | livre |
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público: documentos, resumos do dia, referências e a página com números inventados abrem para qualquer um | decisão | P | livre |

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
| 3.3 | Símbolo do logo no tamanho de uso: as duas imagens têm 845 e 894 px para aparecer com 30 px, e margens diferentes (o símbolo muda 1 px ao trocar o tema) | site | P | livre |
| 3.4 | Cabeçalhos de segurança no `vercel.json`, como os do site da Homio | site | P | livre |
