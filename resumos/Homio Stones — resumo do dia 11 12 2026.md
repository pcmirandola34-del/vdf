# Homio Stones — resumo do dia 11/12/2026

Escrito em 11/12/2026, às 17h20 (horário de Brasília). Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

## Visão geral

A Homio Stones é a landing page do produto da Homio para marmorarias. Ela entra dentro do site da Homio, não é um site separado. Em 11/12/2026 o dia teve duas partes: uma varredura de defeitos, que virou tarefas, e um ajuste forte de marca, que deixou a página como uma landing da Homio e da Stonera juntas.

- **Pasta do projeto:** `c:\Users\opera\Desktop\Nova pasta\Homestones`, no computador `opera` (o caminho tem espaço). Repositório: github.com/pcmirandola34-del/vdf, branch `main`.
- **Estado completo do projeto:** no `ENTREGA.md` (mapa, regras, como testar e armadilhas) e no `TAREFAS.md` (o que falta). Este resumo conta o dia e aponta para eles.
- **Ponto de volta:** o commit `50de532` e o branch local `site-antigo` guardam a página como ela era antes da marca. Nada foi enviado ao GitHub.
- **Decisão do dia:** `decisoes/marca-homio-stonera.md`.
- **Dia anterior:** `resumos/Homio Stones — resumo do dia 10 12 2026.md`.

## Linha do tempo do dia

Quatro pedidos, mais um commit de ponto de volta no meio. Mais recente primeiro:

| Hora | Pedido | O que foi entregue |
|---|---|---|
| ~17h20 | Resumo do dia e novo commit, com o mesmo nome mais "2.0" | Este resumo, em Markdown e PDF, e o commit do dia |
| 17h17 | "Commita no git" | Commit `665b260`, "Marca conjunta Homio e Stonera (11/12/2026)" |
| ~16h50 | (continuação do ajuste de marca) | Documentos em dia, varredura de nove larguras, alto contraste conferido, Vercel conferida, símbolos antigos tirados do git |
| 15h56 | "Antes de modificar, commita o que a gente já tem como site-antigo" | Commit `50de532` e branch `site-antigo` |
| ~14h30 | Ajuste muito forte: a página precisa ser uma landing baseada na Homio e na Stonera, com o branding o mais conectado possível, sem medo de mudar muito | Marca conjunta (seção seguinte) |
| ~13h | Continuar a varredura de defeitos, organizar em tarefas e fazer um resumo | Segunda varredura: sete defeitos novos (0.19 a 0.25) e o aviso de que este computador só tem PowerShell 5.1 (0.26) |

As horas com "~" são aproximadas: saem da hora dos commits e do relógio conferido durante o trabalho.

## O que mudou na página

A estrutura ficou igual: mesmas seções, âncoras e pontos de quebra. Mudou a marca. Cada uma tem o seu território, e as duas se encontram no logo e no selo.

| Onde | De quem | O que ficou |
|---|---|---|
| Logo do cabeçalho | As duas | Símbolo da Homio, "Homio" em Montserrat e "STONES" no jeito do nome da Stonera: Playfair, caixa alta espaçada, dourado |
| Selo do topo e da chamada final | As duas | "Homio × Stonera", cada uma com o seu símbolo; chegam de lados opostos e o × gira até o lugar |
| Título principal | As duas | Playfair Display (a letra dos títulos da Stonera), com "à frente" em itálico, do roxo ao azul do símbolo da Homio |
| Curva atrás do título | Homio | A curva do papel de parede da Homio: um fio com brilho e um véu roxo |
| Desafio, Solução e Benefícios | Homio | Roxo e azul do símbolo nos rótulos, na linha do trilho e nos ícones; partículas do fundo em roxo |
| Case | Stonera | Cartão marinho nos dois temas, com o selo dela, números dourados, depoimento em itálico e veios de pedra que se traçam |
| Chamada final | Homio | Cartão roxo, botão branco |
| Ícone da aba | Homio | Símbolo colorido na aba clara e branco na escura |

