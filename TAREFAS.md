# Tarefas da Homio Stones

Lista de execução. Cada item é uma tarefa que uma pessoa começa e termina, não
um assunto. Quando uma tarefa fecha, ela sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `git` é versionar, `operação` é máquina ou conta.

**Tamanho** mede complexidade: P até 2 horas, M meio dia, G um dia ou mais.

**Depende de** trava o início. "livre" significa que pode começar hoje.

Última atualização: 14/12/2026.

---

## Fase 0. Conferir e guardar o que já existe

A conferência automática (`pwsh scripts/conferir/conferir.ps1`) passou inteira
no Chrome do computador `paulo` em 14/12/2026: 32 de 32 itens, já com a marca
conjunta e as correções do dia. A varredura de defeitos
(`pwsh scripts/varrer/varrer.ps1`) não sai mais zerada: desde o ajuste de
marca ela acusa achados que não são defeitos da página (0.27). Falta o olhar
de gente, e o que sobrou das varreduras, nas duas tabelas de defeitos.

Na tarde de 11/12, no computador `opera` (só PowerShell 5.1, onde os três
scripts de varredura não rodam, tarefa 0.26), a página passou por sondas com
Puppeteer (`scripts/sonda/`): oito larguras de 390 a 1440 px nos dois temas,
sem transbordo, texto cortado nem erro de console; e catorze situações de uso,
que acharam os defeitos 0.19 a 0.25.

Na noite de 11/12, o ajuste de marca Homio e Stonera fechou a 0.9, a 0.14 e
a 0.22 ([ENTREGA.md](ENTREGA.md), seção 4).

Em 14/12, no computador `paulo`, fecharam doze defeitos da varredura de
11/12: 0.8, 0.10 a 0.13, 0.15, 0.16, 0.19 a 0.21, 0.23 e 0.24
([ENTREGA.md](ENTREGA.md), seção 4). O que apareceu no caminho não foi
corrigido, a pedido do usuário: virou as tarefas 0.27 a 0.33, na terceira
tabela.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: a sensação do movimento das peças e da linha do trilho. Aproveitar para ver o que 14/12 corrigiu só com medida, sem olho de gente: dois cliques seguidos no seletor de tema (0.15), o menu pelo teclado e no celular deitado, a impressão (Ctrl+P) e voltar pelo navegador | conferência | P | livre |
| 0.3 | Ajustar as molas das peças e da linha do trilho, se o olhar no Opera pedir (`interface/pecas.js` e `interface/cena.js`) | site | P | 0.2 |
| 0.4 | Olhar a moldura dos Benefícios e decidir se o teste de movimento fica: o voo do ícone ao abrir e o desenho traçado ao fundo ([decisão](decisoes/moldura-beneficios.md), que diz como tirar) | conferência | P | livre |
| 0.5 | No celular, decidir se a moldura aberta pode ficar alta e vazia embaixo até os detalhes chegarem, ou se deve encolher ao abrir | decisão | P | 0.4 |

### Defeitos da varredura de 11/12/2026

Ficaram quatro: nenhum dá para fechar só com código neste computador. O caso
citado nas tabelas roda com `pwsh scripts/varrer/casos.ps1 -So <caso>` e
passa a dar "ok" quando o defeito some. As sondas de 11/12 à tarde rodam com
`node scripts/sonda/sonda2.cjs <nome>` (ou `sonda3.cjs`), sem PowerShell 7.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O Safari nunca foi testado: cabeçalho embaçado, anéis do case, troca de tema em círculo e, desde o ajuste de marca, a curva atrás do título (usa `hypot()`, do Safari 15.4 em diante), o "à frente" em itálico com degradê e o ícone da aba (o Safari pode ignorar o `media` e ficar com o símbolo branco) | conferência | P | livre |
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público: documentos, resumos do dia, referências e a página com números inventados abrem para qualquer um | decisão | P | livre |
| 0.25 | Painel dos Benefícios pelo teclado: ao abrir um item com Enter, o foco vai ao painel (`tabindex="-1"`) sem marca visível, e quem usa teclado não vê onde está; o Tab seguinte acha o "×" com marca, e Esc devolve o foco ao item. Decidir se o painel ganha marca de foco ou se o foco vai direto ao "×" (`interface/beneficios.js`). `node scripts/sonda/sonda2.cjs teclado` | decisão | P | 0.4 |
| 0.26 | O computador `opera` só tem o PowerShell 5.1: `conferir.ps1`, `casos.ps1` e `varrer-firefox.ps1` param em `Start-ThreadJob` (não existe no 5.1) e `varrer.ps1` estoura memória no `ConvertTo-Json`. Instalar o PowerShell 7 lá (`winget install Microsoft.PowerShell`) ou deixar os scripts rodarem no 5.1. O Firefox de lá é o da Loja (`%LOCALAPPDATA%\Microsoft\WindowsApps\firefox.exe`): desde 14/12 o `varrer-firefox.ps1` procura também ali e aceita `-Firefox "caminho"`, mas isso só foi testado com o Firefox comum do computador `paulo`; rodar lá e ver se o da Loja aceita o perfil e a porta de depuração | operação | P | livre |

