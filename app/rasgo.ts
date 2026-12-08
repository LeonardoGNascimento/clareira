/*
 * Papel rasgado: cada recorte é um clip-path polygon() determinístico, calculado a partir de uma seed.
 *
 * Os recortes NÃO são calculados na página. Cada pasta declara os seus num `rasgos.ts` (só dados: nome -> seed e
 * bordas) e `scripts/gerar-rasgos.ts` escreve ao lado um `rasgos.module.css` com uma classe por recorte
 * (`.nome { --rasgo: polygon(...) }`) e o `.d.ts` dela. O componente usa a classe (`className={rg.nome}`) e o CSS
 * continua lendo `clip-path: var(--rasgo)`.
 *
 * Por quê: como estilo inline, cada polígono (até 180 pontos) saía duas vezes, no HTML e no payload do React, e
 * ocupava 63% do HTML da home. Em CSS ele sai uma vez, no arquivo da página, e fica em cache.
 *
 * O gerador roda sozinho antes do `next dev` e do `next build` (predev/prebuild). Os arquivos gerados não vão
 * para o git.
 */

/** Quanto cada lado pode entrar (% da altura no topo/base, % da largura nos lados) e o passo entre pontos (%). */
export type Bordas = {
  t?: number;
  b?: number;
  l?: number;
  r?: number;
  sx?: number;
  sy?: number;
};

/** Um recorte: seed + bordas. */
export type Rasgo = readonly [seed: number, bordas: Bordas];

/** O conteúdo de um `rasgos.ts`: nome -> recorte, ou nome -> lista de recortes (vira nome0, nome1...). */
export type Rasgos = Record<string, Rasgo | readonly Rasgo[]>;

export const r = (seed: number, bordas: Bordas): Rasgo => [seed, bordas];

/* Formas da linguagem Cartaz. Para uma peça nova, use uma seed que ninguém usa na página. */

/** Folha de papel com as quatro bordas rasgadas. */
export const folha = (seed: number) => r(seed, { t: 1.4, b: 1.4, l: 1.1, r: 1.1, sx: 2, sy: 6 });
/** Fita adesiva: só as pontas rasgadas. */
export const fita = (seed: number) => r(seed, { l: 7, r: 7, sx: 50, sy: 12.5 });
/** Tarja (marca-texto, pílula de papel): borda rasgada funda. */
export const tarja = (seed: number) => r(seed, { t: 9, b: 9, l: 2.4, r: 2.4, sx: 4, sy: 25 });
/** Borda rasgada do topo de um campo (seção). */
export const borda = (seed: number) => r(seed, { t: 75, sx: 1.6, sy: 100 });

function prng(seed: number) {
  let s = (Math.floor(seed) * 48271 + 11) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * O polígono de um recorte. Duas oitavas: ondulação lenta + serrilha curta, para parecer papel rasgado à mão e não
 * ruído. Só o gerador chama esta função.
 */
export function poligono([seed, { t = 0, b = 0, l = 0, r = 0, sx = 1.6, sy = 8 }]: Rasgo) {
  const rnd = prng(seed);
  // 1 casa decimal: o desvio máximo é 0,05% (~1 px numa folha de 2560 px).
  const f = (n: number) => `${Number(n.toFixed(1))}%`;
  const onda = (v: number, k: number) => 0.5 + 0.5 * Math.sin(v * 0.23 + seed * 1.7 + k);
  const j = (v: number, k: number) => 0.55 * rnd() + 0.45 * onda(v, k);
  const p: string[] = [];
  for (let x = 0; x < 100; x += sx) p.push(`${f(x)} ${f(j(x, 0) * t)}`);
  p.push(`100% ${f(j(100, 0) * t)}`);
  for (let y = sy; y < 100; y += sy) p.push(`${f(100 - j(y, 1) * r)} ${f(y)}`);
  for (let x = 100; x > 0; x -= sx) p.push(`${f(x)} ${f(100 - j(x, 2) * b)}`);
  p.push(`0% ${f(100 - j(0, 2) * b)}`);
  for (let y = 100 - sy; y > 0; y -= sy) p.push(`${f(j(y, 3) * l)} ${f(y)}`);
  return `polygon(${p.join(",")})`;
}
