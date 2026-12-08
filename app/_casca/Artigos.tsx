import Link from "next/link";
import c from "./casca.module.css";
import { artigos, type Artigo } from "../conteudo/artigos";
import { Campo } from "./ui";

/**
 * Artigos ligados a uma página de serviço (o mesmo `servico` em app/conteudo/artigos.ts). Fecha o cluster de SEO:
 * o artigo leva ao serviço e o serviço devolve ao artigo. Sem artigo do tema, a seção não aparece.
 */
export function ArtigosDoServico({
  servico,
  rasgo,
  cor = "verde",
}: {
  servico: Artigo["servico"];
  /** Classe da borda rasgada do campo (borda(seed) no rasgos.ts da página). */
  rasgo: string;
  /** Cor do campo: escolha uma diferente das seções vizinhas para a borda rasgada aparecer. */
  cor?: "verde" | "noite" | "linho";
}) {
  const lista = artigos.filter((a) => a.servico === servico);
  if (!lista.length) return null;
  return (
    <Campo cor={cor} rasgo={rasgo} titulo="t-artigos" className={c.artigos}>
      <h2 id="t-artigos" className={c.artigosH}>
        Para ler antes de decidir
      </h2>
      <ul className={c.artigosLista}>
        {lista.map((a) => (
          <li key={a.slug}>
            <Link href={`/conteudo/${a.slug}`} className={c.artigosLink}>
              <span className={c.artigosNome}>{a.titulo}</span>
              <span className={c.artigosResumo}>{a.resumo}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/conteudo" className={c.artigosTodos}>
        Todos os artigos sobre marketing digital, marca e landing page
      </Link>
    </Campo>
  );
}
