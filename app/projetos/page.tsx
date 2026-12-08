import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import s from "./projetos.module.css";
import { agencia } from "../agencia";
import { Cabeca, Chamada, Pagina } from "../_casca/Pagina";
import { Campo, Fita, fita, folha, v } from "../_casca/ui";
import { ID_AGENCIA, metaPagina } from "../_casca/seo";
import { abs } from "../site";
import { caminhoCase, urlCase } from "./dados";

const CAMINHO = "/projetos";
const TITULO = "Projetos de marketing digital, design e landing page";
const MENSAGEM = "Olá, vim pelo site do Studio Clareira, vi os projetos e quero algo parecido para a minha marca.";

/* RASCUNHO: title e description para o dono aprovar. */
export const metadata = metaPagina({
  caminho: CAMINHO,
  titulo: "Projetos de marketing e design em Curitiba | Studio Clareira",
  descricao:
    "Projetos do Studio Clareira: marketing digital, design gráfico e landing pages feitos para marcas de Curitiba. Veja o que foi feito e fale no WhatsApp.",
});

const MIGALHAS = [
  { nome: "Início", href: "/" },
  { nome: "Projetos", href: CAMINHO },
];

/* Rasgos (seeds 2000–2199): papel da foto e fitas, um jogo por posição na lista. */
const PAPEIS = Array.from({ length: 6 }, (_, i) => folha(2010 + i));
const FITAS = Array.from({ length: 3 }, (_, i) => fita(2030 + i));

export default function Projetos() {
  const cases = agencia.cases;
  // Sem case autorizado a página não existe (e o rodapé e o sitemap já escondem o link).
  if (cases.length === 0) notFound();

  const ld = [
    {
      "@type": "CollectionPage",
      "@id": (abs(CAMINHO) ?? CAMINHO) + "#pagina",
      name: TITULO,
      ...(abs(CAMINHO) ? { url: abs(CAMINHO) } : {}),
      inLanguage: "pt-BR",
      isPartOf: { "@id": ID_AGENCIA },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: cases.length,
        itemListElement: cases.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.cliente,
          url: urlCase(c),
        })),
      },
    },
  ];

  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} ld={ld} mensagem={MENSAGEM}>
      <Cabeca
        migalhas={MIGALHAS}
        gigante="Projetos"
        h1={
          <>
            Projetos
            <span className={s.h1Sub}>de marketing digital, design gráfico e landing page</span>
          </>
        }
        lide="O que o Studio Clareira fez para cada marca, com a autorização de cada cliente."
        botao={{ texto: "Quero algo parecido", mensagem: MENSAGEM }}
      />

      <Campo cor="linho" seed={2001} titulo="t-lista" className={s.lista}>
        <h2 id="t-lista" className={s.soLeitor}>
          Todos os projetos
        </h2>
        <ul className={s.itens}>
          {cases.map((c, i) => (
            <li key={c.slug} className={`${s.item} ${i % 2 ? s.par : ""}`}>
              <figure className={s.foto}>
                <div className={s.papel} style={v("--rasgo", PAPEIS[i % PAPEIS.length])}>
                  <div className={s.img}>
                    <Image src={c.imagem} alt={c.alt} fill sizes="(min-width: 900px) 56vw, 92vw" />
                  </div>
                </div>
                <Fita rasgoCss={FITAS[i % FITAS.length]} className={s.fita} />
              </figure>
              <div className={s.folha}>
                <h2 className={s.cliente}>{c.cliente}</h2>
                <p className={s.segmento}>{c.segmento}</p>
                <ul className={s.chips} aria-label="Serviços feitos">
                  {c.servicos.map((sv) => (
                    <li key={sv}>{sv}</li>
                  ))}
                </ul>
                <p className={s.feito}>{c.feito}</p>
                <Link href={caminhoCase(c)} className={s.ver}>
                  Ver o projeto <span className={s.soLeitor}>{c.cliente}</span>
                  <span aria-hidden className={s.seta}>
                    →
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Campo>

      <Chamada
        titulo="Quer um projeto assim para a sua marca?"
        texto="Conte o momento do seu negócio pelo WhatsApp. A conversa é o primeiro passo."
        mensagem={MENSAGEM}
        seed={2002}
      />
    </Pagina>
  );
}
