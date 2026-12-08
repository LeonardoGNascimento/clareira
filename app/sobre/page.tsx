import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./pagina.module.css";
import rg from "./rasgos.module.css";
import { agencia, waLink } from "../agencia";
import { abs } from "../site";
import { Cabeca, Chamada, Pagina } from "../_casca/Pagina";
import { ID_AGENCIA, metaPagina } from "../_casca/seo";
import { SERVICOS } from "../_casca/rotas";
import { ADESIVO, Campo, Fita, Recorte, casca, serie } from "../_casca/ui";

/* RASCUNHO: title e description (o dono aprova depois). */
export const metadata: Metadata = metaPagina({
  caminho: "/sobre",
  titulo: "Studio Clareira Curitiba: quem somos e como trabalhamos",
  descricao:
    "O Studio Clareira é uma agência de Curitiba, PR. Conheça o conceito da marca, o Alisson Barros Narloch à frente e o método: compreender, planejar, construir.",
});

const CAMINHO = "/sobre";
const MIGALHAS = [
  { nome: "Início", href: "/" },
  { nome: "Sobre", href: CAMINHO },
];
const MENSAGEM = "Olá, vim pelo site do Studio Clareira e quero conversar sobre a minha marca.";

/* RASCUNHO: frases curtas de cada pilar (os nomes dos pilares são do manual de marca). */
const PILARES = [
  { nome: "Estratégia", texto: "Entender o cenário antes de desenhar qualquer peça." },
  { nome: "Criatividade", texto: "Fugir do visual genérico que se repete em tanto estúdio." },
  { nome: "Clareza", texto: "Dizer o que a marca é de um jeito que dá para entender." },
];

/* RASCUNHO: método resumido; a home traz a versão completa. */
const PASSOS = [
  { n: "01", nome: "Compreender", texto: "Ler o cenário: quem é a marca, para quem ela fala e onde precisa ser encontrada." },
  { n: "02", nome: "Planejar", texto: "Escolher o caminho: posicionamento, direção visual e o que a marca diz." },
  { n: "03", nome: "Construir", texto: "Produzir as peças, os posts e a página, no mesmo fio." },
];

/* RASCUNHO: uma linha por serviço (as frases vêm do conteúdo da home). */
const SERVICO_TEXTO = [
  "Estratégia antes do post: cada conteúdo sabe o que está fazendo no feed.",
  "Uma marca que dá para reconhecer de longe e que funciona em qualquer lugar.",
  "Uma página feita para transformar visita em conversa.",
];
const SERVICO_NOME = ["Marketing digital", "Design gráfico", "Design de landing pages"];