Textos novos, dentro da regra de texto curto: "Da pedreira ao cliente, sem intermediário." (linha do case) e "Pedra natural do Brasil" (no cartão). As duas traduzem frases do site da Stonera.

**Quatro tarefas fecharam de carona:** 0.9 (o ícone da aba sumia na aba clara), 0.14 (o botão roxo com o mouse subiu de 4,04:1 para 6,97:1 de contraste), 0.22 (as barras do case somem no alto contraste) e 3.3 (o símbolo do logo no tamanho de uso).

**Vercel:** a Young Serif deixou de subir (`assets/fontes/` entrou no `.vercelignore`), e a subida caiu de 289 para 223 KB. Ela continua no git porque o PDF dos resumos usa.

## Regras e decisões novas

A lista completa está no `ENTREGA.md`, seção 3; o contexto, em `decisoes/`.

| Regra | Por quê |
|---|---|
| Cada marca no seu território: Homio no topo, nas seções do produto e na chamada; Stonera no case; as duas no logo e no selo | Pedido do usuário em 11/12 |
| Título principal em Playfair Display, com destaque em itálico; o resto em Montserrat | Substituiu a Young Serif de 08/12, que não era de nenhuma das marcas |
| Antes de mudança grande, commitar o estado atual como ponto de volta, com um branch | Pedido do usuário; foi o `site-antigo` |
| Os cartões do case e da chamada não trocam com o tema; texto novo dentro deles usa `--case-*` ou `--chamada-*` | O marinho e o roxo são os mesmos nos dois temas, de propósito |

## Arquivos novos e o que mudou de lugar

| Arquivo ou pasta | O que é |
|---|---|
| `assets/marca/` | Símbolo da Homio (colorido e branco), selo da Stonera e dois ícones da aba, no tamanho de uso |
| `scripts/marca/reduzir-imagem.cjs` | Reduz uma imagem da marca pelo Chrome: corta a margem e reduz em etapas |
| `scripts/sonda/` | Sondas em Node com Puppeteer, para quando o PowerShell 7 não está à mão (`sonda`, `sonda2`, `sonda3`, `sonda-impressao`) |
| `decisoes/marca-homio-stonera.md` | A decisão do dia, com as fontes e o caminho de volta |

Mudaram `index.html`, `css/style.css`, `tema/tema.css`, `interface/revelar.js`, `scripts/conferir/roteiro.js`, `scripts/varrer/casos.js`, `.vercelignore`, `ENTREGA.md`, `TAREFAS.md` e `README.md`. Saíram do git `assets/simbolo-off.png` e `assets/simbolo-grafite.png`.

## Problemas encontrados e como foram resolvidos

Mais recente primeiro.

| Problema | Causa | Como ficou |
|---|---|---|
| Alto contraste: ponteiro do relógio, anel e "×" sumiam | O modo apaga fundos e cores de preenchimento | Bloco `forced-colors` no CSS; conferido nas fotos |
| Fotos do case mostravam o topo | O `clip` do Puppeteer conta da página inteira | Foto do elemento (`elemento.screenshot()`) |
| Página passava 12 px da borda em 320 px com barra de rolagem | "STONES" mais largo no logo | Espaço entre letras e entre logo e nome calculado pela largura; agora cabe |
| Curva fora do lugar em celular e tela quadrada | Porcentagens não seguiam o formato da tela | Círculo que passa sempre por dois pontos fixos, com `hypot()` |
| Veio dourado corria sobre o sublinhado do cartão | Caminho mal posto | Veio levado para o canto de baixo e mais fraco |
| Pasta `Símbolo-png` não abria | O acento está gravado em duas partes | Caminho achado com `S*mbolo-png` |
| Rodar PowerShell 7 baixado foi negado | Permissão do ambiente | Não foi contornado: as conferências usam as sondas em Node |

## Como testar

O roteiro completo está no `ENTREGA.md`, seção 5. O que é novo hoje:

