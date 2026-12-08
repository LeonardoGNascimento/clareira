import type { Metadata } from "next";
import { agencia } from "../agencia";
import { abs, siteUrl } from "../site";

/*
 * SEO das páginas internas. A home (app/page.tsx) monta o próprio JSON-LD com o nó da agência (@id "/#agencia");
 * as outras páginas só apontam para esse @id em `provider`/`publisher`/`author`.
 */

export const ID_AGENCIA = (abs("/") ?? "/") + "#agencia";

type MetaPagina = {
  /** Caminho com barra inicial, ex.: "/sobre". */
  caminho: string;
  /** Title completo, 50–60 caracteres, palavra-chave no começo e a marca no fim. */
  titulo: string;
  /** 140–160 caracteres, com a palavra-chave e um motivo para clicar. */
  descricao: string;
  tipo?: "website" | "article";
  /** Só para artigos (ISO 8601). */
  publicado?: string;
  atualizado?: string;
};

/* Imagem de compartilhamento (WhatsApp, Instagram, LinkedIn, X). O app/opengraph-image.jpg da raiz só vale para a home:
   quando a página define o próprio openGraph, a imagem herdada some, então ela é repetida aqui. */
const ALT_IMAGEM =
  "Studio Clareira, agência de marketing digital em Curitiba: “Presença não é só postar, é ser lembrado”, com o lobo diante da lua laranja";
const IMAGEM_OG = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: ALT_IMAGEM, type: "image/jpeg" };
const IMAGEM_X = { url: "/twitter-image.jpg", width: 1200, height: 630, alt: ALT_IMAGEM };

/**
 * Metadata completa de uma página interna. O openGraph é refeito inteiro porque o Next faz merge raso
 * (o openGraph da página substitui o do layout). A imagem de compartilhamento vem do app/opengraph-image.jpg.
 */
export function metaPagina({ caminho, titulo, descricao, tipo = "website", publicado, atualizado }: MetaPagina): Metadata {
  return {
    title: { absolute: titulo },
    description: descricao,
    ...(siteUrl ? { alternates: { canonical: caminho } } : {}),
    openGraph: {
      type: tipo,
      locale: "pt_BR",
      siteName: agencia.nome,
      title: titulo,
      description: descricao,
      ...(siteUrl ? { url: caminho } : {}),
      ...(tipo === "article" && publicado ? { publishedTime: publicado, modifiedTime: atualizado ?? publicado } : {}),
      // Sem domínio a URL ficaria relativa (inválida para og:image): só entra com SITE_URL.
      ...(siteUrl ? { images: [IMAGEM_OG] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descricao,
      ...(siteUrl ? { images: [IMAGEM_X] } : {}),
    },
  };
}

export type Migalha = { nome: string; href: string };

/** BreadcrumbList (schema.org). A primeira migalha é sempre a home. */
export function breadcrumbLd(migalhas: Migalha[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: migalhas.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.nome,
      ...(abs(m.href) ? { item: abs(m.href) } : {}),
    })),
  };
}

/** FAQPage (schema.org) a partir das mesmas perguntas que aparecem na página. */
export function faqLd(perguntas: { q: string; a: string }[], caminho: string) {
  return {
    "@type": "FAQPage",
    "@id": (abs(caminho) ?? caminho) + "#perguntas",
    mainEntity: perguntas.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };
}

/** Service (schema.org) de uma página de serviço. */
export function servicoLd({ nome, descricao, caminho, tipo }: { nome: string; descricao: string; caminho: string; tipo: string }) {
  return {
    "@type": "Service",
    "@id": (abs(caminho) ?? caminho) + "#servico",
    name: nome,
    serviceType: tipo,
    description: descricao,
    ...(abs(caminho) ? { url: abs(caminho) } : {}),
    provider: { "@id": ID_AGENCIA },
    areaServed: [
      { "@type": "City", name: "Curitiba" },
      { "@type": "Country", name: "Brasil" },
    ],
  };
}

/** Serializa um @graph para <script type="application/ld+json">, com `<` escapado. */
export function grafoLd(nos: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nos }).replace(/</g, "\\u003c");
}
