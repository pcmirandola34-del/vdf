# Homio Stones — resumo do dia 09/12/2026

Escrito em 09/12/2026, às 22h55 (horário de Brasília). Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

## Visão geral

A Homio Stones é a landing page do produto da Homio para marmorarias. Ela entra dentro do site da Homio, não é um site separado. Em 09/12/2026 a página ficou com 60% menos texto e mais movimento, o cabeçalho passou a embaçar sem marcar linha e o repositório ganhou documentação no modelo do site da Homio.

- **Pasta do projeto:** `c:\Users\paulo\vdf`, clonada do GitHub (github.com/pcmirandola34-del/vdf). Até ontem o projeto ficava em outro computador.
- **Tecnologia:** HTML, CSS e JavaScript puros, sem biblioteca e sem etapa de build. Abre pelo Live Server do VS Code ou direto do arquivo.
- **Estado completo do projeto:** no `ENTREGA.md` (mapa, regras, como testar e armadilhas) e no `TAREFAS.md` (o que falta). Este resumo conta o dia e aponta para eles.
- **Projeto de arte:** publicado em https://claude.ai/artifact/7dm2bjpsWJh5puqmXQWr6J (página privada: abre para quem tiver acesso).

## Linha do tempo do dia

Foram cinco pedidos entre as 20h e as 23h (horário de Brasília). As horas com "~" são aproximadas: saem da data dos arquivos e do relógio conferido durante o trabalho. Mais recente primeiro:

| Hora | Pedido | O que foi entregue |
|---|---|---|
| ~22h50 | Fechar o dia: resumo do que já foi feito, salvo em `resumos/`, e commit no GitHub | Este resumo, em Markdown e em PDF; a ferramenta `scripts/resumo/`; o commit do dia |
| ~21h25 | Organizar o repositório como o projeto exemplo (o site da Homio). No meio: salvar como regra organizar as ferramentas em pasta | README, ENTREGA, TAREFAS e CLAUDE.md; `decisoes/` com quatro decisões; PDF de 08/12 em `resumos/`; vídeo do OBS em `referencias/`; ferramentas em `scripts/`. Entregue às 22h07 |
| ~20h40 | O cabeçalho não é fosco: é embaçado sem linha. Foco em UX e UI. Site com muito texto: montar um projeto de arte e executar | Projeto de arte publicado; texto de 519 para 207 palavras; peças com mola no Desafio, pedra no trilho, desenhos no case, ícones nos benefícios; cabeçalho embaçado sem linha. Entregue às 21h18 |
| ~20h15 | Revisar o PDF de 08/12 inteiro e tudo o que foi feito até hoje | Conferido contra o código: tudo bate. Diferenças anotadas: commit feito, computador novo, testes perdidos, textos do site da Homio disponíveis. Entregue às 20h30 |
| ~20h05 | Inventar um dado no case, só para trabalhar, com animação de número | 87%, +32% e 15 min, marcados como provisórios. A contagem já existia e roda uma vez só. Entregue às 20h10 |
| ~19h56 | — | Projeto clonado do GitHub neste computador |

## O que mudou na página

O texto caiu 60%, e o que era parágrafo virou peça, trilho, desenho e número.

| Seção | Antes | Agora | Arte e movimento |
|---|---|---|---|
| Hero | Só o título | O título e uma linha: "Atendimento, orçamento e follow-up da marmoraria num só lugar." | A linha sobe do desfoque depois do título |
| Desafio | Título de 14 palavras, parágrafo de 39 e quatro parágrafos numerados | "Onde a venda escapa" e quatro peças de título curto | Peças tortas que se assentam com mola; o ícone sai do cinza para o roxo |
| Solução | Título de 15 palavras e quatro parágrafos | "Do primeiro contato à instalação" e quatro passos de uma linha | Uma pedra desce o trilho com a leitura e acende cada passo |
| Case | Resumo entre colchetes, números e depoimento ao lado | "O que mudou na Stonera", três números e o depoimento embaixo | Anel, barras e relógio se completam enquanto o número conta |
| Benefícios | Seis itens com o mesmo "ok" | Seis itens com ícone próprio e meia linha | O ícone se desenha dentro do quadrado |
| Chamada final | Pergunta, parágrafo e botão | "Vamos colocar sua marmoraria à frente?" e o botão | Fecha com a frase do hero; ímã no botão |

**Palavras visíveis:** 519 → 207. Hero 10 → 19, Desafio 155 → 42, Solução 124 → 43, Case 75 → 36, Benefícios 126 → 57, Chamada final 29 → 10. O maior bloco de texto caiu de 39 para 9 palavras. O hero foi a única seção que cresceu: ganhou a linha que diz o que é o produto.

