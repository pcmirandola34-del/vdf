# Homio Stones — resumo do dia 16/12/2026

Atualizado em 16/12/2026, às 17h35. Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

## Visão geral

O dia teve duas partes. Na primeira, ajustes na página: cartão de agendar com o texto da folha, dúvidas com título grande, carrossel sem cópias e página mais leve. Na segunda, a landing foi preparada para morar dentro do site da Homio: o nosso menu virou um índice da página, e saiu um pacote pronto para instalar no site oficial. Nada foi enviado ao repositório do site.

- **Pasta do projeto:** `Homestones`, no computador `opera`
- **Repositório:** github.com/pcmirandola34-del/vdf, branch `main` (público)
- **Publicação:** https://homiostones.vercel.app/ (endereço de teste, fora da busca)
- **Para continuar:** `ENTREGA.md` (mapa, regras e testes) e `TAREFAS.md` (o que falta)
- **Dia anterior:** `resumos/Homio Stones — resumo do dia 15 12 2026.md`

## Linha do tempo do dia

Mais recente primeiro. As horas são as dos pedidos.

| Hora | Pedido | O que foi entregue |
|---|---|---|
| 17h25 | Resumo do dia e envio ao GitHub | Este resumo, os documentos em dia e o envio à `main` |
| 15h48 | Deixar o código pronto para entrar no site da Homio, com o cabeçalho deles em cima | Pacote em `site-novo/`, com instalador, versão em inglês e teste no navegador. O cabeçalho da Homio aparece aqui como prévia |
| 15h48 | Decidir o destino do nosso menu | Virou um índice da página: barra menor, logo abaixo do topo, que não repete nada do menu da Homio |
| 15h48 | Tirar do botão final a animação de seguir o mouse | O botão fica parado no lugar |
| 15h48 | Interação nas pílulas "Com essa estrutura, sua empresa" | Com o mouse em cima, a pílula sobe um pouco e o visto se desenha |
| 15h48 | Voltar a cor original do título do topo | "compra dos seus clientes." saiu do cinza e voltou à cor do título |
| ~14h40 | Carrossel sem clones, defeitos que pesam e atalho de FPS | As mesmas quinze fichas andam em ciclo, as animações param fora da tela e o Ctrl+A mostra os quadros por segundo |
| 14h34 | Plano para os textos que parecem feitos por IA | Proposta em `decisoes/plano-redesign-topicos.md`, com cinco decisões. Nada foi aplicado |
| 14h31 | Carrossel voltar a andar 1 segundo depois de solto; tirar o ponto de interrogação e aumentar o título das dúvidas | Feito |
| 14h22 | O carrossel não parar com o mouse em cima | Só para enquanto alguém segura ou arrasta, ou com o foco do teclado |
| 14h10 | Testar as dúvidas no modelo 1 | Título em cima e perguntas de margem a margem |
| 13h46 | Trocar o cabeçalho das dúvidas | Só o texto "Principais Dúvidas", em negrito |
| 13h19 | Pôr o texto da folha no cartão de agendar | Frase nova, botão "Agende sua demonstração" e link de dúvida pelo WhatsApp |

## O que mudou na página

| Parte | Antes | Agora |
|---|---|---|
| Topo | Segunda linha do título em cinza | Título inteiro na mesma cor |
| Menu | Barra com logo, abas e botão | Índice com as quatro seções, abaixo do menu da Homio |
| Plataforma | Pílulas paradas | Pílulas que respondem ao mouse |
| Resultados | Fichas copiadas para dar a volta; parava com o mouse em cima | Quinze fichas, sem cópias; não para com o mouse em cima |
| Dúvidas | Título ao lado das perguntas | "Principais Dúvidas" grande, em cima, e perguntas na largura toda |
| Agendar | Texto antigo e botão que seguia o mouse | Texto da folha, botão parado e link para o WhatsApp |
| Peso | 1.606 elementos; animações rodando fora da tela | 1.071 elementos no fim da revisão de peso; fora da tela, tudo para |

## Regras e decisões novas

| Regra | Por quê |
|---|---|
| A landing nunca mexe no menu do site nem passa por cima dele | Ela vai morar dentro do site da Homio |
| O original é a nossa página; o pacote sai dela por um gerador | Duas versões mantidas à mão ficariam diferentes |
| O repositório do site é só para leitura | O trabalho e os envios são só no vdf |
| Animação sem fim só roda com o bloco dela na tela | A página trabalhava sem ninguém ver |

O contexto está em `decisoes/site-da-homio.md` e `decisoes/pagina-leve.md`.

## Arquivos

| Arquivo | O que aconteceu |
|---|---|
| `site-novo/` | Novo: o pacote para o site da Homio. Começar pelo `LEIA-ME.md` |
| `scripts/site-novo/` | Novo: gera o pacote e testa a landing dentro do site |
| `cabecalho-homio/` | Novo: prévia do menu da Homio, só para esta página |
| `interface/descanso.js` e `interface/chegada.js` | Novos: pausa das animações fora da tela e chegada à página |
| `interface/toque.js` | Apagado, com a animação de seguir o mouse |
| `temporario/` | Novo e temporário: o marcador de FPS |
| `scripts/conferir/conferir.cjs` e `scripts/varrer/varrer.cjs` | Novos: as conferências que pediam PowerShell 7 agora rodam neste computador |
| `decisoes/` | Três arquivos novos: página leve, plano dos tópicos e site da Homio |

## Problemas encontrados e como foram resolvidos

| Problema | Como ficou |
|---|---|
| O carrossel ficava parado depois de solto | O clique deixava o foco preso na fileira. Agora só conta o foco de quem usa o teclado |
| O brilho do fundo passava por cima do rodapé do site | Agora ele termina junto com a landing |
| Três defeitos que já estavam no site da Homio: ícone do menu que some e menu que abre espremido, no celular; linha do rodapé larga demais em telas pequenas | Não foram mexidos. Estão no `LEIA-ME.md` do pacote, para avisar quem cuida do site |

## Como testar

Abrir o `index.html` pelo Live Server e olhar o topo, o índice, as pílulas da Plataforma, o carrossel, as dúvidas e o cartão de agendar. Para pôr a landing numa cópia do site da Homio, seguir o `site-novo/LEIA-ME.md`.

**Conferido**, no Chrome:

- A página: 20 de 23 itens da conferência passaram. Os outros três são do teste, e não da página: ele ainda espera o título e as dúvidas como eram antes e lê o índice antes de ele terminar de sair da tela. Falta atualizar o teste.
- O índice e a prévia do menu da Homio: 137 medidas, todas certas.
- O carrossel em quatro larguras, com mouse, dedo e teclado, com "reduzir movimento", sem JavaScript e no papel.
- Numa cópia do site da Homio: as 48 páginas montam, nenhuma tem violação de acessibilidade, e a landing sai com o mesmo texto, lugar e medida da nossa em cinco larguras.

**Não conferido:** Opera, Safari e celular de verdade; a varredura em nove larguras depois das mudanças da tarde; e a repetição de todos os testes dentro do site na última versão do pacote.

## O que falta

- **Número do WhatsApp:** o link de dúvida abre a conversa sem destinatário.
- **Escolher a landing do site:** o site da Homio já tem, num ramo, outra versão no mesmo endereço.
- **Aprovar a versão em inglês**, que é tradução nossa.
- **Nome da Stonera no topo:** pedir a autorização ou tirar.
- **Decidir o plano dos tópicos:** são cinco decisões.
- **Tirar o marcador de FPS** antes da entrega final.
- **Decidir se o repositório fica privado.**

A lista completa está no `TAREFAS.md`.
