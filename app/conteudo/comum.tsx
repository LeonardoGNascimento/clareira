import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { Bloco } from "./artigos";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "2026-12-08" -> "8 de dezembro de 2026" (sem Intl: a saída é igual no servidor e no cliente). */
export function dataExtenso(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

/** Texto com [rótulo](/rota) vira link interno. */
export function comLinks(texto: string): ReactNode {
  const partes: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let ultimo = 0;
  for (const m of texto.matchAll(re)) {
    partes.push(texto.slice(ultimo, m.index));
    partes.push(
      <Link key={m.index} href={m[2]}>
        {m[1]}
      </Link>,
    );
    ultimo = m.index + m[0].length;
  }
  partes.push(texto.slice(ultimo));
  return partes.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

export function Corpo({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((b, i) => {
        switch (b.tipo) {
          case "h2":
            return <h2 key={i}>{b.texto}</h2>;
          case "h3":
            return <h3 key={i}>{b.texto}</h3>;
          case "p":
            return <p key={i}>{comLinks(b.texto)}</p>;
          case "lista":
            return (
              <ul key={i}>
                {b.itens.map((it, j) => (
                  <li key={j}>{comLinks(it)}</li>
                ))}
              </ul>
            );
        }
      })}
    </>
  );
}
