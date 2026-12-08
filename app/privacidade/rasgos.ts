import { borda, fita, folha, type Rasgos } from "../rasgo.ts";

/* Recortes da política de privacidade (seeds 2200–2299). */
export default {
  borda: borda(2211),
  folha: folha(2201),
  fitaA: fita(2203),
  fitaB: fita(2205),
} satisfies Rasgos;
