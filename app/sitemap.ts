import type { MetadataRoute } from "next";
import { abs } from "./site";
import { agencia } from "./agencia";
import { AGENCIA, PRIVACIDADE, PROJETOS, SERVICOS, type Rota } from "./_casca/rotas";
import { artigos } from "./conteudo/artigos";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = abs("/");
  if (!home) return [];
  const rota = (r: Rota) => ({ url: abs(r.href)!, changeFrequency: r.frequencia, priority: r.prioridade });
  return [
    { url: home, changeFrequency: "monthly", priority: 1 },
    ...SERVICOS.map(rota),
    ...AGENCIA.map(rota),
    ...(agencia.cases.length
      ? [
          rota(PROJETOS),
          ...agencia.cases.map((c) => ({ url: abs(`/projetos/${c.slug}`)!, changeFrequency: "yearly" as const, priority: 0.6 })),
        ]
      : []),
    ...artigos.map((a) => ({
      url: abs(`/conteudo/${a.slug}`)!,
      lastModified: a.atualizado ?? a.publicado,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    rota(PRIVACIDADE),
  ];
}
