# Página única, tema do navegador e sem rodapé (08/12/2026)

**Decidido em 08/12/2026, às 14h26**, a partir do feedback do time sobre a
primeira versão, que era escura, tinha cinco páginas e rodapé próprio.

**Superado em parte em 15/12/2026.** A página única continua valendo. O tema do
navegador e o seletor saíram, a pedido do usuário: a página tem um tema só, o
claro, também para quem usa o navegador no escuro. Topo, case e cartão de
agendar seguem escuros. As
âncoras de hoje estão no [ENTREGA.md](../ENTREGA.md).

---

## A regra

- **Uma página só.** As seções são âncoras (`#desafio`, `#solucao`,
  `#case-stonera`, `#beneficios`, `#contato`), nunca arquivos HTML separados.
- **Sem cabeçalho e rodapé institucionais.** Eles vêm do site da Homio, onde
  esta página vai entrar. Aqui só existe a barra do produto, com o menu das
  seções.
- **O tema segue o do navegador.** Claro por padrão, com as cores do site da
  Homio (fundo `#f9fafb`, texto `#191919`), e escuro para quem usa modo escuro.
- **O seletor guarda a escolha** (acrescentado às 17h49): a escolha fica salva
  neste navegador, e escolher de novo o tema do sistema apaga a escolha, para
  a página voltar a seguir o navegador.

## Por quê

A Homio Stones é uma extensão do homio.com.br, não um site separado. E o modo
escuro fixo foi rejeitado: não combina com marmorarias.

## Como terminou

As duas perguntas que ficaram abertas aqui se resolveram em 16 e 17/12: a barra de
abas virou um índice, abaixo do menu da Homio, e a página entrou no site, que é
React, num ramo só dela ([a landing dentro do site da Homio](site-da-homio.md)).
