import { NextResponse, type NextRequest } from "next/server";
import { artigos } from "./app/conteudo/artigos";
import { agencia } from "./app/agencia";

/*
 * 404 de verdade para slug que não existe em /conteudo/* e /projetos/*, e para /projetos sem cases.
 * Com cacheComponents, `dynamicParams = false` não existe e o notFound() da página chega depois que o shell
 * parcial já saiu com status 200 (soft 404). Aqui o slug desconhecido é reescrito para uma rota inexistente,
 * e o Next responde com o app/not-found.tsx e status 404.
 */
const VALIDOS: Record<string, Set<string>> = {
  conteudo: new Set(artigos.map((a) => a.slug)),
  projetos: new Set(agencia.cases.map((c) => c.slug)),
};

export function proxy(request: NextRequest) {
  const [, secao, slug] = request.nextUrl.pathname.split("/");
  // /projetos sem nenhum case também é 404 (o notFound() da página só manda o shell de erro).
  const listaVazia = !slug && secao === "projetos" && agencia.cases.length === 0;
  if (listaVazia || (slug && !VALIDOS[secao]?.has(decodeURIComponent(slug)))) {
    return NextResponse.rewrite(new URL("/_nao-encontrado", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/conteudo/:slug", "/projetos", "/projetos/:slug"],
};
