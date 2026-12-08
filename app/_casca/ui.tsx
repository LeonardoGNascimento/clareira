import type { CSSProperties, ReactNode } from "react";
import c from "./casca.module.css";
import { rasgo } from "../rasgo";

/* Peças da linguagem Cartaz para as páginas internas (mesmas da home). */

/** Variável CSS inline, ex.: style={v("--rasgo", R.folha)}. */
export const v = (name: string, value: string) => ({ [name]: value }) as CSSProperties;

/** Rasgos prontos. Para um rasgo novo, use `folha(seed)` / `fita(seed)` com uma seed que ninguém usa na página. */
export const folha = (seed: number) => rasgo(seed, { t: 1.4, b: 1.4, l: 1.1, r: 1.1, sx: 2, sy: 6 });
export const fita = (seed: number) => rasgo(seed, { l: 7, r: 7, sx: 50, sy: 12.5 });
export const tarja = (seed: number) => rasgo(seed, { t: 9, b: 9, l: 2.4, r: 2.4, sx: 4, sy: 25 });
/** Borda rasgada do topo de um campo (seção). */
export const borda = (seed: number) => rasgo(seed, { t: 75, sx: 1.6, sy: 100 });

export const FITAS = [fita(23), fita(29), fita(31)];

/* O SVG do logo vem num quadro de 1080 com folga; o recorte mostra só a marca (813 x 294). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`${c.logo} ${className ?? ""}`} role="img" aria-label="Studio Clareira">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-horizontal.svg" alt="" width={1080} height={1080} />
    </span>
  );
}

export function Fita({ rasgoCss, className }: { rasgoCss: string; className: string }) {
  return <span aria-hidden className={`${c.fita} ${className}`} style={v("--rasgo", rasgoCss)} />;
}

/* Recorte de um SVG da marca (quadro 1080 com folga): mostra só a área ocupada. */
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

export function Recorte({ src, caixa, className }: { src: string; caixa: Caixa; className?: string }) {
  const [x0, y0, x1, y1] = caixa;
  const w = x1 - x0;
  const h = y1 - y0;
  return (
    <span aria-hidden className={`${c.recorte} ${className ?? ""}`} style={{ aspectRatio: `${w} / ${h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={1080}
        height={1080}
        style={{ width: `${(1080 / w) * 100}%`, left: `${-(x0 / w) * 100}%`, top: `${-(y0 / h) * 100}%` }}
      />
    </span>
  );
}

type Cor = "linho" | "noite" | "verde" | "laranja";

/**
 * Um campo (seção) do muro: fundo da cor, borda de papel rasgado no topo, respiro lateral (--m2).
 * `seed` define o rasgo da borda: use um número diferente por campo na mesma página.
 */
export function Campo({
  cor,
  seed,
  id,
  titulo,
  className,
  zapEsconde,
  children,
}: {
  cor: Cor;
  seed: number;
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
      className={`${c.campo} ${c[cor]} ${className ?? ""}`}
      aria-labelledby={titulo}
      style={v("--rasgo", borda(seed))}
      {...(zapEsconde ? { "data-zap-esconde": "" } : {})}
    >
      {children}
    </section>
  );
}

export { c as casca };
