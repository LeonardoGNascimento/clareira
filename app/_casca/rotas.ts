/*
 * Mapa do site: uma fonte só para topo, rodapé, trilha (breadcrumb) e sitemap.xml.
 * Página nova = uma linha aqui. Os artigos (app/conteudo/artigos.ts) e os projetos (agencia.cases)
 * entram no sitemap por conta própria.
 */

export type Rota = {
  href: string;
  /** Nome curto (topo, rodapé, trilha). */
  rotulo: string;
  prioridade: number;
  frequencia: "weekly" | "monthly" | "yearly";
};

/** Páginas de serviço: cada uma mira uma busca diferente (a home fica com "agência de marketing digital em Curitiba"). */
export const SERVICOS = [
  { href: "/gestao-de-redes-sociais-curitiba", rotulo: "Redes sociais", prioridade: 0.9, frequencia: "monthly" },
  { href: "/identidade-visual-curitiba", rotulo: "Identidade visual", prioridade: 0.9, frequencia: "monthly" },
  { href: "/criacao-de-landing-page", rotulo: "Landing page", prioridade: 0.9, frequencia: "monthly" },
] as const satisfies readonly Rota[];

export const AGENCIA = [
  { href: "/sobre", rotulo: "Sobre", prioridade: 0.6, frequencia: "yearly" },
  { href: "/conteudo", rotulo: "Conteúdo", prioridade: 0.7, frequencia: "weekly" },
] as const satisfies readonly Rota[];

export const PRIVACIDADE = {
  href: "/privacidade",
  rotulo: "Privacidade",
  prioridade: 0.2,
  frequencia: "yearly",
} as const satisfies Rota;

export const PROJETOS = { href: "/projetos", rotulo: "Projetos", prioridade: 0.7, frequencia: "monthly" } as const satisfies Rota;

/** Topo (desktop): serviços + sobre. Conteúdo e privacidade ficam no rodapé. */
export const TOPO = [...SERVICOS, AGENCIA[0]];
