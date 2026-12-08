"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import c from "./casca.module.css";
import { v } from "./ui";

/**
 * Menu do topo no celular (< 900px ou celular deitado). A base é um <details> nativo e funciona sem JavaScript;
 * o script só fecha com Esc (devolvendo o foco ao botão), ao clicar fora e ao clicar num link.
 */
export function MenuTopo({
  itens,
  atual,
  rasgoPainel,
  rasgoBotao,
}: {
  itens: readonly { href: string; rotulo: string }[];
  atual?: string;
  rasgoPainel: string;
  rasgoBotao: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const aberto = () => ref.current?.open === true;
    const fecha = () => {
      if (ref.current) ref.current.open = false;
    };
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !aberto()) return;
      fecha();
      ref.current?.querySelector("summary")?.focus();
    };
    const aoClicar = (e: PointerEvent) => {
      if (aberto() && e.target instanceof Node && !ref.current?.contains(e.target)) fecha();
    };
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoClicar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoClicar);
    };
  }, []);

  return (
    <details ref={ref} className={c.menu}>
      <summary className={c.menuResumo} style={v("--rasgo", rasgoBotao)}>
        Menu
      </summary>
      <nav className={`${c.papel} ${c.menuPainel}`} style={v("--rasgo", rasgoPainel)} aria-label="Menu">
        <ul>
          {itens.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={atual === l.href ? "page" : undefined}
                onClick={() => {
                  if (ref.current) ref.current.open = false;
                }}
              >
                {l.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
