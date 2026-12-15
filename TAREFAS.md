# Tarefas da Homio Stones

Lista de execução: só o que **ainda falta**. Cada item é uma tarefa que uma
pessoa começa e termina. Quando fecha, sai daqui e entra na seção 4 do
[ENTREGA.md](ENTREGA.md).

**Onde mora**: `site` é código desta pasta, `texto` é redação, `decisão` é
conversa com o time, `Stonera` depende do cliente, `conferência` é olhar no
navegador, `operação` é máquina ou conta.

**Tamanho**: P até 2 horas, M meio dia, G um dia ou mais.

Última atualização: 14/12/2026, à noite, no computador `paulo`, com os pedidos novos do usuário.

---

## Por onde continuar

0. **0.40, PRIORIDADE MÁXIMA**: antes de qualquer outra tarefa amanhã, exportar os roteiros da Juliane para o Homio Stones.
1. **0.2**: olhar a landing nova no Opera (é o que mais importa).
2. **2.1**: autorização da Stonera. Sem ela a página não pode ser divulgada.
3. **1.1** e **1.3**: aprovar o texto e o destino do botão de agendar.
4. **0.36**: quem imprime com a página rolada recebe a primeira folha em branco.

## Fase 0. Conferir

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.2 | Olhar a landing no Opera, pelo Live Server, nos dois temas: entrada do topo, pilha de chapas em 3D, troca de cor do cabeçalho, números do case, dúvidas abrindo e fechando, impressão (Ctrl+P) e voltar pelo navegador | conferência | P | livre |
| 0.17 | Abrir <https://homiostones.vercel.app/> num Android e num iPhone. O Safari nunca foi testado: cabeçalho embaçado, pilha em 3D, troca de tema em círculo, números em degradê | conferência | P | livre |
| 0.32 | Rolagem com processador lento: na sonda de 14/12, em 390 px com o processador 4x mais lento, nenhum quadro passou de 33 ms; em 1440 px 4x, 25 de 336. Confirmar num celular de verdade | conferência | P | 0.17 |
| 0.35 | Salto de tamanho no título ao cruzar 960 px (38,6 px em 980 e 54,4 px em 960, na troca de duas colunas para uma). Decidir se suaviza | site | P | 0.2 |

## Pedidos do usuário, 14/12 à noite

Pedidos feitos depois do fechamento da noite. Nenhum começou. Para a tarefa
de tema, a regra de cor escura nos dois temas (ENTREGA, seção 3) muda junto.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.40 | **Prioridade máxima para amanhã, antes de qualquer outra tarefa**: exportar os roteiros da Juliane para o Homio Stones. Ainda não se sabe o escopo: definir o que são os roteiros e para onde saem | a confirmar | a definir | livre |
| 0.41 | Deixar a interface sempre no tema claro: tirar o botão de tema (claro e escuro) e as cenas escuras (topo, case e cartão de agendar), e ajustar a regra de cor e as decisões antigas | site e decisão | M | livre |
| 0.42 | No case Stonera, mais diversidade de placas: hoje só aparece a Perla Bianco | Stonera | M | 2.1 |
| 0.43 | Tirar a luz que segue o mouse no botão "Agendar demonstração" (`interface/toque.js`) | site | P | livre |
| 0.44 | Animação em JS para as caixas de dúvidas frequentes ao abrir e fechar. Hoje a animação é do navegador, em CSS | site | M | livre |
| 0.45 | Tirar a animação em JS das partículas do fundo da página (`interface/particulas.js` e o canvas) | site | P | livre |
| 0.46 | Tirar a foto de mármore do fundo do topo, com a opacidade. Fica a animação 3D das chapas. Se a foto sair, a 1.11 (licença da foto) deixa de valer | site | P | livre |
| 0.47 | No case Stonera, trocar a miniatura por uma interação em que quem visita rola por até dez modelos de mármore da página da Stonera | site e Stonera | M | 2.1 |
| 0.48 | Tirar as linhas que dividem os dados no case Stonera (os números) | site | P | livre |

## Achados de 14/12, à noite