- **Topo:** o selo chega pelos dois lados, o × gira até o lugar e a curva roxa aparece atrás do título.
- **Case:** o cartão é marinho nos dois temas; os veios dourados se traçam e os números contam.
- **Chamada final:** cartão roxo, botão branco e o selo das duas marcas embaixo.
- **Aba do navegador:** símbolo colorido com o sistema claro, branco com o escuro.

Conferido hoje no Chrome, pelas sondas: nove larguras (320 a 1920 px) nos dois temas, sem transbordo, texto cortado nem erro de console; cabeçalho sem sobreposição de 961 a 1200 px; mouse, teclado, alto contraste e "reduzir movimento"; e o que sobe para a Vercel. **Não conferido:** `conferir.ps1` e `varrer.ps1` (precisam do PowerShell 7), Opera, Safari e a impressão no papel.

Ferramentas, a partir da raiz do projeto:

- `node scripts/sonda/sonda.cjs 320,390,1440 claro,escuro` fotografa cada seção e mede.
- `node scripts/sonda/sonda2.cjs forcado` roda uma situação de uso (também `estreito`, `mouse`, `teclado`, `impressao`).
- `node scripts/sonda/sonda3.cjs marca` filma a entrada do selo e dos veios.
- `powershell -File scripts/conferir-vercel.ps1` diz o que sobe para a Vercel.

## Pendências para amanhã

Numeradas como no `TAREFAS.md`.

**Para começar o dia**

- 1.9 Mostrar a marca conjunta ao time. Se não aprovarem, voltar pelo `site-antigo`.
- 0.2 Olhar a página no Opera, nos dois temas.
- 0.17 Abrir a página num Android e num iPhone: o Safari nunca foi testado (agora também a curva, o itálico com degradê e o ícone por tema).

**Defeitos abertos da varredura:** 0.8 (anéis no Firefox), 0.10 e 0.11 (menu), 0.12 (números do case no celular), 0.13 (larguras abaixo de 320 px), 0.15 (dois cliques no tema), 0.19 (impressão), 0.20 (sem JavaScript), 0.21 (# quebrado), 0.23 (voltar pelo navegador), 0.24 (caminho com espaço), 0.25 (foco do painel) e 0.26 (PowerShell 7 neste computador).

**Com o time e com a Stonera**

- 1.1 a 1.5 Texto curto, funções do texto, botão final e entrada no site da Homio.
- 2.1 Autorização para citar o nome da Stonera e usar o selo dela e as duas frases traduzidas.
- 2.2 a 2.4 Os três números reais e o depoimento.

**Opcional**

- 3.1 Usar a Playfair Display também nos títulos das seções.

## Para retomar (nota para o Claude)

- Comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`. Eles bastam em qualquer computador.
- Neste computador (`opera`) só há PowerShell 5.1. Para testar, use `scripts/sonda/` (precisa de `npm install` na pasta, uma vez).
- Os commits do dia: `50de532` (ponto de volta) e depois o da marca conjunta e o deste resumo, na `main`. Nada foi enviado ao GitHub.
- O pedido de hoje foi "branding o mais conectado possível, sem medo de mudar muito". Se o time rejeitar, o caminho de volta é o branch `site-antigo`.

## Glossário

Termos novos que aparecem neste resumo e no código, em ordem alfabética.

| Termo | O que é |
|---|---|
| Alto contraste (cores forçadas) | Modo do Windows que troca as cores da página e apaga fundos; exige borda ou cor de sistema para o que é só fundo |
| Branch `site-antigo` | Marca no git do estado de antes da marca conjunta, para voltar se preciso |
| `hypot()` | Função de CSS que dá a hipotenusa; calcula o raio da curva atrás do título |
| Playfair Display | A letra dos títulos da Stonera, usada no título principal, no nome dela e nos números do case |
| Selo | A pílula "Homio × Stonera", com o símbolo de cada marca |
| Sonda | Script em Node que abre a página no Chrome (Puppeteer), fotografa e mede |
| Território | A parte da página que pertence a uma marca: Homio no topo e na chamada, Stonera no case |
| Veios | Linhas douradas que imitam veios de pedra e se traçam no cartão do case |
