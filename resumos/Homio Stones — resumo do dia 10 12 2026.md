# Homio Stones — resumo do dia 10/12/2026

Escrito em 10/12/2026, às 17h45 (horário de Brasília). Este PDF sai do arquivo `.md` de mesmo nome, na pasta `resumos/`.

## Visão geral

A Homio Stones é a landing page do produto da Homio para marmorarias. Ela entra dentro do site da Homio, não é um site separado. Em 10/12/2026 o roteiro de teste virou uma conferência automática, que a página passou inteira (29 de 29 itens), e o trilho da Solução trocou a bolinha por uma linha roxa que desce com uma gota de luz.

- **Pasta do projeto:** `c:\Users\paulo\vdf`, clonada do GitHub (github.com/pcmirandola34-del/vdf).
- **Estado completo do projeto:** no `ENTREGA.md` (mapa, regras, como testar e armadilhas) e no `TAREFAS.md` (o que falta). Este resumo conta o dia e aponta para eles.
- **Ferramenta nova:** `scripts/conferir/`, que roda sozinha o roteiro de teste no Chrome, o mesmo motor do Opera.
- **Dia anterior:** `resumos/Homio Stones — resumo do dia 09 12 2026.md`.

## Linha do tempo do dia

Foram cinco pedidos entre as 16h56 e as 17h45 (horário de Brasília), com o computador reiniciado no meio. As horas com "~" são aproximadas: saem do relógio conferido durante o trabalho e da hora dos commits. Mais recente primeiro:

| Hora | Pedido | O que foi entregue |
|---|---|---|
| 17h43 | Fazer o resumo para abrir uma janela nova, e commitar | Este resumo, em Markdown e PDF; o `CLAUDE.md` com a regra da conversa em português e a da conferência; o commit do dia |
| ~17h30 | Tirar a bolinha do trilho e deixar uma mini animação da linha roxa descendo, "bem feito" | A linha desce sem passar do ponto, com a ponta em degradê e uma gota de luz escorrendo; conferência de novo com 29 de 29. Entregue às 17h40 |
| 17h22 | Depois de reiniciar: voltar à tarefa. E deixar a conversa em português | Conferência de novo: 29 de 29, a leitura a 0 px ao arrastar a janela; tarefa 0.1 fechada. Conversa em português daqui para frente |
| ~17h10 | Salvar a tarefa e commitar, porque o computador ia reiniciar | `TAREFAS.md` e `ENTREGA.md` com o estado da tarefa; commit `0752d97` às 17h13, enviado ao GitHub |
| ~16h57 | Repassar a tarefa 0.1 (conferir no Opera) e executá-la | O Opera não está neste computador. O roteiro do `ENTREGA.md` virou a conferência automática; na primeira rodada inteira, 28 de 29 itens |
| 16h56 | — | Boa tarde; este computador estava igual ao GitHub (`5e7b35f`) |

## O que mudou na página

Só o trilho da Solução. O resto ficou como em 09/12.

| | Antes (09/12) | Agora (10/12) |
|---|---|---|
| O que desce | Uma bolinha (a "pedra") e a linha atrás dela | Só a linha roxa |
| Movimento | Mola que passava 2% do ponto; a bolinha esticava na rolagem rápida | Mola com atrito crítico (rigidez 120, atrito 22): desce macia e para onde a leitura está |
| Ponta | A bolinha, com halo | Some em degradê, com um brilho roxo que acompanha a forma |
| Animação | Uma onda abria no último passo | A cada 2,6 s, uma gota de luz escorre pela parte cheia e some na ponta, como o convite para rolar do hero |
| Passos | Acendiam quando a bolinha chegava | Acendem quando a linha chega |

Com "reduzir movimento" ligado, a linha vai direto para o lugar e a gota não aparece. A decisão, com o motivo, está em `decisoes/movimento.md`.

## Regras e decisões novas

Valem daqui para frente. A lista completa está no `ENTREGA.md`, seção 3.

| Regra | Por quê |
|---|---|
| Conversa com o usuário sempre em português, inclusive nas mensagens curtas entre um passo e outro | Pedido do usuário em 10/12; está no `CLAUDE.md` |
| O trilho da Solução não tem bolinha: só a linha roxa, que cresce em altura e não passa do ponto | Pedido do usuário em 10/12 |
| Mudou a página: rodar a conferência automática antes de entregar | 29 itens em cerca de dois minutos; está no `CLAUDE.md` |
| Rodada longa vai em segundo plano pelo Bash | A janela de PowerShell que o Claude usa cortou a conferência no meio, sem erro do script |

## Arquivos novos e o que mudou

| Arquivo | O que é |
|---|---|
| `scripts/conferir/conferir.ps1` | roda o roteiro de teste no Chrome sem janela: servidor local no lugar do Live Server, dois temas, celular, outra aba, link direto, "reduzir movimento" e abrir direto do arquivo |
| `scripts/conferir/roteiro.js` | as 29 verificações, que rodam dentro da página e devolvem o que mediram |
| `resumos/Homio Stones — resumo do dia 10 12 2026` | este resumo (`.md` e `.pdf`) |

