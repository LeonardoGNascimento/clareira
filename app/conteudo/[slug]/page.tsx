import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabeca, Chamada, Pagina } from "../../_casca/Pagina";
import { ID_AGENCIA, metaPagina, type Migalha } from "../../_casca/seo";
import { ADESIVO, Campo, Fita, FITAS, Recorte, casca, v } from "../../_casca/ui";
import { rasgo } from "../../rasgo";
import { abs } from "../../site";
import { agencia } from "../../agencia";
import { artigos, type Artigo } from "../artigos";
import { Corpo, dataExtenso } from "../comum";
import s from "../conteudo.module.css";

/*
 * Rota dinâmica com cacheComponents: generateStaticParams devolve todos os slugs (a lista é um arquivo local,
 * sem dado de runtime), então cada artigo é pré-renderizado no build. Slug fora da lista cai em notFound() (404).
 */
/*
 * Aviso de dev "params accessed outside of <Suspense> may prevent the navigation from being instant": a validação de
 * navegação instantânea trata `params` como dado de URL fora do shell. Aqui todo slug é pré-renderizado no build
 * (generateStaticParams) e o HTML sai completo, então não há o que streamar; um <Suspense> só trocaria o texto do
 * artigo por fallback no HTML inicial (ruim para SEO). `instant = false` é o opt-out documentado da validação
 * (docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/instant.md); não muda o que é renderizado.
 */
export const instant = false;

export function generateStaticParams() {
  return artigos.map((a) => ({ slug: a.slug }));
}

/* Folha longa: o rasgo é % da altura, então o recorte do topo e da base é bem fino. */
const FOLHA = rasgo(1811, { t: 0.3, b: 0.3, l: 0.7, r: 0.7, sx: 2, sy: 2.5 });

type Props = { params: Promise<{ slug: string }> };

const achar = (slug: string) => artigos.find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = achar(slug);
  if (!a) notFound();
  return metaPagina({
    caminho: `/conteudo/${a.slug}`,
    titulo: a.tituloSeo,
    descricao: a.descricao,
    tipo: "article",
    publicado: a.publicado,
    atualizado: a.atualizado,
  });
}

/* O que cada página de serviço entrega, em texto descritivo para o link de saída e a chamada final. */
const SAIDA = {
  "/gestao-de-redes-sociais-curitiba": {
    titulo: "Como a agência resolve isso",
    texto:
      "O Studio Clareira planeja o conteúdo e cuida das redes sociais do seu negócio, para o perfil ter direção e não parar quando falta tempo.",
    link: "Conheça a gestão de redes sociais em Curitiba",
    gigante: "Feed",
    chamada: "Vamos olhar o seu perfil juntos.",
  },
  "/identidade-visual-curitiba": {
    titulo: "Como a agência resolve isso",
    texto:
      "O Studio Clareira cria identidades visuais completas, do símbolo ao manual de marca, a partir de quem a sua marca é e de quem precisa encontrá-la.",
    link: "Conheça a criação de identidade visual em Curitiba",
    gigante: "Marca",
    chamada: "Vamos dar clareza à sua marca.",
  },
  "/criacao-de-landing-page": {
    titulo: "Como a agência resolve isso",
    texto:
      "O Studio Clareira cria landing pages com estrutura, texto e design próprios, para explicar a sua oferta e levar quem visita a chamar.",
    link: "Conheça a criação de landing page",
    gigante: "Página",
    chamada: "Vamos construir a sua ponte.",
  },
} as const satisfies Record<Artigo["servico"], object>;

/** Dois outros artigos: os seguintes na lista, voltando ao começo no fim. */
function leiaTambem(slug: string) {
  const i = artigos.findIndex((a) => a.slug === slug);
  return [1, 2].map((n) => artigos[(i + n) % artigos.length]).filter((a) => a.slug !== slug);
}

export default async function ArtigoPagina({ params }: Props) {
  const { slug } = await params;
  const a = achar(slug);
  if (!a) notFound();

  const caminho = `/conteudo/${a.slug}`;
  const url = abs(caminho);
  const imagem = abs("/opengraph-image.jpg");
  const saida = SAIDA[a.servico];
  const migalhas: Migalha[] = [
    { nome: "Início", href: "/" },
    { nome: "Conteúdo", href: "/conteudo" },
    { nome: a.titulo, href: caminho },
  ];

  const artigoLd = {
    "@type": "BlogPosting",
    ...(url ? { "@id": url + "#artigo" } : {}),
    headline: a.titulo,
    description: a.descricao,
    datePublished: a.publicado,
    dateModified: a.atualizado ?? a.publicado,
    inLanguage: "pt-BR",
    ...(url ? { mainEntityOfPage: { "@type": "WebPage", "@id": url }, url } : {}),
    author: agencia.alissonAssinaArtigos
      ? { "@type": "Person", "@id": (abs("/sobre") ?? "/sobre") + "#alisson", name: "Alisson Barros Narloch", url: abs("/sobre") ?? undefined }
      : { "@id": ID_AGENCIA },
    publisher: { "@id": ID_AGENCIA },
    ...(imagem ? { image: imagem } : {}),
  };

  return (
    <Pagina caminho={caminho} migalhas={migalhas} ld={[artigoLd]} mensagem={a.mensagem}>
      <Cabeca
        migalhas={migalhas}
        h1={a.titulo}
        lide={a.resumo}
        gigante={saida.gigante}
        micro={
          <>
            <time dateTime={a.publicado}>{dataExtenso(a.publicado)}</time> · por{" "}
            {agencia.alissonAssinaArtigos ? (
              <Link href="/sobre" rel="author">
                Alisson Barros Narloch
              </Link>
            ) : (
              "Studio Clareira"
            )}
          </>
        }
      />
      <Campo cor="noite" seed={1810} className={s.muro}>
        <div className={s.folhaWrap}>
          <article className={`${casca.papel} ${s.folha}`} style={v("--rasgo", FOLHA)}>
            <div className={s.texto}>
              <Corpo blocos={a.corpo} />
            </div>
            <aside className={s.saida} aria-labelledby="t-saida">
              <h2 id="t-saida" className={s.saidaTitulo}>
                {saida.titulo}
              </h2>
              <p className={s.saidaTexto}>{saida.texto}</p>
              <Link className={s.saidaLink} href={a.servico}>
                {saida.link}
              </Link>
            </aside>
          </article>
          <Fita rasgoCss={FITAS[0]} className={s.fitaA} />
          <Fita rasgoCss={FITAS[2]} className={s.fitaB} />
          <Recorte src={ADESIVO.balao.src} caixa={ADESIVO.balao.caixa} className={s.adesivo} />
        </div>

        <nav className={s.mais} aria-labelledby="t-mais">
          <h2 id="t-mais" className={s.maisTitulo}>
            Leia também
          </h2>
          <ul className={s.maisLista}>
            {leiaTambem(a.slug).map((o) => (
              <li key={o.slug} className={s.maisItem}>
                <Link href={`/conteudo/${o.slug}`}>
                  <span className={s.maisNome}>{o.titulo}</span>
                  <span className={s.maisResumo}>{o.resumo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Campo>
      <Chamada
        titulo={saida.chamada}
        texto="Conte pelo WhatsApp o que está travando o seu negócio e a gente responde com o próximo passo."
        mensagem={a.mensagem}
        seed={1820}
      />
    </Pagina>
  );
}
