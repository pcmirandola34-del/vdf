# Homio Stones: a landing pronta para o site da Homio

Este pacote põe a landing da Homio Stones dentro do site oficial, em `/stones`
e `/en/stones`, com o menu e o rodapé que o site já tem.

Em 17/12/2026 ele foi instalado num ramo do site, o `pagina-homio-stones`, saído
da `main` daquele dia. Quem tem esse ramo não precisa instalar nada.

## Instalar

Crie um ramo no repositório do site e rode, desta pasta:

```
node instalar.cjs "C:\caminho\do\site"
```

Depois, na pasta do site:

```
npm run build
npm run acessibilidade
npm run dev
```

Abra `/stones` e `/en/stones`. Para só ver se está tudo no lugar, sem gravar
nada: `node instalar.cjs "C:\caminho\do\site" --conferir`.

O instalador:

- copia 24 arquivos novos;
- acrescenta a importação e a rota no `App.tsx`;
- acrescenta a página na lista do `scripts/rotas.js`;
- não usa o git e não mexe em mais nada. Rodar de novo não repete nada;
- para, sem gravar, se a rota `/stones` já for de outra página. Para usar outro
  endereço: `--rota nome`;
- para, sem gravar, se algum arquivo da landing foi editado no site, e diz qual.

## O que vem no pacote

| Arquivo | O que é |
|---|---|
| `pages/HomioStonesPage.tsx` | a página: título de busca, estilo e blocos |
| `components/homio-stones/*.tsx` | um arquivo por bloco: topo, plataforma, diferenciais, depoimento, fecho, resultados, dúvidas, agendar e voltar ao topo |
| `components/homio-stones/estilo.css` | o estilo da landing |
| `components/homio-stones/interface/` | o movimento da página |
| `i18n/homioStones.ts` | os textos em português e inglês |
| `public/homio-stones/pedra-900.webp` | a foto da pedra |

## Como se comporta

- **O menu do site não muda**, fica sempre por cima e é o único: a landing não tem
  menu próprio.
- O botão de agendar do menu leva ao cartão do fim da página. O botão do cartão
  abre `/agendar-demo`, sem recarregar.
- `/stones#plataforma`, `#diferenciais`, `#depoimento`, `#estrutura`, `#resultados`,
  `#duvidas` e `#agendar` levam direto à seção, para uma chamada do site ou um link de
  e-mail.
- O estilo só vale dentro da landing: nenhuma outra página muda.
- O movimento liga ao entrar na página e desliga ao sair dela.
- Sem JavaScript, ou com "reduzir movimento" ligado, o texto todo aparece.

## Antes de ir ao ar

- **Escolher a versão.** O site tem um ramo, `landing-homio-stones`, com outra
  landing no mesmo endereço. Só uma das duas pode ficar.
- **Número do WhatsApp.** O link "Gostaria de tirar uma dúvida" ainda não tem
  número.
- **Nome da Stonera** no topo: falta a autorização do cliente.
- **Depoimento do Eduardo:** faltam a autorização, o sobrenome, a empresa e a foto.
- **Inglês:** a tradução é nossa e ninguém aprovou ainda.
- **Rótulos dos desenhos:** os das fichas de Resultados (nomes de pedra, códigos,
  preços, horas) são exemplos nossos, nos dois idiomas. Vale aprovar.
- **Agenda:** os pedidos caem na agenda geral. Para separar os da Homio Stones,
  falta criar a etiqueta dela.
- **Chamada:** falta decidir de que lugar do site o visitante chega aqui.
- **Título e descrição de busca:** são os da página avulsa. Vale revisar.

## Atualizar

A landing pode mudar na página avulsa ou direto no ramo do site.

- **Mudou na página avulsa:** no repositório dela, rode
  `node scripts/site-novo/gerar.cjs` e instale de novo.
- **Mudou direto no site:** a mudança fica só lá. Na próxima instalação, o
  instalador para e diz quais arquivos foram editados, para nada se perder. Leve a
  mudança à mão; `--por-cima` grava mesmo assim e apaga a edição.

Arquivo que deixou de ser usado não some sozinho: o instalador lista, e você apaga.

## Tirar

Apague os arquivos da tabela, a importação e a rota no `App.tsx` e a linha da
página no `scripts/rotas.js`.

## Três defeitos que já estavam no site

Vistos durante os testes. Não vêm deste pacote e não foram mexidos.

1. No celular, em página escura e rolada, o ícone do menu fica escuro sobre a
   barra escura e some.
2. No celular, com a página rolada, o menu abre preso na altura da barra, de
   70 px.
3. Em telas de até 360 px, uma linha do rodapé passa da largura, em todas as
   páginas.
