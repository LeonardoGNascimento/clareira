import { agencia } from "./agencia";

/**
 * Endereço público do site, usado em canonical, Open Graph, robots.txt, sitemap.xml e JSON-LD.
 * Vem de SITE_URL no BUILD (no Docker: --build-arg SITE_URL=https://...; no Dokploy: Build-time Arguments).
 * Sem ela, cai no `agencia.dominio`. Sem nenhum dos dois, as URLs absolutas não são geradas.
 */
const bruto = process.env.SITE_URL?.trim() || (agencia.dominio ? `https://${agencia.dominio}` : "");

export const siteUrl: URL | null = bruto ? new URL(bruto) : null;

if (!siteUrl && process.env.NODE_ENV === "production") {
  console.warn(
    "[clareira] SITE_URL não definida: sem canonical, og:url, sitemap e com og:image relativa. Passe --build-arg SITE_URL=https://seu-dominio.",
  );
}

/** URL absoluta de um caminho do site, ou null sem domínio. */
export function abs(caminho = "/"): string | null {
  return siteUrl ? new URL(caminho, siteUrl).toString() : null;
}
