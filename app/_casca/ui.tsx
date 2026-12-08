import type { ReactNode } from "react";
import c from "./casca.module.css";
import rg from "./rasgos.module.css";

/*
 * Peças da linguagem Cartaz para as páginas internas (mesmas da home).
 * Recortes de papel rasgado: cada pasta declara os seus em `rasgos.ts` e usa a classe gerada (ver app/rasgo.ts).
 */

/**
 * Classe `i` de uma lista do rasgos.ts (`nome0`, `nome1`...), voltando ao começo depois da última.
 * Nome inexistente quebra o build (prerender), em vez de sair um elemento sem recorte.
 */
export function serie(rasgos: Readonly<Record<string, string>>, nome: string, i: number) {
  const lista = Object.keys(rasgos).filter((k) => new RegExp(`^${nome}\\d+$`).test(k));
  if (!lista.length) throw new Error(`rasgos: nenhuma classe "${nome}0, ${nome}1..."`);
  return rasgos[`${nome}${i % lista.length}`];
}

/** As três fitas adesivas da casca (classes de recorte). */
export const FITAS = [rg.fita0, rg.fita1, rg.fita2];

/* O SVG do logo vem num quadro de 1080 com folga; o recorte mostra só a marca (813 x 294). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`${c.logo} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-horizontal.svg" alt="Studio Clareira" width={1080} height={1080} />
    </span>
  );
}

/** Fita adesiva. `rasgo` é a classe do recorte (ex.: FITAS[0] ou rg.fitaX do rasgos.ts da página). */
export function Fita({ rasgo, className }: { rasgo: string; className: string }) {
  return <span aria-hidden className={`${c.fita} ${rasgo} ${className}`} />;
}

/* Área ocupada de um SVG da marca no quadro de 1080: [x0, y0, x1, y1]. */
export type Caixa = [number, number, number, number];
export const CAIXA = {
  balao: [172, 214, 908, 866],
  bezier: [214, 218, 866, 862],
  pena: [302, 174, 778, 906],
  selo: [167, 153, 913, 927],
  cursor: [261, 191, 820, 889],
  vertical: [200, 182, 880, 852],
} satisfies Record<string, Caixa>;

/** Adesivos da marca já com o recorte certo. */
export const ADESIVO = {
  balao: { src: "/brand/balao.svg", caixa: CAIXA.balao },
  bezier: { src: "/brand/icone-bezier.svg", caixa: CAIXA.bezier },
  selo: { src: "/brand/selo-lobo.svg", caixa: CAIXA.selo },
  cursor: { src: "/brand/cursor.svg", caixa: CAIXA.cursor },
} as const;

/**
 * Recorte de um SVG da marca (quadro 1080 com folga): mostra só a área ocupada. É decorativo, então vai como imagem
 * de fundo (sem <img> sem texto alternativo): a posição em % é a do recorte (x0 / (1080 - w), y0 / (1080 - h)).
 */
export function Recorte({ src, caixa, className }: { src: string; caixa: Caixa; className?: string }) {
  const [x0, y0, x1, y1] = caixa;
  const w = x1 - x0;
  const h = y1 - y0;
  return (
    <span
      aria-hidden
      className={`${c.recorte} ${className ?? ""}`}
      style={{
        aspectRatio: `${w} / ${h}`,
        backgroundImage: `url(${src})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${(1080 / w) * 100}% auto`,
        backgroundPosition: `${(x0 / (1080 - w)) * 100}% ${(y0 / (1080 - h)) * 100}%`,
      }}
    />
  );
}

type Cor = "linho" | "noite" | "verde" | "laranja";

/**
 * Um campo (seção) do muro: fundo da cor, borda de papel rasgado no topo, respiro lateral (--m2).
 * `rasgo` é a classe da borda rasgada (um `borda(seed)` no rasgos.ts da página, uma seed por campo).
 */
export function Campo({
  cor,
  rasgo,
  id,
  titulo,
  className,
  zapEsconde,
  children,
}: {
  cor: Cor;
  rasgo: string;
  id?: string;
  /** id do h2 que nomeia a seção (aria-labelledby). */
  titulo?: string;
  className?: string;
  /** O WhatsApp flutuante some enquanto este campo está na tela (ele já tem o próprio botão). */
  zapEsconde?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${c.campo} ${c[cor]} ${rasgo} ${className ?? ""}`}
      aria-labelledby={titulo}
      {...(zapEsconde ? { "data-zap-esconde": "" } : {})}
    >
      {children}
    </section>
  );
}

export { c as casca };
