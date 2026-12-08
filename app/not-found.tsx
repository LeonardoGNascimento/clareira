import type { Metadata } from "next";
import Link from "next/link";
import s from "./not-found.module.css";
import { waLink } from "./agencia";
import { Rodape, Topo } from "./_casca/Pagina";
import { SERVICOS } from "./_casca/rotas";
import { ZapFlutuante } from "./_casca/ZapFlutuante";
import { ADESIVO, Fita, Recorte, casca, fita, folha, v } from "./_casca/ui";

export const metadata: Metadata = {
  title: { absolute: "Página não encontrada | Studio Clareira" },
  description: "Esta página não existe ou mudou de lugar. Volte para o início, veja os serviços do Studio Clareira ou chame no WhatsApp.",
  robots: { index: false, follow: true },
  // Sem canonical herdado do layout (apontaria para a home).
  alternates: { canonical: null },
};

const MENSAGEM = "Olá, vim pelo site do Studio Clareira e não achei a página que procurava.";

/* Rasgos da página (seeds 2300–2399). */
const R = {
  folha: folha(2301),
  fitaA: fita(2303),
  fitaB: fita(2305),
};

export default function NotFound() {
  const whats = waLink(MENSAGEM);
  return (
    <div className={casca.root}>
      <Topo whats={whats} />
      <main>
        <section className={s.cabeca} aria-labelledby="titulo" data-zap-esconde>
          <p className={s.gigante} aria-hidden data-t="404" />
          <div className={s.folhaWrap}>
            <div className={`${casca.papel} ${s.folha}`} style={v("--rasgo", R.folha)}>
              <h1 id="titulo" className={s.h1}>
                Você saiu da trilha.
              </h1>
              <p className={s.lide}>
                Esta página não existe ou mudou de lugar. Mas a clareira continua aqui: escolha um caminho.
              </p>
              <nav aria-label="Caminhos do site">
                <ul className={s.caminhos}>
                  <li>
                    <Link href="/">Início</Link>
                  </li>
                  {SERVICOS.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.rotulo}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/conteudo">Conteúdo</Link>
                  </li>
                </ul>
              </nav>
              <a className={casca.botao} href={whats}>
                Chamar no WhatsApp
              </a>
            </div>
            <Fita rasgoCss={R.fitaA} className={s.fitaA} />
            <Fita rasgoCss={R.fitaB} className={s.fitaB} />
            <Recorte src={ADESIVO.cursor.src} caixa={ADESIVO.cursor.caixa} className={s.cursor} />
          </div>
        </section>
      </main>
      <Rodape whats={whats} />
      <ZapFlutuante href={whats} />
    </div>
  );
}
