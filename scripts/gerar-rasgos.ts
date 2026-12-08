/*
 * Gera os recortes de papel rasgado: para cada `app/**\/rasgos.ts`, escreve ao lado `rasgos.module.css`
 * (`.nome { --rasgo: polygon(...) }`) e `rasgos.module.css.d.ts` (os nomes tipados). Ver app/rasgo.ts.
 *
 * Roda em `npm run rasgos` e sozinho antes de `npm run dev` / `npm run build`. Só reescreve o que mudou.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { poligono, type Rasgo, type Rasgos } from "../app/rasgo.ts";

const RAIZ = join(import.meta.dirname, "..");
const APP = join(RAIZ, "app");
const NOME = /^[a-z][a-zA-Z0-9]*$/;

function acha(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return acha(p);
    return e.name === "rasgos.ts" ? [p] : [];
  });
}

const ehRasgo = (v: Rasgo | readonly Rasgo[]): v is Rasgo => typeof v[0] === "number";

function grava(arquivo: string, conteudo: string) {
  if (existsSync(arquivo) && readFileSync(arquivo, "utf8") === conteudo) return false;
  writeFileSync(arquivo, conteudo);
  return true;
}

const CABECALHO = "/* Gerado por scripts/gerar-rasgos.ts a partir de rasgos.ts. Não editar. */\n";
let mudou = 0;
let total = 0;

for (const fonte of acha(APP)) {
  const lista = ((await import(pathToFileURL(fonte).href)) as { default: Rasgos }).default;
  const classes: [string, Rasgo][] = [];
  for (const [nome, valor] of Object.entries(lista)) {
    if (!NOME.test(nome)) throw new Error(`${relative(RAIZ, fonte)}: nome inválido "${nome}" (use camelCase)`);
    if (ehRasgo(valor)) classes.push([nome, valor]);
    else valor.forEach((v, i) => classes.push([`${nome}${i}`, v]));
  }
  const vistos = new Set<string>();
  for (const [nome] of classes) {
    if (vistos.has(nome)) throw new Error(`${relative(RAIZ, fonte)}: "${nome}" aparece duas vezes`);
    vistos.add(nome);
  }
  const css = CABECALHO + classes.map(([nome, v]) => `.${nome}{--rasgo:${poligono(v)}}`).join("\n") + "\n";
  const dts =
    CABECALHO +
    "declare const rasgos: {\n" +
    classes.map(([nome]) => `  readonly ${nome}: string;`).join("\n") +
    "\n};\nexport default rasgos;\n";
  const base = fonte.replace(/rasgos\.ts$/, "rasgos.module.css");
  if (grava(base, css)) mudou++;
  if (grava(`${base}.d.ts`, dts)) mudou++;
  total += classes.length;
}

console.log(`rasgos: ${total} recortes, ${mudou} arquivo(s) atualizado(s)`);
