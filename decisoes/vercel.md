# Vercel: sobe só a página, fora da busca (10/12/2026)

**Pedido do usuário em 10/12/2026, perto das 19h45**, logo depois de o commit
da moldura ir para o GitHub: "Comita na Vercel também."

---

## O que havia

- O repositório não estava ligado à Vercel. O GitHub não registrava nenhuma
  publicação, nem marca da Vercel em commit algum.
- Este computador não tem a ferramenta da Vercel, nem o Node que ela exige,
  nem login guardado. Daqui não dá para publicar.
- O site da Homio (`../sitenovo`) está na Vercel, a partir do GitHub.

## A decisão

Publicar pelo mesmo caminho do site da Homio: **o repositório do GitHub ligado
à Vercel**. Liga uma vez, no site dela. Depois, cada envio à `main` publica
sozinho, e "commitar na Vercel" passa a ser o mesmo que commitar e enviar ao
GitHub. Nenhuma ferramenta nova instalada no computador.

Ligar é de quem tem a conta ([TAREFAS.md](../TAREFAS.md), 0.6):

1. Abrir vercel.com/new e entrar com a conta do GitHub que tem o repositório.
2. Escolher o repositório `vdf`. Se ele não estiver na lista: "Adjust GitHub
   App Permissions" e liberar.
3. Deixar "Framework Preset" em "Other" e não preencher comando de build: a
   página é HTML puro. O nome do projeto vira o endereço, então vale trocar
   `vdf` por `homio-stones`.
4. "Deploy".

Se a Homio já tem um time na Vercel, o projeto pode nascer dentro dele: é só
escolher o time antes de criar.

## O que sobe

Só a página: `index.html`, `css/`, `tema/`, `interface/` e `assets/` (20
arquivos, 367 KB em 10/12). O `.vercelignore` barra os documentos,
`decisoes/`, `resumos/`, `scripts/` e `referencias/`, que tem um vídeo de
12 MB. Tudo isso continua no git.

Pasta nova que não for da página entra no `.vercelignore`. A conferência
mostra o que está subindo sem a página pedir.

## Fora da busca, por enquanto

A Vercel põe a página num endereço aberto a quem tiver o link. E a página
ainda é rascunho: os números do case são inventados e a Stonera não autorizou
o uso do nome ([ENTREGA.md](../ENTREGA.md), seção 3, e a fase 2 do TAREFAS).

Por isso o `vercel.json` manda `X-Robots-Tag: noindex, nofollow` em tudo: os
buscadores não listam a página. Isso **não tranca o endereço**. Enquanto a
fase 2 não fechar, o link é só para o time.

Quando a página do site da Homio for ao ar, decidir o destino desta
([TAREFAS.md](../TAREFAS.md), 2.5). As duas na busca, com o mesmo texto,
atrapalham uma à outra: o natural é esta continuar fora. Se um dia ela tiver de
aparecer, sai do `vercel.json` só a linha do `X-Robots-Tag`.

## Cabeçalhos de segurança (17/12/2026)

O `vercel.json` manda outros três, que ficam sempre, com a página na busca ou
não:

| Cabeçalho | Para quê |
|---|---|
| `X-Content-Type-Options` | o navegador não adivinha o tipo de um arquivo |
| `Referrer-Policy` | quem sai daqui leva só o endereço do site, sem o resto |
| `Permissions-Policy` | câmera, microfone e localização desligados: a página não usa |

## Como conferir

- **Antes de enviar**, quando entrar arquivo que a página usa:
  `pwsh scripts/conferir-vercel.ps1`. Procura o que só quebra lá: nome com
  maiúscula trocada (o Windows não diferencia, a Vercel sim) e arquivo que a
  página pede e não sobe.
- **Depois da primeira publicação** ([TAREFAS.md](../TAREFAS.md), 0.7): a
  página abre no endereço da Vercel, `/TAREFAS.md` no mesmo endereço dá "não
  encontrado" e a resposta traz o `X-Robots-Tag`. A documentação da Vercel não
  diz com todas as letras que o `.vercelignore` vale para o que vem do GitHub;
  este é o teste que confirma.
- **Depois de cada envio** (desde 18/12/2026): `node scripts/sonda/no-ar.cjs`. Diz se
  o que está no ar é o último commit: compara, byte a byte, os arquivos que sobem,
  repete o teste acima e abre a página em 1440 e 390 px, à procura de erro no console.
