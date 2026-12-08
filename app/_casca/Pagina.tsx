import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import c from "./casca.module.css";
import { agencia, waLink } from "../agencia";
import { AGENCIA, PRIVACIDADE, PROJETOS, SERVICOS, TOPO } from "./rotas";
import { breadcrumbLd, grafoLd, type Migalha } from "./seo";
import rg from "./rasgos.module.css";
import { ADESIVO, CAIXA, Campo, Fita, FITAS, Logo, Recorte, serie } from "./ui";
import { MenuTopo } from "./MenuTopo";
import { ZapFlutuante } from "./ZapFlutuante";

/** Itens do menu do celular: início, serviços e agência (a página atual ganha aria-current). */
const MENU = [{ href: "/", rotulo: "Início" }, ...SERVICOS, ...AGENCIA];


/* ───────── Topo ───────── */

/** Topo comum: logo (volta para a home), serviços + sobre no desktop e o WhatsApp. `atual` marca a página aberta. */
export function Topo({ atual, whats }: { atual?: string; whats: string }) {
  return (
    <header className={c.topo}>
      <Link href="/" className={`${c.tag} ${rg.tag}`} aria-label="Studio Clareira, página inicial">
        <Logo />
      </Link>
      <nav className={`${c.navLinks} ${rg.navLinks}`} aria-label="Principal">
        <ul>
          {TOPO.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={atual === l.href ? "page" : undefined}>
                {l.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={c.topoAcoes}>
        <MenuTopo itens={MENU} atual={atual} rasgoPainel={rg.menuPainel} rasgoBotao={rg.menuBotao} />
        <a className={c.botaoClaro} href={whats}>
          WhatsApp
        </a>
      </div>
    </header>
  );
}

/* ───────── Rodapé ───────── */

export function Rodape({ whats }: { whats: string }) {
  const agenciaLinks = [...AGENCIA, ...(agencia.cases.length ? [PROJETOS] : [])];
  return (
    <footer className={`${c.rodape} ${rg.rodape}`} aria-label="Rodapé" data-zap-esconde>
      <div className={c.rpGrade}>
        <div className={c.rpMarca}>
          <Recorte src="/brand/logo-vertical-branco.svg" caixa={CAIXA.vertical} className={c.rpLogo} />
          <p className={c.rpLinha}>Agência de marketing digital, design gráfico e landing pages em Curitiba.</p>
        </div>
        <nav className={`${c.rpNav} ${c.rpServicos}`} aria-label="Serviços">
          <p className={c.rpTitulo}>Serviços</p>
          <ul>
            {SERVICOS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.rotulo}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className={`${c.rpNav} ${c.rpAgencia}`} aria-label="Agência">
          <p className={c.rpTitulo}>Agência</p>
          <ul>
            <li>
              <Link href="/">Início</Link>
            </li>
            {agenciaLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.rotulo}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className={c.rpContato}>
          <p className={c.rpTitulo}>Contato</p>
          <span>Curitiba, PR</span>
          <a href={whats}>WhatsApp {agencia.whatsappVisivel}</a>
          {agencia.email && <a href={`mailto:${agencia.email}`}>{agencia.email}</a>}
          {agencia.instagram && (
            <a href={agencia.instagram} target="_blank" rel="noopener noreferrer">
              Instagram {agencia.instagramArroba ?? ""}
            </a>
          )}
        </address>
      </div>
      <p className={c.rpCopy}>
        © 2026 Studio Clareira · <Link href={PRIVACIDADE.href}>Política de privacidade</Link>
      </p>
      <p className={c.rpGig} aria-hidden data-t="Clareira" />
    </footer>
  );
}

/* ───────── Página ───────── */

/**
 * Invólucro de toda página interna: topo, <main>, chamada final opcional, rodapé, WhatsApp flutuante
 * e o JSON-LD (BreadcrumbList + o que a página passar em `ld`).
 */
export function Pagina({
  caminho,
  migalhas,
  ld = [],
  mensagem,
  children,
}: {
  /** Caminho desta página, ex.: "/sobre". */
  caminho: string;
  /** Trilha a partir da home, terminando nesta página. Ex.: [{nome:"Início",href:"/"},{nome:"Sobre",href:"/sobre"}]. */
  migalhas: Migalha[];
  /** Nós extras do @graph (servicoLd, faqLd, Article…). */
  ld?: object[];
  /** Mensagem pronta do WhatsApp desta página (o assunto da página vai junto na conversa). */
  mensagem?: string;
  children: ReactNode;
}) {
  const whats = waLink(mensagem);
  return (
    <div className={c.root}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: grafoLd([breadcrumbLd(migalhas), ...ld]) }} />
      <Topo atual={caminho} whats={whats} />
      <main>{children}</main>
      <Rodape whats={whats} />
      <ZapFlutuante href={whats} />
    </div>
  );
}

/* ───────── Cabeçalho ───────── */

/**
 * Primeira dobra de toda página interna: fundo laranja com textura, palavra gigante decorativa (só CSS, fora do texto
 * indexável), folha rasgada com trilha + h1 + lide + botão, e uma figura opcional ao lado (print colado com fita).
 */
