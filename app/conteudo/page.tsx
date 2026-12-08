import Link from "next/link";
import { Cabeca, Pagina } from "../_casca/Pagina";
import { metaPagina, type Migalha } from "../_casca/seo";
import { Campo } from "../_casca/ui";
import { abs } from "../site";
import { artigos } from "./artigos";
import { dataExtenso } from "./comum";
import s from "./conteudo.module.css";

const CAMINHO = "/conteudo";
const TITULO = "Conteúdo sobre marketing digital, marca e landing page";
const LIDE =
  "Respostas diretas para as dúvidas de quem toca um negócio e quer ser encontrado e lembrado: o que postar, como manter o ritmo, o que faz alguém chamar e como a marca aparece.";

export const metadata = metaPagina({
  caminho: CAMINHO,
  titulo: "Conteúdo sobre marketing digital e marca | Studio Clareira",
  descricao:
    "Artigos da agência Studio Clareira, de Curitiba, sobre Instagram da empresa, identidade visual e landing page, para quem quer ser encontrado e lembrado.",
});

const MIGALHAS: Migalha[] = [
  { nome: "Início", href: "/" },
  { nome: "Conteúdo", href: CAMINHO },
];

/* Rasgo da borda do campo da lista. Seeds 1800 a 1999 são desta seção. */
const FUNDO = 1801;

export default function Conteudo() {
  const colecao = {
    "@type": "CollectionPage",
    "@id": (abs(CAMINHO) ?? CAMINHO) + "#colecao",
    name: TITULO,
    description: LIDE,
    inLanguage: "pt-BR",
    ...(abs(CAMINHO) ? { url: abs(CAMINHO) } : {}),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: artigos.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.titulo,
        ...(abs(`${CAMINHO}/${a.slug}`) ? { url: abs(`${CAMINHO}/${a.slug}`) } : {}),
      })),
    },
  };

  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} ld={[colecao]}>
      <Cabeca migalhas={MIGALHAS} h1={TITULO} lide={LIDE} gigante="Ideias" />
      <Campo cor="linho" seed={FUNDO} titulo="t-artigos">
        <h2 id="t-artigos" style={SR}>
          Todos os artigos
        </h2>
        <ol className={s.lista}>
          {artigos.map((a, i) => (
            <li key={a.slug} className={s.item}>
              <span className={s.num} aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={s.itemTitulo}>
                  <Link href={`${CAMINHO}/${a.slug}`}>{a.titulo}</Link>
                </h3>
                <p className={s.itemResumo}>{a.resumo}</p>
                <p className={s.itemMeta}>
                  <time dateTime={a.publicado}>{dataExtenso(a.publicado)}</time>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Campo>
    </Pagina>
  );
}

/* Título só para leitor de tela (a lista tem h3 por artigo e precisa de um h2 acima). */
const SR = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;