Mudaram `index.html` (a bolinha virou a linha), `css/style.css` (o trilho), `interface/cena.js` (a mola da linha, sem esticar e sem onda), os comentários de `interface/fisica.js` e `interface/nucleo.js`, e os documentos `CLAUDE.md`, `ENTREGA.md`, `TAREFAS.md`, `README.md` e `decisoes/movimento.md`.

## Problemas encontrados e como foram resolvidos

Mais recente primeiro.

| Problema | Causa | Como ficou |
|---|---|---|
| A conversa estava em inglês | Erro do Claude | Tudo em português daqui para frente; a regra está no `CLAUDE.md` e na memória |
| A conferência era cortada no meio, sem erro | A janela de PowerShell que o Claude usa encerra execuções longas | Rodar em segundo plano pelo Bash |
| Ao arrastar a janela, a leitura saiu 12 px do lugar no meio do caminho, uma vez | Não se repetiu: 0 px nas outras rodadas. Suspeita: a âncora de rolagem do próprio Chrome (`overflow-anchor`) | Anotado no `ENTREGA.md`, seção 6. Se voltar, testar `overflow-anchor: none` |
| O teste do anel do case deu "NaN" | O Chrome devolve o valor calculado como `calc(13px)` | A conferência lê o primeiro número do valor; o anel estava certo |
| O teste do link direto ficou esperando para sempre | Ir de `index.html` para `index.html#case-stonera` só move o `#` dentro da mesma página | A conferência abre `index.html?direto#case-stonera` |
| O Opera não está neste computador | Ele fica no outro computador | Conferido no Chrome, que usa o mesmo motor; o olhar no Opera é a tarefa 0.2 |

## Como testar

- `pwsh scripts/conferir/conferir.ps1` roda os 29 itens em cerca de dois minutos. O relatório sai em `.tmp/conferir/relatorio.txt` e as fotos, em `.tmp/conferir/`.
- O que olhar com os olhos, no novo: no trilho da Solução, a linha desce sem bolinha, para onde a leitura está e, de tempos em tempos, uma gota de luz escorre por ela.

Rodadas de hoje: a primeira inteira deu 28 de 29 (o desvio de 12 px); as duas seguintes, inclusive depois da troca da bolinha, deram 29 de 29. **Ainda não conferido no Opera.**

## Pendências para amanhã

Numeradas como no `TAREFAS.md`.

**Para começar o dia**

- 0.2 Olhar a página no Opera do outro computador, pelo Live Server, nos dois temas: o movimento das peças e da linha nova do trilho.
- 0.3 Ajustar as molas, se esse olhar pedir.

**Com o time**

- 1.1 Aprovar o texto curto.
- 1.2 Confirmar as duas funções que ainda são suposição: orçamento com material e medidas, e acompanhamento até a instalação.
- 1.3 Definir com o Eduardo o destino e o texto do botão final.
- 1.4 e 1.5 Decidir a barra de abas dentro do site da Homio e como a página entra nele.
- 2.1 a 2.4 Stonera: autorização para citar o nome, os três números reais e o depoimento de até 20 palavras.

**Opcionais**

- 3.1 Usar a Young Serif também nos títulos das seções.
- 3.2 Trazer os testes com Puppeteer de 08/12 do outro computador, se ainda existirem. A conferência automática já cobre o que eles faziam.

## Para retomar (nota para o Claude)

- Numa janela nova, comece pelo `CLAUDE.md`, depois o `ENTREGA.md` e o `TAREFAS.md`. Eles bastam em qualquer computador.
- Converse em português, inclusive nas mensagens curtas.
- O próximo passo é a tarefa 0.2, que só o usuário faz (no Opera do outro computador), e as decisões do time. Se ele pedir mudança na página, rode a conferência depois, em segundo plano pelo Bash.
- Neste computador também há notas de memória do Claude: o registro de 10/12, o modelo deste resumo e as regras do cabeçalho, do texto curto, das ferramentas e da conversa em português.
- A página do projeto de arte de 09/12 ainda fala da bolinha ("pedra"); ela é o retrato daquele dia.
- Commits: `671bcb0` (08/12), `5e7b35f` (09/12), `0752d97` (10/12, antes de reiniciar) e o deste resumo, logo depois, na `main`.

## Glossário

Termos novos que aparecem neste resumo e no código, em ordem alfabética.

| Termo | O que é |
|---|---|
| Âncora de rolagem do Chrome | `overflow-anchor`: o próprio navegador tenta manter o trecho lido no lugar quando o conteúdo acima muda. Pode brigar com o `interface/adaptacao.js` |
| Atrito crítico | O atrito exato para a mola chegar o mais rápido possível sem passar do ponto: 2 × raiz da rigidez (para 120, cerca de 22) |
| Conferência automática | `scripts/conferir/`: o roteiro de teste rodado pelo próprio Chrome, item por item, com o que mediu |
| `drop-shadow` | Sombra (aqui, brilho) que segue a forma desenhada, inclusive a ponta em degradê, e não a caixa do elemento |
| Gota de luz | O brilho branco que escorre pela linha do trilho de tempos em tempos |
| Servidor local | Programa que entrega os arquivos da pasta pelo navegador (`http://localhost:5599`), no papel do Live Server durante a conferência |