export function Cabeca({
  migalhas,
  h1,
  lide,
  gigante,
  botao,
  micro,
  figura,
}: {
  migalhas: Migalha[];
  h1: ReactNode;
  lide: ReactNode;
  /** Palavra decorativa gigante atrás da folha (uma palavra curta, ex.: "Feed"). */
  gigante: string;
  /** Botão principal: texto + mensagem do WhatsApp. Sem ele, não há botão. */
  botao?: { texto: string; mensagem: string };
  micro?: ReactNode;
  /** Imagem colada ao lado da folha (desktop) / abaixo (celular). */
  /**
   * Imagem colada ao lado da folha. Carrega já (está na primeira tela), mas sem prioridade alta: o LCP é a folha
   * (textura pré-carregada no layout) e as duas não devem disputar banda. `qualidade` 70 para foto sem texto.
   */
  figura?: { src: string; w: number; h: number; alt: string; qualidade?: 70 | 75 };
}) {
  return (
    <section className={c.cabeca} aria-labelledby="titulo" data-zap-esconde>
      <p className={c.cabecaGigante} aria-hidden data-t={gigante} />
      <div className={`${c.cabecaGrade} ${figura ? "" : c.cabecaSemFigura}`}>
        <div className={c.cabecaFolhaWrap}>
          <div className={`${c.papel} ${c.cabecaFolha} ${rg.cabeca}`}>
            <nav className={c.trilha} aria-label="Você está em">
              <ol>
                {migalhas.map((m, i) =>
                  i === migalhas.length - 1 ? (
                    <li key={m.href} aria-current="page">
                      {m.nome}
                    </li>
                  ) : (
                    <li key={m.href}>
                      <Link href={m.href}>{m.nome}</Link>
                    </li>
                  ),
                )}
              </ol>
            </nav>
            <h1 id="titulo" className={c.cabecaH1}>
              {h1}
            </h1>
            <p className={c.cabecaLide}>{lide}</p>
            {botao && (
              <a className={c.botao} href={waLink(botao.mensagem)}>
                {botao.texto}
              </a>
            )}
            {micro && <p className={c.cabecaMicro}>{micro}</p>}
          </div>
          <Fita rasgo={FITAS[0]} className={c.cabecaFitaA} />
          <Fita rasgo={FITAS[1]} className={c.cabecaFitaB} />
        </div>
        {figura && (
          <figure className={c.cabecaFigura}>
            <div className={`${c.papel} ${c.cabecaPrint} ${rg.figura}`}>
              <Image
                src={figura.src}
                alt={figura.alt}
                width={figura.w}
                height={figura.h}
                sizes="(min-width: 900px) 36vw, (min-width: 600px) 96vw, 92vw"
                quality={figura.qualidade ?? 75}
                loading="eager"
              />
            </div>
            <Fita rasgo={FITAS[2]} className={c.cabecaFitaFig} />
          </figure>
        )}
      </div>
    </section>
  );
}

/* ───────── Perguntas ───────── */

/** Perguntas frequentes no acordeão da home. Passe as MESMAS perguntas para `faqLd` no JSON-LD da página. */
export function Perguntas({
  itens,
  titulo = "Perguntas",
  rasgo = rg.bordaPerguntas,
}: {
  itens: { q: string; a: string }[];
  titulo?: string;
  /** Classe da borda rasgada do campo (borda(seed) no rasgos.ts da página). */
  rasgo?: string;
}) {
  return (
    <Campo cor="linho" rasgo={rasgo} id="perguntas" titulo="t-perguntas" className={c.pg}>
      <div className={c.pgTopo}>
        <span className={c.pgInterr} aria-hidden>
          ?
        </span>
        <h2 id="t-perguntas" className={c.pgH}>
          {titulo}
        </h2>
      </div>
      <div className={c.pgLista}>
        {itens.map((p, i) => (
          <details key={p.q} name="perguntas" className={c.pgItem} open={i === 0}>
            <summary className={c.pgResumo}>
              <span className={`${c.pgFundo} ${serie(rg, "pergunta", i)}`} aria-hidden />
              <span className={c.pgNum} aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={c.pgQ}>{p.q}</span>
              <span className={c.pgMais} aria-hidden />
            </summary>
            <div className={c.pgResp}>
              <p>{p.a}</p>
            </div>
          </details>
        ))}
      </div>
    </Campo>
  );
}

/* ───────── Chamada final ───────── */

/** Fecho de toda página: campo laranja, título, texto, botão do WhatsApp com a mensagem da página e o telefone. */
export function Chamada({
  titulo,
  texto,
  mensagem,
  botao = "Chamar no WhatsApp",
  rasgo = rg.bordaChamada,
}: {
  titulo: ReactNode;
  texto?: ReactNode;
  mensagem?: string;
  botao?: string;
  /** Classe da borda rasgada do campo (borda(seed) no rasgos.ts da página). */
  rasgo?: string;
}) {
  return (
    <Campo cor="laranja" rasgo={rasgo} titulo="t-chamada" className={c.chamada} zapEsconde>
      <div className={c.chamadaCorpo}>
        <h2 id="t-chamada" className={c.chamadaH}>
          {titulo}
        </h2>
        {texto && <p className={c.chamadaTexto}>{texto}</p>}
        <div className={c.chamadaAcao}>
          <a className={c.botao} href={waLink(mensagem)}>
            {botao}
          </a>
          <a className={c.chamadaFone} href={`tel:+${agencia.whatsapp}`}>
            {agencia.whatsappVisivel}
          </a>
        </div>
      </div>
      <Recorte src={ADESIVO.selo.src} caixa={ADESIVO.selo.caixa} className={c.chamadaSelo} />
    </Campo>
  );
}

