import { agencia, type Case } from "../agencia";
import { abs } from "../site";

/* Apoio das duas páginas de projetos: nomes de serviço para busca, links e textos montados a partir do `Case`. */

type Servico = Case["servicos"][number];

/** Cada serviço do case aponta para a página do serviço (a mesma de `_casca/rotas.ts`). */
export const SERVICO: Record<Servico, { href: string; /** como entra no h1 e no title */ h1: string; /** texto do link */ link: string }> = {
  "Marketing digital": {
    href: "/gestao-de-redes-sociais-curitiba",
    h1: "Marketing digital",
    link: "Gestão de redes sociais em Curitiba",
  },
  "Design gráfico": {
    href: "/identidade-visual-curitiba",
    h1: "Design gráfico",
    link: "Identidade visual em Curitiba",
  },
  "Design de landing pages": {
    href: "/criacao-de-landing-page",
    h1: "Landing page",
    link: "Criação de landing page",
  },
};

/** Slug de reserva: com a lista vazia o Next (cacheComponents) exige ao menos um param em generateStaticParams. A página responde 404 para ele. */
export const SLUG_RESERVA = "__sem-projetos__";

export const achar = (slug: string) => agencia.cases.find((c) => c.slug === slug);

/** "Dedetizadora em Curitiba" no meio da frase vira "dedetizadora em Curitiba" (só se a 2ª letra for minúscula, para não quebrar sigla). */
const minuscula = (t: string) => (/^\p{Lu}\p{Ll}/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

const lista = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });
export const servicosEmTexto = (c: Case) => lista.format(c.servicos.map((s) => s.toLowerCase()));

/** h1 do case: "{serviço principal} para {segmento}: {cliente}". */
export const h1Case = (c: Case) => `${SERVICO[c.servicos[0]].h1} para ${minuscula(c.segmento)}: ${c.cliente}`;

/** Title de 50–60 caracteres quando dá; encurta tirando partes sem perder a palavra-chave. */
export function tituloCase(c: Case) {
  const marca = " | Studio Clareira";
  const base = h1Case(c);
  if ((base + marca).length <= 62) return base + marca;
  const semCliente = `${SERVICO[c.servicos[0]].h1} para ${minuscula(c.segmento)}`;
  if ((semCliente + marca).length <= 62) return semCliente + marca;
  return `${c.cliente}: ${SERVICO[c.servicos[0]].h1}${marca}`;
}

/** Description de até ~160 caracteres, cortada em palavra inteira. */
export function descricaoCase(c: Case) {
  const t = `${SERVICO[c.servicos[0]].h1} para ${minuscula(c.segmento)}: veja o projeto ${c.cliente}. ${c.feito}`;
  if (t.length <= 160) return t;
  return t.slice(0, 157).replace(/\s+\S*$/, "") + "...";
}

export const mensagemCase = (c: Case) =>
  `Olá, vim pelo site do Studio Clareira, vi o projeto ${c.cliente} e quero algo parecido para a minha marca.`;

export const caminhoCase = (c: Case) => `/projetos/${c.slug}`;
export const urlCase = (c: Case) => abs(caminhoCase(c)) ?? caminhoCase(c);
