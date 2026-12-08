import { borda, fita, folha, tarja, type Rasgos } from "../rasgo.ts";

/* Recortes da página de gestão de redes sociais (seeds 1000–1199). */
export default {
  intro: folha(1001),
  introFita: fita(1003),
  quote: folha(1011),
  quoteFita: fita(1013),
  dor: [folha(1021), folha(1023), folha(1025), folha(1027)],
  dorFita: [fita(1031), fita(1033)],
  entregaFundo: tarja(1041),
  peca: [folha(1061), folha(1063), folha(1065)],
  pecaFita: [fita(1071), fita(1073), fita(1075)],
  nota: folha(1081),
  notaFita: fita(1083),
  caminho: [folha(1091), folha(1093)],
  /* Bordas rasgadas do topo de cada campo. */
  bordaOQueE: borda(1101),
  bordaTrava: borda(1103),
  bordaInclui: borda(1105),
  bordaMetodo: borda(1107),
  bordaFeed: borda(1109),
  bordaComecar: borda(1111),
  bordaPerguntas: borda(1113),
  bordaArtigos: borda(1117),
  bordaChamada: borda(1115),
} satisfies Rasgos;
