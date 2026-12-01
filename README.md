# Studio Clareira: landing page

O Studio Clareira é uma **agência de marketing** com três serviços: **marketing digital, design gráfico e design de landing
pages**. A página foi construída a partir do manual de marca: Chunk + Poppins, paleta oficial, lobo e elementos de apoio.
O visual é o **Cartaz**: papel rasgado, fita, o lobo em meio-tom com a lua laranja e "LEMBRADO" gigante, a mesma língua
dos posts da agência. Ela fica na raiz `/`. As URLs antigas `/m/*` redirecionam para lá (308).

| Desktop | Celular |
|---|---|
| ![](prints/lp-cartaz-desktop.jpg) | ![](prints/lp-cartaz-celular.jpg) |

## Seções
- topo com âncoras
- hero
- "o que trava o seu perfil?": cinco alternativas, e cada uma abre o WhatsApp com o problema escolhido já escrito
- serviços, com o que cada um entrega (o de landing page mostra a própria página numa moldura de navegador)
- método: conversa, compreender, planejar e construir
- a marca e o feed do estúdio na prática
- sobre: o conceito clareira/lobo e o Alisson
- perguntas frequentes
- chamada final da "ponte"
- rodapé
- WhatsApp flutuante no celular

A página foi conferida em 1440, 2560 e em 8 tamanhos de celular e tablet. Não tem rolagem lateral e fica legível sem JavaScript.
O texto de todas as seções está em [`CONTEUDO.md`](CONTEUDO.md).

## Dados do Alisson
Tudo que depende dele mora em [`app/agencia.ts`](app/agencia.ts). Enquanto um campo está vazio, a página não mostra nada
no lugar dele, nem placeholder nem "[a confirmar]".

| Campo | O que liga |
|---|---|
| `cases` | Seção **Projetos** (imagem, cliente, segmento, serviços, o que foi feito, resultado) |
| `fotoAlisson`, `historiaAlisson` | Foto e história no **Sobre** |
| `instagram`, `email` | Links no rodapé e "Ver o feed completo no Instagram" |
| `publico` | "Agência de marketing digital em Curitiba **para {público}**" no hero |
| `precoReferencia` | Frase de preço na pergunta "Quanto custa?" |
| `diagnosticoGratuito: true` | Bloco "Mande o seu @ e receba 3 pontos de melhoria do seu perfil" |
| `dominio` | Endereço na moldura de navegador do serviço de landing page |

| Diagnóstico | Projetos | Sobre com foto |
|---|---|---|
| ![](prints/com-dados/cartaz-1440-diag.jpg) | ![](prints/com-dados/cartaz-1440-proj.jpg) | ![](prints/com-dados/cartaz-1440-sobre.jpg) |

Também estão marcados `RASCUNHO` no código, e o Alisson precisa aprovar antes de publicar, porque são promessas que só ele
pode garantir:
- "A primeira conversa é pelo WhatsApp e não tem custo."
- O "Você recebe:" de cada etapa do método.
- As entregas de cada serviço.
- As respostas das perguntas.

## Rodar localmente
```bash
npm install
npm run dev     # http://localhost:3000
```

## Docker / Dokploy
A imagem usa o `output: "standalone"` do Next (só `server.js` e os `node_modules` usados) em `node:22-alpine`, roda como
usuário sem root e escuta na porta **3000**.

```bash
docker build -t clareira .
docker run -p 3000:3000 clareira
```

No Dokploy: aplicação com **Build Type = Dockerfile**, Dockerfile Path `Dockerfile`, contexto `.`, domínio apontando para a
porta **3000**. Não precisa de variável de ambiente. O build baixa a Poppins do Google Fonts, então o servidor precisa de
internet na hora do build. O container tem `HEALTHCHECK` em `/`.

Feito em Next 16 (App Router) com CSS Modules, sem biblioteca de UI.
