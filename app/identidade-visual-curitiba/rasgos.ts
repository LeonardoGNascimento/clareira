import { borda, fita, folha, tarja, type Rasgos } from "../rasgo.ts";

/* Recortes da página de identidade visual (seeds 1200–1399). */
export default {
  oqueFrase: tarja(1203),
  simbolo: folha(1211),
  logoH: folha(1213),
  logoV: folha(1215),
  cor: [folha(1221), folha(1223), folha(1225), folha(1227)],
  tipo: folha(1231),
  apoio: tarja(1233),
  app: [folha(1241), folha(1243), folha(1245)],
  manual: [folha(1301), folha(1303), folha(1305), folha(1307), folha(1309), folha(1311)],
  sinal: [
    tarja(1261),
    tarja(1263),
    tarja(1265),
    tarja(1267),
    tarja(1269),
    tarja(1271),
  ],
  depois: [folha(1281), folha(1283)],
  fitas: [fita(1291), fita(1293), fita(1295), fita(1297)],
  /* Bordas rasgadas do topo de cada campo. */
  bordaOque: borda(1201),
  bordaInclui: borda(1205),
  bordaPratica: borda(1209),
  bordaManual: borda(1213),
  bordaSinais: borda(1217),
  bordaDepois: borda(1221),
  bordaPerguntas: borda(1291),
  bordaArtigos: borda(1295),
  bordaChamada: borda(1299),
} satisfies Rasgos;