**Cabeçalho.** Deixou de ser vidro fosco (borda, sombra, grão e barra de leitura no pé). Agora são duas camadas de desfoque que apagam em degradê, uma forte no alto e uma leve que desce 40 px além da barra: nenhuma linha marca o fim. O menu do celular segue o mesmo jeito. A barra de leitura virou um anel no botão de voltar ao topo.

**Física.** Um motor de molas novo (`interface/fisica.js`) move as peças do Desafio (rigidez 110, atrito 11: passam 14% do ponto e balançam) e a pedra do trilho (rigidez 120, atrito 17: passa 2%). Tudo num laço só, medido por tempo, que para quando tudo chega. Com "reduzir movimento", nada balança.

**Outros.** Os números do case são inventados (87%, +32% e 15 min) e os desenhos leem o valor do próprio texto. Títulos com quebra equilibrada; faixas alternadas sem borda, com o tom entrando em degradê; "follow-up" não quebra mais no hífen.

## Regras e decisões novas

Valem daqui para frente. A lista completa está no `ENTREGA.md`, seção 3; o contexto de cada uma, em `decisoes/`.

| Regra | Por quê |
|---|---|
| O cabeçalho embaça e some em degradê: sem borda, sombra, grão ou barra no pé | O pedido de 08/12 tinha sido entendido como vidro fosco; o usuário corrigiu |
| Título de até 6 palavras; no máximo uma linha de apoio, de até 9; nada de parágrafo | Ninguém lê tudo (o time em 08/12, o usuário em 09/12) |
| Sem travessão no texto da página | Regra de texto do site da Homio (`../sitenovo/i18n/granito.ts`) |
| Só promessa que o produto cumpre; cliente citado pelo nome só com autorização | Regra do site da Homio |
| O que imita objeto se mexe com mola, não com curva de tempo fixo | Com menos texto, a arte e a física não podem ficar para trás |
| Ferramentas em `scripts/`, em pasta própria quando têm mais de um arquivo; o que geram vai para `.tmp/` | Pedido do usuário; os testes de 08/12 se perderam na pasta temporária do outro computador |
| Resumo de cada dia em `resumos/`, em Markdown (a fonte) e PDF | O Markdown é fácil de ler e de comparar no git; o PDF circula |
| Mudou algo que o ENTREGA.md ou o TAREFAS.md descrevem: atualizar junto | Os documentos só servem se estiverem em dia |

## Arquivos novos e o que mudou de lugar

| Arquivo ou pasta | O que é |
|---|---|
| `interface/fisica.js` | o motor de molas (`H.mola`) |
| `interface/pecas.js` | as peças do Desafio |
| `README.md`, `ENTREGA.md`, `TAREFAS.md` | o que é o projeto, o estado da entrega e o que falta |
| `CLAUDE.md` | regras de trabalho para o Claude, que vão junto com o repositório |
| `decisoes/` | pagina-e-tema, movimento, texto-curto e cabecalho-embacado |
| `scripts/fotos/` | fotos da página no Chrome sem janela (`fotos.ps1`, `cabeca.js`, `fim.js`) |
| `scripts/contar-palavras.ps1` | palavras visíveis por seção |
| `scripts/resumo/` | transforma o resumo em Markdown neste PDF (`resumo-pdf.ps1`, `estilo.css`) |
| `resumos/` | o PDF de 08/12, que saiu da raiz, e este resumo |
| `referencias/videos/` | o vídeo do OBS de 08/12, que saiu de `assets/` |

Mudaram `index.html`, `css/style.css`, `tema/tema.css`, `interface/cena.js`, `interface/revelar.js` e `interface/nucleo.js`. Saíram o grão do vidro, a barra de leitura do cabeçalho e as variáveis `--header-fundo`, `--header-sombra`, `--header-reflexo` e `--grao-alfa`.

## Problemas encontrados e como foram resolvidos

Mais recente primeiro.

| Problema | Causa | Como ficou |
|---|---|---|
| Foto tirada no meio da entrada das peças | O `load` da página chega tarde (a fonte vem do Google pela rede) e a rolagem de teste começava tarde | A ferramenta de fotos espera a rolagem terminar antes de contar o tempo da foto |
| Fotos do Chrome sem janela saíam antes das animações | O modo `--virtual-time-budget` não roda os quadros de verdade | O Chrome passou a ser controlado pelo protocolo de depuração, em tempo real (`scripts/fotos/`) |
| O primeiro passo do trilho acendia ao abrir a página | O marco do passo 1 é 0, e o alvo da pedra parava em 0 antes do trilho | Antes do trilho, o alvo vai até −0,04 |
| Peças ainda tortas na altura da leitura | O percurso para assentar e a espera entre peças eram longos | Percurso de 36% da tela e 3,5% de espera entre peças |
| "follow-up" quebrava no hífen e "frente?" ficava sozinha na linha | Quebra de linha comum do navegador | "follow-up" protegido contra quebra; títulos com quebra equilibrada |
| O cabeçalho desenhava uma linha | Em 08/12 o pedido foi entendido como vidro fosco, com borda, grão e barra | Embaçado em degradê, sem linha |
| Não deu para ver as páginas do PDF de 08/12 como imagem | Instalar e rodar uma biblioteca de PDF foi negado pela permissão | Texto lido com `pdftotext`; só o diagrama da página 7 ficou sem ver |
| O conector do Claude Docs não estava ligado | Não veio nesta sessão | Este resumo foi escrito em Markdown e virou PDF pelo Chrome (`scripts/resumo/`) |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 5. O que é novo hoje:

