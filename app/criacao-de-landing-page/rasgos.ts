import { borda, fita, folha, tarja, type Rasgos } from "../rasgo.ts";

/* Recortes da página de criação de landing page (seeds 1400–1599). */
export default {
  oQue: folha(1401),
  insta: folha(1402),
  basta: folha(1403),
  falta: folha(1404),
  anat: folha(1405),
  antes: folha(1406),
  depois: folha(1407),
  legenda: tarja(1408),
  fitaA: fita(1410),
  fitaB: fita(1411),
  fitaC: fita(1412),
  fitaD: fita(1413),
  fitaE: fita(1414),
  /* Bordas rasgadas do topo de cada campo. */
  bordaOque: borda(1450),
  bordaOusite: borda(1460),
  bordaIncluido: borda(1470),
  bordaAnatomia: borda(1480),
  bordaMetodo: borda(1490),
  bordaAntesdepois: borda(1500),
  bordaPerguntas: borda(1510),
  bordaArtigos: borda(1515),
  bordaChamada: borda(1520),
} satisfies Rasgos;
