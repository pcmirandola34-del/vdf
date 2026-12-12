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
no Chrome do computador `paulo` em 11/12/2026: 32 de 32 itens, já com a
moldura dos Benefícios. A varredura de defeitos (`pwsh scripts/varrer/varrer.ps1`)
também. Falta o olhar de gente, e os defeitos da varredura ampliada, na
segunda tabela.

Na tarde de 11/12, no computador `opera` (só PowerShell 5.1, onde os três
scripts de varredura não rodam, tarefa 0.26), a página passou por sondas com
Puppeteer (`scripts/sonda/`): oito larguras de 390 a 1440 px nos dois temas,
sem transbordo, texto cortado nem erro de console; e catorze situações de uso,
que acharam os defeitos 0.19 a 0.25.

Na noite de 11/12, o ajuste de marca Homio e Stonera fechou a 0.9, a 0.14 e
a 0.22 ([ENTREGA.md](ENTREGA.md), seção 4).

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: a sensação do movimento das peças e da linha do trilho | conferência | P | livre |
| 0.3 | Ajustar as molas das peças e da linha do trilho, se o olhar no Opera pedir (`interface/pecas.js` e `interface/cena.js`) | site | P | 0.2 |
| 0.4 | Olhar a moldura dos Benefícios e decidir se o teste de movimento fica: o voo do ícone ao abrir e o desenho traçado ao fundo ([decisão](decisoes/moldura-beneficios.md), que diz como tirar) | conferência | P | livre |
| 0.5 | No celular, decidir se a moldura aberta pode ficar alta e vazia embaixo até os detalhes chegarem, ou se deve encolher ao abrir | decisão | P | 0.4 |

### Defeitos da varredura de 11/12/2026

