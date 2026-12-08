/*
 * Artigos da seção Conteúdo (/conteudo/{slug}). A lista alimenta a página /conteudo, as rotas dos artigos
 * e o sitemap.xml. O texto de cada artigo mora aqui também, em blocos simples.
 */

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "lista"; itens: string[] };

export type Artigo = {
  slug: string;
  /** h1 e base do title. */
  titulo: string;
  /** Title completo (50–60 caracteres). */
  tituloSeo: string;
  /** Meta description (140–160 caracteres). */
  descricao: string;
  /** Resumo curto que aparece na lista de /conteudo. */
  resumo: string;
  /** ISO 8601, ex.: "2026-12-08". */
  publicado: string;
  atualizado?: string;
  /** Página de serviço que resolve o problema do artigo (link no fim do texto). */
  servico: "/gestao-de-redes-sociais-curitiba" | "/identidade-visual-curitiba" | "/criacao-de-landing-page";
  /** Mensagem pronta do WhatsApp deste artigo. */
  mensagem: string;
  corpo: Bloco[];
};

export const artigos: Artigo[] = [];
