import { borda, folha, r, tarja, type Rasgos } from "./rasgo.ts";

/*
 * Recortes da home (app/page.tsx). Só a home importa este arquivo: a 404 (app/not-found.tsx) usa os da casca,
 * porque ela fica no layout raiz e o CSS que ela importa carrega em todas as páginas.
 * As fitas, as faixas das perguntas e as bordas das perguntas e da chamada final são as da casca
 * (app/_casca/rasgos.ts), que já carregam na home por causa do topo e do rodapé.
 */
export default {
  /* Primeira dobra. */
  folha: r(3, { t: 1.8, b: 1.6, l: 0.5, r: 0.5, sx: 1.4, sy: 9 }),
  marca: r(7, { t: 7, b: 7, l: 2.4, r: 2.4, sx: 3, sy: 25 }),
  papelPrint: r(11, { t: 1.2, b: 1.2, l: 1.6, r: 1.6, sx: 2, sy: 6 }),
  foto: r(19, { t: 1.4, b: 1.4, l: 2.2, r: 2.2, sx: 2.5, sy: 6 }),
  /* Quiz "o que trava o seu perfil". */
  card: r(37, { t: 1.2, b: 1.2, l: 1.2, r: 1.2, sx: 2, sy: 6 }),
  opcoes: r(41, { t: 1.8, b: 2.4, l: 0.8, r: 0.8, sx: 1.6, sy: 8 }),
  resposta: r(43, { t: 2, b: 2, l: 0.8, r: 0.8, sx: 1.6, sy: 8 }),
  opcao: [51, 53, 59, 61, 67].map(tarja),
  /* Serviços. */
  sv: [folha(107), folha(109), folha(113)],
  svFoto: [127, 131, 137].map((s) => r(s, { t: 1.4, b: 1.4, l: 1.8, r: 1.8, sx: 2.5, sy: 6 })),
  legenda: r(193, { t: 12, b: 12, l: 2, r: 2, sx: 4, sy: 25 }),
  /* Método. */
  passo: [folha(139), folha(149), folha(151), folha(157)],
  /* Diagnóstico. */
  diagFolha: folha(353),
  /* Na prática (mural). */
  peca: [163, 167, 173, 179, 181, 191].map((s) => r(s, { t: 1.2, b: 1.2, l: 1.5, r: 1.5, sx: 2.2, sy: 6 })),
  nota: folha(197),
  /* Projetos. */
  casePapel: [307, 311, 313, 317].map((s) => r(s, { t: 1.2, b: 1.2, l: 1.6, r: 1.6, sx: 2, sy: 6 })),
  /* Sobre. */
  sobreTexto: folha(199),
  sobreQuadro: r(211, { t: 1.4, b: 1.4, l: 1.8, r: 1.8, sx: 2.5, sy: 6 }),
  sobrePessoa: folha(223),
  pilar: [229, 233, 239].map(tarja),
  /* Chamada final: a ponte. */
  fimMarca: r(257, { t: 7, b: 7, l: 2.4, r: 2.4, sx: 3, sy: 25 }),
  penhascoE: r(263, { t: 22, b: 0, l: 0, r: 9, sx: 5, sy: 8 }),
  penhascoD: r(269, { t: 22, b: 0, l: 9, r: 0, sx: 5, sy: 8 }),
  /* Bordas rasgadas do topo de cada campo. */
  bordaServicos: borda(71),
  bordaPratica: borda(73),
  bordaSobre: borda(79),
  bordaProjetos: borda(89),
  bordaDiagnostico: borda(93),
} satisfies Rasgos;
