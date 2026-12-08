import { borda, fita, folha, tarja, type Rasgos } from "../rasgo.ts";

/* Recortes de /projetos (seeds 2000–2099) e /projetos/[slug] (seeds 2100–2199). */
export default {
  /* Lista: papel da foto e fita, um jogo por posição na lista. */
  bordaLista: borda(2001),
  bordaChamadaLista: borda(2002),
  papelLista: Array.from({ length: 6 }, (_, i) => folha(2010 + i)),
  fitaLista: Array.from({ length: 3 }, (_, i) => fita(2030 + i)),
  /* Projeto. */
  bordaCaso: borda(2100),
  bordaChamadaCaso: borda(2105),
  papelCaso: folha(2101),
  fitaCasoA: fita(2102),
  fitaCasoB: fita(2103),
  resultado: tarja(2104),
} satisfies Rasgos;
