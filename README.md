# Homio Stones

Landing page do Homio Stones, o produto da Homio que lê o estoque do ERP e monta
um catálogo online. É para exportadoras e distribuidoras de mármore, granito e
quartzito.

A página mora dentro do site da Homio (homio.com.br). Aqui ficam a versão avulsa
dela, as ferramentas que a conferem e o pacote que a leva para o site. HTML, CSS e
JavaScript puros, sem biblioteca e sem etapa de build.

Desde 17/12/2026 o trabalho segue no ramo `pagina-homio-stones` do repositório do
site ([por quê](decisoes/site-da-homio.md)).

## Abrir

- Pelo Live Server do VS Code ("Go Live"): abre em http://127.0.0.1:5500.
- Ou direto do disco: abrir o `index.html` no navegador.
- No ar, fora da busca: <https://homiostones.vercel.app/>.

## Onde está cada coisa

| Pasta ou arquivo | O que tem |
|---|---|
| `index.html` | a página: seções, textos e a ordem dos scripts |
| `css/style.css` | layout e componentes |
| `tema/` | as cores da página (um tema só, o claro) e das cenas escuras |
| `interface/` | sistema de interface: rolagem, entradas, molas, carrossel, dúvidas e adaptação à janela |
| `cabecalho-homio/` | réplica do menu do site da Homio, só para ver a página como ela fica lá |
| `site-novo/` | o pacote da landing para o site da Homio. É gerado: não editar à mão ([LEIA-ME](site-novo/LEIA-ME.md)) |
| `assets/` | a foto de pedra, as imagens da marca e a letra do PDF do resumo do dia |
| `scripts/` | ferramentas: conferência, varredura de defeitos, sondas, fotos, imagens, desenhos das fichas, gerador do pacote e PDF do resumo do dia |
| `vercel.json` e `.vercelignore` | a página na Vercel: fora da busca, e só ela sobe ([decisão](decisoes/vercel.md)) |
| `decisoes/` | as decisões do projeto, uma por arquivo, com data e motivo |
| `resumos/` | o resumo de cada dia de trabalho, em PDF |
| `referencias/` | material de referência, como o vídeo de feedback gravado no OBS |

## Conferir

Precisa de Node, do Chrome e, uma vez, de `npm install` em `scripts/sonda/`:

```sh
node scripts/conferir/conferir.cjs    o combinado funciona?
node scripts/varrer/varrer.cjs        transbordo, contraste, toque e foco
node scripts/varrer/casos.cjs         teclado, impressão, voltar, sem JavaScript
```

## Para continuar

- [ENTREGA.md](ENTREGA.md): o que existe, as regras, como testar e as armadilhas.
- [TAREFAS.md](TAREFAS.md): o que falta, em ordem.