Apareceram ao refazer as ferramentas de conferência. Não foram corrigidos, a
pedido do usuário. As ferramentas acusam cada um até ele ser acertado.

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.36 | **Impressão com a página rolada: a primeira folha sai em branco, só com o logo.** O topo e o começo dos Resultados estão no PDF como texto, mas não são desenhados. No Chrome 158, nos dois temas, com qualquer rolagem (medido em 400, 900 e 1500 px); impressa do alto da página, sai certa. Causa isolada: o véu embaçado do cabeçalho (`.header.rolou::before` e `::after`, com `backdrop-filter`) continua ligado no papel; sem ele, a folha sai inteira. O caso `imprimir` do `casos.ps1` acusa ("FOLHA EM BRANCO") | site | P | livre |
| 0.37 | Imprimir enquanto os números do case contam (1,8 s depois que aparecem) põe no papel o número pela metade (por exemplo, 2.319 em vez de 4.368). O caso `imprimir`, medida "contando", acusa | site | P | livre |
| 0.38 | Área de toque do link "Ver o catálogo no ar", no case: 37 px de altura no celular (320, 390 e 520 px, nos dois temas, Chrome e Firefox). O mínimo da varredura é 40 px | site | P | livre |
| 0.39 | No tema claro, no fim da página em tela larga (1440 e 1920 px), as abas ficam sobre a beirada do cartão escuro de agendar com a barra ainda clara. A varredura calcula contraste de 4,41 (mínimo 4,5), mas não enxerga o embaçado; medido na foto, dá de 5,3 a 6,4. Olhar no navegador e decidir se fica assim | conferência | P | 0.2 |

## Ferramentas

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.26 | O computador `opera` só tem o PowerShell 5.1. Instalar o 7 (`winget install Microsoft.PowerShell`), para rodar lá o `conferir.ps1`, o `casos.ps1` e as varreduras, que já são da landing | operação | P | livre |

## Documentos

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.6 | Atualizar o `README.md` (ainda diz "marmorarias", moldura dos Benefícios e Young Serif) | texto | P | livre |
| 3.7 | Marcar como superadas ou ajustadas as decisões antigas em `decisoes/` (marca Homio e Stonera, moldura, texto curto, movimento, página e tema), apontando para [landing-homio-stones](decisoes/landing-homio-stones.md); lá, completar a regra do cabeçalho sobre o cartão de agendar | texto | P | livre |

## Fase 1. Decisões com o time

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 0.18 | Decidir se o repositório do GitHub fica privado. Hoje é público | decisão | P | livre |
| 1.1 | Aprovar o texto da landing: título, subtítulo, os quatro resultados, o case e as oito dúvidas | texto | P | livre |
| 1.3 | Confirmar o destino do botão. Hoje é a agenda geral, <https://www.homio.com.br/agendar-demo>; o site da Homio tem etiquetas de agenda (demo, parceiros, granito, construtora) e nenhuma é da Stones | decisão | P | livre |
| 1.4 | Decidir a barra de abas dentro do site da Homio: manter, tirar ou fixar abaixo do cabeçalho de lá | decisão | P | livre |
| 1.5 | Decidir como a landing entra no site da Homio (React + Vite; esta é HTML puro) e de onde vem a chamada que leva até ela. Versão em inglês? | decisão | M | 1.4 |
| 1.10 | Confirmar como citar o sistema "Stone Profits" | decisão | P | livre |
| 1.11 | Confirmar a origem e a licença da foto de pedra do topo (veio do site da Homio) | decisão | P | livre |

## Fase 2. Stonera

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 2.1 | Pedir autorização para citar a Stonera, usar o selo, o link e os números públicos dela, e **confirmar que o catálogo dela roda no Homio Stones** (a página afirma isso) | Stonera | P | livre |
| 2.2 | Trazer resultado de venda aprovado. Os números de hoje (4.368 chapas, 617 bundles, 108 pedras) medem o tamanho do catálogo, não o que vendeu a mais | Stonera | M | 2.1 |
| 2.3 | Trazer um depoimento de até 20 palavras, com nome e cargo | Stonera | P | 2.1 |
| 2.5 | Apagar o bloco `headers` do `vercel.json`, para a página aparecer na busca ([decisão](decisoes/vercel.md)) | site | P | 2.1 e a fase 1 |

## Fase 3. Opcionais

| # | Tarefa | Onde | Tam. | Depende de |
|---|---|---|---|---|
| 3.2 | Trazer para `scripts/sonda/` o que prestar dos testes de 08/12 que estão na pasta temporária do `opera` | operação | P | livre |
| 3.4 | Cabeçalhos de segurança no `vercel.json`, como os do site da Homio | site | P | livre |
| 3.5 | Prévia ao compartilhar o link: etiquetas Open Graph e `apple-touch-icon` | site | P | 2.1 |