### Achados no caminho, em 14/12/2026

Apareceram enquanto os defeitos de 11/12 eram corrigidos. Nenhum foi
corrigido: o usuário pediu para só anotar e avisar. Medidas do Chrome 158 e
do Firefox 162 do computador `paulo`.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.27 | A varredura não sai mais limpa, e quase tudo é alarme falso. O `varrer.ps1` deu 142 achados e o `varrer-firefox.ps1`, 128 (14/12, depois das correções). São de dois tipos: "contraste" no tema claro dentro dos cartões do case e da chamada (14 elementos em cada largura: a ferramenta não enxerga o fundo em degradê e compara o texto creme com o fundo claro da página) e "cortado" no `h1.titulo` por 3 a 7 px (a folga do itálico do "à frente", que é de propósito). Ensinar o `scripts/varrer/varredura.js` a ler o fundo em degradê e a perdoar a folga do itálico, para a varredura voltar a acusar só defeito. O que é defeito de verdade nessa lista está na 0.28 | site | M | livre |
| 0.28 | O selo "Homio × Stonera" não cabe em tela estreita. A assinatura do cartão final (`p.parceria--assinatura`) corta 3 px em 320 px (conteúdo de 235 px numa caixa de 232; no Firefox, 228 em 224) e, de 300 px para baixo, o "×" encosta no "Homio" e o "STONERA" sai cortado (foto em `.tmp/fotos/estreito-cta.png`). O selo do topo (`p.parceria`) corta 4 px de 280 px para baixo (248 em 244; no Firefox, já em 300 px). Em 256 px, o "15 min" do case também (178 em 158). Deixar o selo encolher (letra, vão e espaço entre as letras) ou quebrar. `pwsh scripts/varrer/varrer.ps1 -Larguras 256,280,300,320` | site | P | livre |
| 0.29 | Alto contraste do Windows (cores forçadas): somem as três barras do botão do menu, o traço do rótulo das seções e o disco do seletor de tema. São desenhados com fundo, que o modo apaga; o botão do menu fica invisível no celular. Dar a eles a cor do sistema, como já foi feito com as barras do case (`@media (forced-colors: active)` no `css/style.css` e no `tema/tema.css`). Caso `alto-contraste`; foto em `.tmp/varrer/alto-contraste-390.png` | site | P | livre |
| 0.30 | O caso `fonte-do-titulo` dá alarme falso: "Playfair Display carregada; pedida 0 vez(es)". A fonte carrega; a medida conta os pedidos pela lista de recursos da página, e os arquivos do Google Fonts não aparecem nela. Trocar a medida (por `document.fonts`, ou pela rede do protocolo de depuração) em `scripts/varrer/casos.js` | site | P | livre |
| 0.31 | Esc com um benefício aberto e a leitura em outra seção: a página pula até os Benefícios (1372 px para baixo, lendo a Solução em 1440 px). O fechar devolve o foco ao item e o navegador rola até ele. Fechar sem rolar quando a moldura está fora da tela (`focus({ preventScroll: true })` no `interface/beneficios.js`), ou decidir que o pulo é o certo. Caso `esc-longe` | site | P | livre |
| 0.32 | Rolagem em celular lento: com o processador 4 vezes mais lento, em 390 px, rolar a página inteira em 6 s deu 23 de 189 quadros acima de 50 ms na primeira medida de 14/12 (o caso acusou) e 15 de 193 na última (passou no limite; média de 31 ms, pior 72 ms). Parada, a página ocupa de 39% a 47% do processador freado. Ver quem gasta parado (partículas, molas, anel de leitura) e se dá para parar o que está fora da tela. Caso `rolagem`; confirmar num celular de verdade (0.17) antes de mexer | site | M | livre |
| 0.33 | Impressão, o que ainda sai errado no papel (a 0.19 fechou o tema e os desenhos): a barra do topo é impressa onde a rolagem estava, por cima do conteúdo, no meio da folha (`position: sticky`); o "à frente" do título e o "×" do selo do topo não saem, porque são pintados com fundo (`background-clip: text`) e o navegador imprime sem fundos (sem o "à frente", a segunda linha do título parece fora do centro); o traço dos rótulos de seção some pelo mesmo motivo; cartões e seções são cortados entre uma folha e outra (falta `break-inside: avoid`). Fotos das folhas em `.tmp/varrer/impressao-claro-p1.png` a `-p5.png` (`pwsh scripts/varrer/casos.ps1 -So imprimir`) | site | P | livre |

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