- **Desafio:** as peças chegam tortas e se assentam até a altura da leitura; com o mouse em cima, a peça se acerta na hora.
- **Solução:** a pedra desce com a leitura, estica se a rolagem for rápida, acende cada passo e abre uma onda no último.
- **Case:** cada número conta do zero e o desenho ao lado se completa junto.
- **Cabeçalho:** ao descer, embaça sem nenhuma linha; o anel do botão de voltar ao topo enche.

Conferido hoje no Chrome sem janela: computador (1440 × 900), celular (390 × 844), tema escuro, menu aberto e "reduzir movimento". Sem erro no console e sem rolagem lateral. **Ainda não conferido no Opera.**

Ferramentas, no PowerShell 7, a partir da raiz do projeto:

- `pwsh scripts/fotos/fotos.ps1 "desafio|1440|900|alvo=.dores&na=600|2.5"` tira a foto em `.tmp/fotos/`.
- `pwsh scripts/contar-palavras.ps1 -Antes 671bcb0` conta as palavras por seção e compara com 08/12.
- `pwsh scripts/resumo/resumo-pdf.ps1 "resumos/<nome do resumo>.md"` gera o PDF do resumo.

## Pendências para amanhã

Numeradas como no `TAREFAS.md`.

**Para começar o dia**

- 0.1 Conferir a página no Opera, pelo Live Server, nos dois temas.
- 0.2 Ajustar o balanço das peças e da pedra, se a conferência pedir.

**Com o time**

- 1.1 Aprovar o texto curto.
- 1.2 Confirmar as duas funções que ainda são suposição: orçamento com material e medidas, e acompanhamento até a instalação.
- 1.3 Definir com o Eduardo o destino e o texto do botão final. Na página de rocha ornamental do site da Homio, a ação principal é "Agendar demonstração".
- 1.4 e 1.5 Decidir a barra de abas dentro do site da Homio e como a página entra nele.
- 2.1 a 2.4 Stonera: autorização para citar o nome, os três números reais e o depoimento de até 20 palavras.

**Opcionais**

- 3.1 Usar a Young Serif também nos títulos das seções.
- 3.2 Trazer os testes com Puppeteer de 08/12 do outro computador, se ainda existirem.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`. Eles bastam em qualquer computador.
- Neste computador também há notas de memória do Claude: o registro do dia, o modelo deste resumo e as regras do cabeçalho, do texto curto e das ferramentas.
- O projeto de arte pode ser lido e atualizado pela ferramenta de Artifact, com o link da visão geral.
- Resumo do dia: escrever o `.md` em `resumos/` com este mesmo roteiro (visão geral, linha do tempo, o que mudou, regras novas, arquivos, problemas, como testar, pendências, glossário) e gerar o PDF com `scripts/resumo/resumo-pdf.ps1`.
- O commit de 08/12 é o `671bcb0`. O de hoje vem logo depois dele, na `main`.

## Glossário

Termos novos que aparecem neste resumo e no código, em ordem alfabética.

| Termo | O que é |
|---|---|
| Amortecimento (atrito) | Quanto a mola é freada. Pouco atrito: ela passa do ponto e balança antes de parar |
| Degradê com máscara | `mask-image`: a camada some aos poucos, sem borda. É o que tira a linha do cabeçalho |
| Marco | Onde cada passo fica no trilho, de 0 (o primeiro) a 1 (o último) |
| Mola | Movimento puxado até o alvo por uma força e freado por atrito; se o alvo muda no meio, segue de onde está |
| `pathLength="1"` | Faz qualquer traço de ícone medir 1, para o mesmo valor desenhar todas as formas |
| Peça | Cada dor do Desafio: um cartão que chega torto e se assenta com a leitura |
| Pedra | A bolinha que desce o trilho da Solução |
| Protocolo de depuração | O jeito de controlar o Chrome por script, o mesmo que o Puppeteer usa; é como as fotos são tiradas |
| Rigidez | Quanto a mola puxa. Mais rigidez, chega mais rápido |
| `text-wrap: balance` | Quebra o título em linhas de tamanho parecido, sem palavra sozinha embaixo |
| `.tmp/` | Pasta do que as ferramentas geram (fotos, cópias de teste), fora do git |
| `--n` | O valor final de um número do case, que o desenho ao lado usa para se completar |
