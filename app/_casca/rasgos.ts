import { borda, fita, folha, r, type Rasgos } from "../rasgo.ts";

/* Recortes da casca (topo, rodapé, cabeçalho, perguntas, chamada e 404), presentes em toda página. */
export default {
  /** As três fitas adesivas da casca (FITAS em ui.tsx). */
  fita: [fita(23), fita(29), fita(31)],
  tag: r(47, { t: 3, b: 3, l: 1.5, r: 1.5, sx: 3, sy: 12 }),
  navLinks: r(83, { t: 5, b: 5, l: 1.2, r: 1.2, sx: 3, sy: 25 }),
  menuBotao: r(61, { t: 6, b: 6, l: 2, r: 2, sx: 8, sy: 25 }),
  menuPainel: folha(521),
  rodape: r(103, { t: 75, sx: 1.6, sy: 100 }),
  cabeca: folha(401),
  figura: r(409, { t: 1.4, b: 1.4, l: 1.8, r: 1.8, sx: 2.5, sy: 6 }),
  /** Faixa de fundo de cada pergunta aberta (8: o máximo de perguntas numa página; depois volta ao começo). */
  pergunta: Array.from({ length: 8 }, (_, i) => r(241 + i * 2, { t: 14, b: 14, l: 0.6, r: 0.6, sx: 3, sy: 25 })),
  /** Bordas padrão de <Perguntas> e <Chamada>. */
  bordaPerguntas: borda(97),
  bordaChamada: borda(101),
  /* Página 404 (app/not-found.tsx, seeds 2300–2399): fica aqui porque a 404 está no layout raiz e o CSS que ela
     importa carrega em todas as páginas; os recortes da casca já carregam em todas. */
  naoAchadaFolha: folha(2301),
  naoAchadaFitaA: fita(2303),
  naoAchadaFitaB: fita(2305),
} satisfies Rasgos;