Fora os três que o ajuste de marca fechou, nenhum foi corrigido ainda. O caso citado roda com
`pwsh scripts/varrer/casos.ps1 -So <caso>` e passa a dar "ok" quando o defeito
some. As sondas de 11/12 à tarde rodam com `node scripts/sonda/sonda2.cjs <nome>`
(ou `sonda3.cjs`), sem PowerShell 7.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.8 | Firefox: os anéis do case e o anel de leitura ficam sempre cheios (o "87%" e o "15 min" saem completos). O Firefox recusa `calc()` sem unidade em `stroke-dashoffset`: multiplicar por `1px` nas três regras do `css/style.css` (`.arte__valor`, `.arte--relogio .arte__valor` e `.topo__anel circle`). Ver no Firefox, ou com `varrer-firefox.ps1 -Perguntar` no `strokeDashoffset` do `.arte__valor` (dá `0px`) | site | P | livre |
| 0.10 | Menu compacto pelo teclado (até 960 px): Enter abre, mas o Tab seguinte sai do menu e ele fica aberto (o botão vem depois das abas no HTML). Levar o foco ao primeiro item ao abrir, ou fechar quando o foco sai (`interface/navegacao.js`). Caso `menu-teclado` | site | P | livre |
| 0.11 | Celular deitado e baixo (568 × 320 px): o último item do menu fica 48 px abaixo da tela, e rolar a página não chega nele. Dar ao menu altura máxima com rolagem própria (`css/style.css`). Caso `menu-deitado` | site | P | livre |
| 0.12 | No celular, os três números do case contam juntos quando o alto do case aparece: o "15 min" conta 155 px abaixo da tela, antes do desenho dele. Contar cada número quando a métrica dele aparece (`interface/revelar.js`). Caso `case-celular` | site | P | livre |
| 0.13 | Com menos de 320 px de largura útil (Firefox com barra de rolagem em 320 px, zoom alto, celular dobrável): a página rola para o lado, o botão do menu passa da borda e o "Falar com a Homio" corta o texto. No Chrome, depois do ajuste de marca (11/12 à noite): com 320 px e barra de rolagem clássica (305 px úteis) a página já cabe, mas o texto do botão final tem 221 px num botão de 217 px (já era assim antes); com 300 px (285 úteis) a página mede 299 px, o botão do menu vai de 255 a 299 px e o texto do botão final tem 211 px num de 197 px; em 280 px a página também mede 299 px. Em 320 px sem barra (celular) está certo. Ver com `varrer-firefox.ps1 -Larguras 320` ou `node scripts/sonda/sonda2.cjs estreito` | site | P | livre |
| 0.15 | Dois cliques seguidos no seletor de tema: o segundo se perde. No Chrome 159 sem janela não travou (11/12 à tarde, `sonda2.cjs tema-2x`), mas clicar de novo 120 ms ou 400 ms depois do primeiro não faz nada: a página fica no escuro, e grava escuro, em vez de voltar ao claro. Durante os 850 ms do círculo, a camada `::view-transition` fica por cima e come o clique. Pôr `::view-transition { pointer-events: none }` no `tema/tema.css` ou guardar o tema pedido e aplicar o último ao fim do círculo (`tema/tema.js`). Confirmar à vista no Opera se também trava (`casos.ps1 -So tema-dois-cliques -Janela`) | site | P | livre |
| 0.16 | Rodar os casos que ainda faltam: fonte do título (desde 11/12 à noite, a Playfair Display do Google Fonts), moldura parada, Esc longe e peso (`pwsh scripts/varrer/casos.ps1`, precisa do PowerShell 7). Os outros rodaram em 11/12 pelas sondas: botão com mouse e alto contraste (os dois passaram depois do ajuste de marca), impressão (0.19), voltar pelo navegador (0.23), # quebrado (0.21), sem JavaScript (0.20) e rolagem (ver o resultado em `.tmp/sonda3/`); teclado nos Benefícios e "reduzir movimento" passaram | conferência | P | livre |
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O Safari nunca foi testado: cabeçalho embaçado, anéis do case, troca de tema em círculo e, desde o ajuste de marca, a curva atrás do título (usa `hypot()`, do Safari 15.4 em diante), o "à frente" em itálico com degradê e o ícone da aba (o Safari pode ignorar o `media` e ficar com o símbolo branco) | conferência | P | livre |
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público: documentos, resumos do dia, referências e a página com números inventados abrem para qualquer um | decisão | P | livre |
| 0.19 | Impressão: no tema escuro, o papel sai em branco. O `@media print` não troca o tema, e o Chrome imprime sem fundo por padrão: texto branco (`rgb(249,250,251)`) em papel branco. Além disso, o que depende de rolar fica por desenhar: os 33 traços dos ícones (`stroke-dashoffset` cheio), os anéis do "87%" e do "15 min" vazios, os seis ícones dos Benefícios a 40%, a moldura sem borda e a linha do trilho com 0 px; mesmo depois de ler tudo, a linha fica em 0 px porque segue a rolagem. Em `@media print`: forçar as variáveis do tema claro no `html` e tratar tudo como `.visivel` (traços, anéis, ícones, moldura, linha e passos). Os cartões do case e da chamada já pedem o fundo na impressão (`print-color-adjust: exact`, 11/12 à noite), mas isso não foi visto no papel. Fotos em `.tmp/sonda2/impressao-*.png`; caso `impressao` do `casos.ps1` | site | P | livre |
| 0.20 | Sem JavaScript no celular, não há navegação: até 960 px a `.nav` fica `visibility: hidden` e o botão do menu aparece sem fazer nada; o seletor de tema aparece e não responde em nenhuma largura. Esconder a `.nav` e mostrar o botão só com a classe `js` no `html` (`css/style.css`), e o seletor só com JS (`tema/tema.css`, como já faz o botão de topo). Em 1440 px as abas aparecem e funcionam. `node scripts/sonda/sonda2.cjs sem-js` | site | P | livre |
| 0.21 | Endereço com # malformado (`index.html#%E0%A4%A`, link colado pela metade) dá erro no console: "URI malformed" em `decodeURIComponent`, no `H.porId` (`interface/nucleo.js`, chamado pelo `interface/rolagem.js` na chegada). A página segue funcionando. Envolver o `decodeURIComponent` num `try` e devolver `null`. `#nao-existe`, `#case-stonera` e `#contato` estão certos. Caso `ancora-quebrada` | site | P | livre |
| 0.23 | Voltar pelo navegador perde o lugar: sair pelo botão final e voltar com "Voltar" abre a página no topo quando o navegador não a devolve do cache (`back_forward` sem `persisted`, 4 de 5 rodadas no Chrome sem janela). Causa: `history.scrollRestoration = 'manual'` no `index.html` e o `scrollTo(0, 0)` do `interface/rolagem.js` valem para qualquer chegada. Zerar só quando `navigation.type` é `reload` ou `navigate`; em `back_forward`, deixar o navegador restaurar. Caso `voltar`; `node scripts/sonda/sonda3.cjs voltar` | site | P | livre |
| 0.24 | Ferramentas com caminho que tem espaço: no PowerShell 5.1, `Start-Process -ArgumentList` não põe aspas em `--user-data-dir=...\Nova pasta\...`; o Chrome recebeu o caminho cortado, criou a pasta `Desktop\Nova` como perfil e a varredura parou em "o Chrome não abriu a porta de depuração". Vale para `varrer.ps1`, `conferir.ps1`, `casos.ps1` e `fotos.ps1`; o `resumo-pdf.ps1` já foi corrigido (11/12 à noite) e roda no 5.1 e no 7. Pôr aspas nos argumentos que levam caminho e conferir se o PowerShell 7 tem o mesmo problema | site | P | livre |
| 0.25 | Painel dos Benefícios pelo teclado: ao abrir um item com Enter, o foco vai ao painel (`tabindex="-1"`) sem marca visível, e quem usa teclado não vê onde está; o Tab seguinte acha o "×" com marca, e Esc devolve o foco ao item. Decidir se o painel ganha marca de foco ou se o foco vai direto ao "×" (`interface/beneficios.js`). `node scripts/sonda/sonda2.cjs teclado` | decisão | P | 0.4 |
| 0.26 | Este computador (`opera`) só tem o PowerShell 5.1: `conferir.ps1`, `casos.ps1` e `varrer-firefox.ps1` param em `Start-ThreadJob` (não existe no 5.1) e `varrer.ps1` estoura memória no `ConvertTo-Json`. Instalar o PowerShell 7 (`winget install Microsoft.PowerShell`) ou deixar os scripts rodarem no 5.1. O Firefox daqui é o da Loja (`%LOCALAPPDATA%\Microsoft\WindowsApps\firefox.exe`), onde o `varrer-firefox.ps1` não procura: aceitar um parâmetro com o caminho | operação | P | livre |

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
| 1.9 | Aprovar a marca conjunta Homio e Stonera de 11/12 ([decisão](decisoes/marca-homio-stonera.md)): selo "Homio × Stonera", Playfair Display no título, "STONES" em dourado, case marinho e chamada roxa. Se não aprovar, voltar pelo branch `site-antigo` (commit `50de532`) | decisão | P | livre |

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
| 2.1 | Pedir autorização para citar a Stonera pelo nome e usar a marca dela: o selo dourado (`assets/marca/stonera-selo.png`, tirado do site dela), o nome no selo do topo, no case e na chamada, e as duas frases traduzidas do site dela ("Da pedreira ao cliente, sem intermediário." e "Pedra natural do Brasil") | Stonera | P | livre |
| 2.2 | Trazer os três números reais do case (hoje 87%, +32% e 15 min, inventados) | Stonera | M | livre |
| 2.3 | Trazer o depoimento, de até 20 palavras, com nome e cargo | Stonera | P | 2.1 |
| 2.4 | Trocar números e depoimento no `index.html`. Os desenhos acompanham sozinhos | site | P | 2.2, 2.3 |
| 2.5 | Apagar o bloco `headers` do `vercel.json`, para a página poder aparecer na busca ([decisão](decisoes/vercel.md)) | site | P | 2.4 e a fase 1 |

## Fase 3. Opcionais

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.1 | Usar a Playfair Display também nos títulos das seções (hoje só no título principal, no nome da Stonera e nos números do case) | site | P | 1.1, 1.9 |
| 3.2 | Trazer para `scripts/sonda/` o que prestar dos testes com Puppeteer de 08/12. Em 11/12 ainda estavam no computador `opera`, em `C:\Users\opera\AppData\Local\Temp\claude\s\467055346064\scratchpad\pp` (25 arquivos); as três sondas de 11/12 já foram para `scripts/sonda/` | operação | P | livre |
| 3.5 | Prévia ao compartilhar o link: a página não tem etiquetas Open Graph (título, descrição e imagem) nem `apple-touch-icon`; no WhatsApp e nas redes o link sai sem imagem. Esperar os números reais, para a prévia não espalhar os inventados | site | P | 2.4 |
| 3.4 | Cabeçalhos de segurança no `vercel.json`, como os do site da Homio | site | P | livre |

consertar o 87% que está completando toda a volta em case stonera 
