import { borda, r, type Rasgos } from "../rasgo.ts";

/* Recortes da seção Conteúdo: a lista (/conteudo) e o artigo (/conteudo/[slug]). */
export default {
  bordaLista: borda(1801),
  bordaMuro: borda(1810),
  bordaChamada: borda(1820),
  /** Folha longa do artigo: o rasgo é % da altura, então o recorte do topo e da base é bem fino. */
  folhaArtigo: r(1811, { t: 0.3, b: 0.3, l: 0.7, r: 0.7, sx: 2, sy: 2.5 }),
} satisfies Rasgos;
