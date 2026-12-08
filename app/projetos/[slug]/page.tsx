import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import s from "../projetos.module.css";
import { agencia } from "../../agencia";
import { Cabeca, Chamada, Pagina } from "../../_casca/Pagina";
import { Campo, Fita, fita, folha, tarja, v } from "../../_casca/ui";
import { ID_AGENCIA, metaPagina } from "../../_casca/seo";
import { abs } from "../../site";
import {
  SERVICO,
  SLUG_RESERVA,
  achar,
  caminhoCase,
  descricaoCase,
  h1Case,
  mensagemCase,
  servicosEmTexto,
  tituloCase,
  urlCase,
} from "../dados";

type Props = { params: Promise<{ slug: string }> };

/*
 * Com `cacheComponents` o Next exige que generateStaticParams devolva ao menos um param (lista vazia = erro de build,
 * ver node_modules/next/dist/docs/.../generate-static-params.md, "With Cache Components"). Sem generateStaticParams, `params`
 * vira dado de runtime e o notFound() ficaria atrás de um Suspense (status 200, soft 404). Então: um param por case e,
 * com a lista vazia, um slug de reserva que a página trata com notFound() (404 de verdade, já pré-renderizado).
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
  return agencia.cases.length ? agencia.cases.map((c) => ({ slug: c.slug })) : [{ slug: SLUG_RESERVA }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = achar(slug);
  if (!c) notFound();
  /* RASCUNHO: title e description montados a partir do case (serviço + segmento + cliente). */
  return metaPagina({ caminho: caminhoCase(c), titulo: tituloCase(c), descricao: descricaoCase(c) });
}

/* Rasgos (seeds 2100–2199). */
const PAPEL = folha(2101);
const FITA_A = fita(2102);
const FITA_B = fita(2103);
const RESULTADO = tarja(2104);

export default async function Case({ params }: Props) {
  const { slug } = await params;
  const c = achar(slug);
  if (!c) notFound();

  const caminho = caminhoCase(c);
  const migalhas = [
    { nome: "Início", href: "/" },
    { nome: "Projetos", href: "/projetos" },
    { nome: c.cliente, href: caminho },
  ];
  const mensagem = mensagemCase(c);
  const h1 = h1Case(c);

  const ld = [
    {
      "@type": "CreativeWork",
      "@id": urlCase(c) + "#projeto",
      name: h1,
      headline: h1,
      ...(abs(caminho) ? { url: abs(caminho) } : {}),
      description: c.feito,
      about: c.segmento,
      keywords: c.servicos.join(", "),
      inLanguage: "pt-BR",
      creator: { "@id": ID_AGENCIA },
      ...(abs(c.imagem) ? { image: abs(c.imagem) } : {}),
    },
  ];

  return (
    <Pagina caminho={caminho} migalhas={migalhas} ld={ld} mensagem={mensagem}>
      <Cabeca
        migalhas={migalhas}
        gigante="Projeto"
        h1={h1}
        lide={`Projeto de ${servicosEmTexto(c)} do Studio Clareira para ${c.cliente}.`}
        botao={{ texto: "Quero algo parecido", mensagem }}
      />

      <Campo cor="linho" seed={2100} titulo="t-feito" className={s.caso}>
        <figure className={s.casoFoto}>
          <div className={s.papel} style={v("--rasgo", PAPEL)}>
            <div className={s.casoImg}>
              <Image src={c.imagem} alt={c.alt} fill sizes="(min-width: 900px) 84vw, 92vw" />
            </div>
          </div>
          <Fita rasgoCss={FITA_A} className={s.casoFitaA} />
          <Fita rasgoCss={FITA_B} className={s.casoFitaB} />
        </figure>

        <div className={s.casoCorpo}>
          <div className={s.casoTexto}>
            <h2 id="t-feito" className={s.h2}>
              O que foi feito
            </h2>
            <p className={s.casoFeito}>{c.feito}</p>
            {c.resultado && (
              <p className={s.resultado} style={v("--rasgo", RESULTADO)}>
                <strong>Resultado:</strong> {c.resultado}
              </p>
            )}
            <p className={s.casoMeta}>
              {c.cliente} · {c.segmento}
            </p>
          </div>

          <nav className={s.casoServicos} aria-labelledby="t-servicos">
            <h2 id="t-servicos" className={s.h2}>
              Serviços neste projeto
            </h2>
            <ul>
              {c.servicos.map((sv) => (
                <li key={sv}>
                  <Link href={SERVICO[sv].href} className={s.servico}>
                    <span className={s.servicoNome}>{sv}</span>
                    <span className={s.servicoLink}>
                      {SERVICO[sv].link}
                      <span aria-hidden className={s.seta}>
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/projetos" className={s.todos}>
              Ver todos os projetos
            </Link>
          </nav>
        </div>
      </Campo>

      <Chamada
        titulo="Quer algo parecido para a sua marca?"
        texto={`Conte o momento do seu negócio pelo WhatsApp e a conversa começa a partir do projeto ${c.cliente}.`}
        mensagem={mensagem}
        seed={2105}
      />
    </Pagina>
  );
}