export default function Sobre() {
  const urlPagina = abs(CAMINHO);
  const ld = [
    {
      "@type": "AboutPage",
      "@id": (urlPagina ?? CAMINHO) + "#sobre",
      ...(urlPagina ? { url: urlPagina } : {}),
      name: "Studio Clareira: quem somos",
      about: { "@id": ID_AGENCIA },
    },
    {
      "@type": "Person",
      "@id": (urlPagina ?? CAMINHO) + "#alisson",
      name: "Alisson Barros Narloch",
      worksFor: { "@id": ID_AGENCIA },
      ...(agencia.fotoAlisson ? { image: abs(agencia.fotoAlisson) ?? agencia.fotoAlisson } : {}),
    },
  ];

  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} ld={ld} mensagem={MENSAGEM}>
      {/* RASCUNHO: h1, lide e botão */}
      <Cabeca
        migalhas={MIGALHAS}
        h1="Studio Clareira: quem somos"
        lide="O Studio Clareira é uma agência de Curitiba, PR: marketing digital, design gráfico e landing pages. Nasceu quando o designer Alisson Barros Narloch deixou de atender como pessoa física e criou uma marca estruturada."
        gigante="Clareira"
        botao={{ texto: "Conversar sobre a sua marca", mensagem: MENSAGEM }}
        figura={{
          src: "/posts/lobo-lua.jpg",
          w: 1076,
          h: 1461,
          qualidade: 70,
          alt: "Arte da marca: o lobo em meio-tom diante de uma lua laranja",
        }}
      />

      {/* ───────── Por que clareira ───────── */}
      <Campo cor="verde" rasgo={rg.bordaClareira} id="clareira" titulo="t-clareira" className={s.clareira}>
        <h2 id="t-clareira" className={s.h2}>
          Por que clareira
        </h2>
        <div className={s.citacaoWrap}>
          {/* RASCUNHO: texto do manual de marca, com ajuste de voz */}
          <div className={`${casca.papel} ${s.citacao} ${rg.citacao}`}>
            <p className={s.lead}>
              A clareira é um espaço na floresta onde a luz atravessa as árvores, a visão se amplia e o caminho se torna
              claro.
            </p>
            <p>
              É essa a ideia do estúdio: transformar a complexidade do mercado em estratégia, direção e crescimento para
              as marcas. Quando o caminho fica claro, fica mais fácil decidir o que dizer, para quem e onde.
            </p>
          </div>
          <Fita rasgo={rg.fitaCit} className={s.fitaCit} />
        </div>
        {/* RASCUNHO: a missão é do manual de marca */}
        <p className={`${s.missao} ${rg.missao}`}>
          <span>Nossa missão</span>
          Transformar desafios em soluções visuais inteligentes, criando identidades que unem planejamento, design e
          posicionamento digital.
        </p>
        <Recorte src={ADESIVO.cursor.src} caixa={ADESIVO.cursor.caixa} className={s.adesivoCursor} />
      </Campo>

      {/* ───────── O lobo ───────── */}
      <Campo cor="noite" rasgo={rg.bordaLobo} id="lobo" titulo="t-lobo" className={s.lobo}>
        <div className={s.loboTexto}>
          <h2 id="t-lobo" className={s.h2}>
            O lobo é o nosso jeito de trabalhar
          </h2>
          {/* RASCUNHO */}
          <p className={s.lead}>
            O lobo representa inteligência, percepção e planejamento. Mais do que força, a capacidade de entender o
            cenário e agir com precisão.
          </p>
          <ul className={s.verbos}>
            {["Compreender o cenário", "Identificar o melhor caminho", "Agir com precisão"].map((t, i) => (
              <li key={t} className={`${s.verbo} ${s[`verbo${i}` as keyof typeof s]} ${serie(rg, "verbo", i)}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <figure className={s.postFig}>
          <div className={`${casca.papel} ${s.post} ${rg.post}`}>
            <Image
              src="/posts/post-quem-somos.jpg"
              alt="Post do feed da agência: Studio Clareira, quem somos, com o lobo em meio-tom diante de uma lua laranja"
              width={1080}
              height={1350}
              sizes="(min-width: 900px) 31vw, 66vw"
            />
          </div>
          <Fita rasgo={rg.fitaPost} className={s.fitaPost} />
          <figcaption className={`${s.legenda} ${rg.legenda}`}>
            Post do feed da agência
          </figcaption>
        </figure>
      </Campo>

      {/* ───────── Quem está à frente ───────── */}
      <Campo cor="linho" rasgo={rg.bordaAlisson} id="alisson" titulo="t-alisson" className={s.alisson}>
        <div className={s.alissonTopo}>
          <h2 id="t-alisson" className={s.h2}>
            Quem está à frente
          </h2>
          <div className={`${casca.papel} ${s.pessoa} ${rg.pessoa}`}>
            {/* RASCUNHO: apresentação; a história entra sozinha quando agencia.historiaAlisson for preenchida */}
            <p className={s.lead}>
              <strong>Alisson Barros Narloch</strong> é o designer à frente do Studio Clareira.
            </p>
            <p>
              A agência nasceu da transição dele de pessoa física para marca estruturada, com planejamento, design e
              posicionamento digital no mesmo lugar.
            </p>
            {agencia.historiaAlisson && <p>{agencia.historiaAlisson}</p>}
          </div>
          {agencia.fotoAlisson && (
            <figure className={s.foto}>
              <div className={`${casca.papel} ${s.fotoQuadro} ${rg.foto}`}>
                <div className={s.retrato}>
                  <Image
                    src={agencia.fotoAlisson}
                    alt="Alisson Barros Narloch, à frente do Studio Clareira"
                    fill
                    sizes="(min-width: 900px) 28vw, 70vw"
                  />
                </div>
              </div>
              <Fita rasgo={rg.fitaFoto} className={s.fitaFoto} />
            </figure>
          )}
        </div>

        <h3 className={s.h3}>Três pilares</h3>
        <ul className={s.pilares}>
          {PILARES.map((p, i) => (
            <li key={p.nome} className={`${s.pilar} ${s[`pilar${i}` as keyof typeof s]}`}>
              <span className={`${s.pilarFundo} ${serie(rg, "pilar", i)}`} aria-hidden />
              <span className={s.pilarNome}>{p.nome}</span>
              <span className={s.pilarTexto}>{p.texto}</span>
            </li>
          ))}
        </ul>
      </Campo>

      {/* ───────── Como trabalha ───────── */}
      <Campo cor="verde" rasgo={rg.bordaMetodo} id="metodo" titulo="t-metodo" className={s.metodo}>
        <h2 id="t-metodo" className={s.h2}>
          Como a agência trabalha
        </h2>
        {/* RASCUNHO */}
        <p className={`${s.lead} ${s.metodoLide}`}>
          Primeiro o cenário, depois o caminho. A conversa começa pelo WhatsApp, sem pressa de produzir.
        </p>
        <ol className={s.passos}>
          {PASSOS.map((p, i) => (
            <li key={p.n} className={`${s.passo} ${s[`passo${i}` as keyof typeof s]}`}>
              <span className={s.passoN} aria-hidden>
                {p.n}
              </span>
              <div className={`${casca.papel} ${s.passoFolha} ${serie(rg, "passo", i)}`}>
                <h3 className={s.passoNome}>{p.nome}</h3>
                <p>{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Campo>

      {/* ───────── O que faz ───────── */}
      <Campo cor="linho" rasgo={rg.bordaServicos} id="servicos" titulo="t-servicos" className={s.servicos}>
        <h2 id="t-servicos" className={s.h2}>
          O que a agência faz
        </h2>
        <ul className={s.servList}>
          {SERVICOS.map((r, i) => (
            <li key={r.href} className={`${s.serv} ${s[`serv${i}` as keyof typeof s]}`}>
              <div className={`${casca.papel} ${s.servFolha} ${serie(rg, "servico", i)}`}>
                <h3 className={s.servNome}>{SERVICO_NOME[i]}</h3>
                <p>{SERVICO_TEXTO[i]}</p>
                <Link href={r.href} className={s.servLink}>
                  {i === 0 && "Ver gestão de redes sociais em Curitiba"}
                  {i === 1 && "Ver identidade visual em Curitiba"}
                  {i === 2 && "Ver criação de landing page"}
                </Link>
              </div>
              <Fita rasgo={serie(rg, "fitaServ", i)} className={s.fitaServ} />
            </li>
          ))}
        </ul>
        <p className={s.voltaHome}>
          Os três trabalham juntos, e dá para começar por um. Veja também a{" "}
          <Link href="/">página inicial da agência de marketing</Link>.
        </p>
      </Campo>

      {/* ───────── Onde fica e como falar ───────── */}
      <Campo cor="noite" rasgo={rg.bordaContato} id="contato" titulo="t-contato" className={s.onde}>
        <h2 id="t-contato" className={s.h2}>
          Onde fica e como falar
        </h2>
        <div className={s.ondeGrade}>
          <div className={`${casca.papel} ${s.ondeFolha} ${rg.onde}`}>
            <p className={s.lead}>
              O Studio Clareira fica em <strong>Curitiba, PR</strong>.
            </p>
            {/* RASCUNHO: frase sobre atendimento online fora de Curitiba removida do texto corrido até o dono confirmar. */}
            <p>
              O jeito mais rápido de começar é o WhatsApp: <a href={waLink(MENSAGEM)}>{agencia.whatsappVisivel}</a>.
            </p>
            {agencia.email && (
              <p>
                E-mail: <a href={`mailto:${agencia.email}`}>{agencia.email}</a>
              </p>
            )}
            {agencia.instagram && (
              <p>
                Instagram:{" "}
                <a href={agencia.instagram} target="_blank" rel="noopener noreferrer">
                  {agencia.instagramArroba ?? agencia.instagram}
                </a>
              </p>
            )}
          </div>
          <Fita rasgo={rg.fitaOnde} className={s.fitaOnde} />
          <Recorte src={ADESIVO.balao.src} caixa={ADESIVO.balao.caixa} className={s.adesivoBalao} />
        </div>
      </Campo>

      {/* RASCUNHO: chamada final */}
      <Chamada
        titulo="Vamos deixar o caminho da sua marca claro?"
        texto="Conte o momento da marca pelo WhatsApp. A gente entende o cenário e diz se e como pode ajudar."
        mensagem={MENSAGEM}
        botao="Conversar sobre a sua marca"
        rasgo={rg.bordaChamada}
      />
    </Pagina>
  );
}
