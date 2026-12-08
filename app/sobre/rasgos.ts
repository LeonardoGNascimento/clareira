import { borda, fita, folha, r, tarja, type Rasgos } from "../rasgo.ts";

/* Recortes da página Sobre (seeds 1600–1799). */
export default {
  citacao: folha(1601),
  missao: tarja(1603),
  fitaCit: fita(1605),
  lobo: folha(1607),
  verbo: [1609, 1613, 1619].map((n) => tarja(n)),
  post: r(1621, { t: 1.4, b: 1.4, l: 1.8, r: 1.8, sx: 2.5, sy: 6 }),
  legenda: r(1623, { t: 12, b: 12, l: 2, r: 2, sx: 4, sy: 25 }),
  fitaPost: fita(1625),
  pessoa: folha(1627),
  foto: r(1629, { t: 1.4, b: 1.4, l: 1.8, r: 1.8, sx: 2.5, sy: 6 }),
  fitaFoto: fita(1631),
  pilar: [1633, 1637, 1639].map((n) => r(n, { t: 6, b: 6, l: 2, r: 2, sx: 4, sy: 20 })),
  passo: [1641, 1643, 1649].map((n) => folha(n)),
  servico: [1651, 1657, 1663].map((n) => folha(n)),
  fitaServ: [1667, 1669, 1671].map((n) => fita(n)),
  onde: folha(1673),
  fitaOnde: fita(1677),
  /* Bordas rasgadas do topo de cada campo. */
  bordaClareira: borda(1602),
  bordaLobo: borda(1604),
  bordaAlisson: borda(1606),
  bordaMetodo: borda(1608),
  bordaServicos: borda(1610),
  bordaContato: borda(1612),
  bordaChamada: borda(1680),
} satisfies Rasgos;
