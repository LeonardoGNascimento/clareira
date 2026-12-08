import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./pagina.module.css";
import { Chamada, Pagina, Perguntas, Cabeca } from "../_casca/Pagina";
import { faqLd, metaPagina, servicoLd, type Migalha } from "../_casca/seo";
import { SERVICOS } from "../_casca/rotas";
import {
  ADESIVO,
  CAIXA,
  Campo,
  Fita,
  Logo,
  Recorte,
  casca,
  folha,
  fita,
  tarja,
  v,
} from "../_casca/ui";

const CAMINHO = SERVICOS[1].href;
const MENSAGEM =
  "Olá, vim pelo site do Studio Clareira e quero falar sobre identidade visual para a minha marca.";
const REDES = SERVICOS[0].href;
const LANDING = SERVICOS[2].href;

/* RASCUNHO: title e description da página (palavra-chave "identidade visual em Curitiba" no começo). */
const TITULO = "Identidade visual em Curitiba e logotipo | Studio Clareira";
const DESCRICAO =
  "Identidade visual em Curitiba: logotipo, paleta, tipografia e manual de marca criados pela agência Studio Clareira. Veja o processo e peça uma proposta.";

export const metadata: Metadata = metaPagina({
  caminho: CAMINHO,
  titulo: TITULO,
  descricao: DESCRICAO,
});

const MIGALHAS: Migalha[] = [
  { nome: "Início", href: "/" },
  { nome: "Identidade visual", href: CAMINHO },
];

/* RASCUNHO: perguntas e respostas. Só dizem o que o material da agência sustenta; preço e prazo ficam para a proposta. */
const PERGUNTAS = [
  {
    q: "Qual a diferença entre logotipo e identidade visual?",
    a: "O logotipo é uma peça: o desenho que assina a marca. A identidade visual é o sistema em volta dele: símbolo, paleta de cores, tipografia, elementos de apoio e as regras para usar tudo junto. Sem o sistema, cada peça nova vira um recomeço.",
  },
  {
    q: "O que vem no manual de marca?",
    a: "O manual de marca reúne as regras de uso da identidade: o logotipo e como aplicá-lo, a paleta, a tipografia, os elementos de apoio e o que não fazer com a marca. É o documento que mantém tudo igual em qualquer peça, seja quem for que a produza. O conteúdo exato de cada manual entra na proposta, conforme a marca.",
  },
  {
    q: "Dá para fazer só o logotipo?",
    a: "Cada caso entra na proposta. Na primeira conversa a agência entende o momento da marca e o que ela já tem, e diz o que faz sentido contratar: só o logotipo ou a identidade completa, com paleta, tipografia e manual.",
  },
  {
    q: "Quanto custa criar uma identidade visual?",
    a: "Depende do que a marca precisa: de um logotipo sozinho a uma identidade completa, com manual e aplicações. O valor sai na proposta, depois da primeira conversa.",
  },
  {
    q: "Preciso ter uma marca pronta para fazer conteúdo para as redes sociais?",
    a: "Não. Se a identidade ainda não existe ou não representa a marca hoje, dá para começar por ela. Se já existe, o conteúdo parte do que você tem.",
  },
  {
    q: "Como começa?",
    a: "Com uma conversa pelo WhatsApp. Você conta o momento da marca e o que não funciona na imagem de hoje. Se fizer sentido seguir, a agência monta uma proposta para o seu caso.",
  },
];

/* RASCUNHO: explicação de cada entrega (os nomes das entregas vêm do serviço "Design gráfico" da home). */
const ENTREGAS = [
  {
    t: "Logotipo",
    d: "O desenho que assina a marca, pensado para funcionar grande e pequeno, em fundo claro e escuro.",
  },
  {
    t: "Paleta de cores",
    d: "As cores da marca, com nome e código, e o papel de cada uma: qual é de destaque, qual é de apoio, qual é de fundo.",
  },
  {
    t: "Tipografia",
    d: "As fontes que falam pela marca: uma para os títulos, outra para o texto corrido, e como combinar as duas.",
  },
  {
    t: "Manual de marca",
    d: "O documento com as regras de uso: como aplicar o logotipo, as cores e as fontes, e o que evitar.",
  },
  {
    t: "Peças para redes sociais",
    d: "Os modelos visuais do perfil e dos posts, para a marca ser reconhecida antes de alguém ler a legenda.",
  },
  {
    t: "Impressos e papelaria",
    d: "Cartão de visita e demais materiais impressos, no mesmo sistema da marca.",
  },
  {
    t: "Apresentações",
    d: "Slides e propostas que parecem da mesma empresa que o perfil e o site.",
  },
  {
    t: "Aplicações",
    d: "A marca em embalagem, brindes e sinalização: onde a identidade encontra o mundo físico.",
  },
];

/* RASCUNHO: as partes de um manual de marca, descritas a partir do manual da própria agência. Sem páginas, prazos ou formatos. */
const MANUAL = [
  {
    t: "Versões do logotipo",
    d: "A versão horizontal, a vertical e a que usa só o símbolo, para fundo claro e para fundo escuro. O manual diz quando usar cada uma.",
  },
  {
    t: "Paleta e o papel de cada cor",
    d: "Cada cor com nome e código, e a hierarquia entre elas: o laranja nos pontos de atenção, o verde de apoio, o azul-escuro nos fundos e no texto, o bege como respiro.",
  },
  {
    t: "Tipografia",
    d: "Qual fonte entra nos títulos e chamadas, qual entra no texto corrido, e onde nunca misturar.",
  },
  {
    t: "Elementos de apoio",
    d: "Os desenhos que acompanham o logotipo, como o balão de conversa, o cursor em seta e o selo, e as formas inspiradas no símbolo.",
  },
  {
    t: "Regras de uso e o que evitar",
    d: "Não mudar a cor do logotipo, distorcer, girar, aplicar sobre fundo de baixo contraste, adicionar efeito nem trocar a tipografia.",
  },
  {
    t: "Aplicações",
    d: "A marca aplicada em peças reais, como perfil, impresso e embalagem, para quem produzir a próxima peça ter referência.",
  },
];

/* RASCUNHO: sinais de que a marca precisa de identidade nova. */
const SINAIS = [
  "O logotipo foi feito às pressas, só para ter um logo.",
  "Cada peça sai com uma cor e uma fonte diferente.",
  "O logotipo some ou fica ilegível em tamanho pequeno, como na foto do perfil.",
  "A marca não diz o que a empresa faz hoje, depois de crescer ou mudar de rumo.",
  "Quem olha o seu perfil acha parecido com o de qualquer outra empresa do ramo.",
  "Não existe um arquivo que diga como usar a marca.",
];

/* Paleta oficial (tokens de globals.css). `fg` é a cor do texto com contraste conferido. */
const CORES = [
  {
    nome: "Noite",
    hex: "#000e1c",
    papel: "Fundos e texto",
    bg: "var(--noite)",
    fg: "var(--linho)",
  },
  {
    nome: "Floresta",
    hex: "#006241",
    papel: "Apoio",
    bg: "var(--floresta)",
    fg: "var(--linho)",
  },
  {
    nome: "Brasa",
    hex: "#ff3f00",
    papel: "Destaque",
    bg: "var(--brasa)",
    fg: "var(--noite)",
  },
  {
    nome: "Linho",
    hex: "#f9ece1",
    papel: "Respiro",
    bg: "var(--linho)",
    fg: "var(--noite)",
  },
];

/* Rasgos fixos (seeds 1200 a 1399, só desta página). */
const R = {
  oqueFrase: tarja(1203),
  simbolo: folha(1211),
  logoH: folha(1213),
  logoV: folha(1215),
  cor: [folha(1221), folha(1223), folha(1225), folha(1227)],
  tipo: folha(1231),
  apoio: tarja(1233),
  app: [folha(1241), folha(1243), folha(1245)],
  manual: [folha(1301), folha(1303), folha(1305), folha(1307), folha(1309), folha(1311)],
  sinal: [
    tarja(1261),
    tarja(1263),
    tarja(1265),
    tarja(1267),
    tarja(1269),
    tarja(1271),
  ],
  depois: [folha(1281), folha(1283)],
  fitas: [fita(1291), fita(1293), fita(1295), fita(1297)],
};

const LD = [
  servicoLd({
    nome: "Identidade visual",
    tipo: "Design de identidade visual",
    caminho: CAMINHO,
    descricao:
      "Criação de identidade visual para marcas em Curitiba: logotipo, paleta de cores, tipografia, manual de marca e aplicações, feitas pela agência Studio Clareira.",
  }),
  faqLd(PERGUNTAS, CAMINHO),
];

export default function IdentidadeVisualCuritiba() {
  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} ld={LD} mensagem={MENSAGEM}>
      {/* RASCUNHO: primeira dobra (h1, lide e botão) */}
      <Cabeca
        migalhas={MIGALHAS}
        gigante="Marca"
        h1="Identidade visual em Curitiba para marcas que querem ser reconhecidas"
        lide="O Studio Clareira cria logotipo, paleta, tipografia e manual de marca como um sistema só, que funciona no perfil, no impresso e na embalagem."
        botao={{ texto: "Falar sobre a minha marca", mensagem: MENSAGEM }}
        micro="A conversa começa pelo WhatsApp."
        figura={{
          src: "/posts/mockup-1.jpg",
          w: 2000,
          h: 1116,
          alt: "Mão apoiando um tablet que mostra a marca do Studio Clareira sobre fundo laranja, com o lobo e o logotipo",
        }}
      />

      {/* ───── 1. O que é uma identidade visual ───── */}
      <Campo
        cor="linho"
        seed={1201}
        id="o-que-e"
        titulo="t-oque"
        className={s.oque}
      >
        <h2 id="t-oque" className={s.h2}>
          Identidade visual não é só o logotipo
        </h2>
        <div className={s.oqueTexto}>
          {/* RASCUNHO: texto da seção "o que é uma identidade visual" */}
          <p>
            Quem procura criação de logotipo em Curitiba quase sempre quer a
            mesma coisa: uma marca que pareça resolvida. Só que o logotipo é uma
            peça. O que faz a empresa ser reconhecida é o sistema que vem junto
            com ele.
          </p>
          <p>
            Esse sistema é a identidade visual: o símbolo e o logotipo, a paleta
            de cores, a tipografia, os elementos de apoio e as regras para usar
            tudo junto. É a base do design gráfico que a agência faz em
            Curitiba, e é o que permite criar uma marca para empresa que
            continua a mesma no perfil, no cartão, na embalagem e no site.
          </p>
          <p>
            Sem esse sistema, cada peça nova vira um recomeço: uma cor
            diferente, uma fonte diferente, um logo esticado para caber. Com
            ele, quem cria a próxima peça sabe o que fazer.
          </p>
        </div>
        <p className={s.oqueFrase} style={v("--rasgo", R.oqueFrase)}>
          {/* RASCUNHO: frase de destaque */}
          Logo é uma peça. Identidade é o sistema.
        </p>
        <Recorte
          src={ADESIVO.balao.src}
          caixa={ADESIVO.balao.caixa}
          className={s.oqueBalao}
        />
      </Campo>

      {/* ───── 2. O que está incluído ───── */}
      <Campo
        cor="noite"
        seed={1205}
        id="o-que-inclui"
        titulo="t-inclui"
        className={s.inclui}
      >
        <div className={s.incluiTopo}>
          <h2 id="t-inclui" className={s.h2}>
            O que entra na identidade visual da sua marca
          </h2>
          {/* RASCUNHO: abertura da seção de entregas */}
          <p className={s.incluiLide}>
            O que a agência desenha e entrega depende do momento da marca. Estas
            são as peças que compõem uma identidade visual completa e o que cada
            uma resolve.
          </p>
          <Recorte
            src={ADESIVO.bezier.src}
            caixa={ADESIVO.bezier.caixa}
            className={s.incluiBezier}
          />
        </div>
        <ol className={s.entregas}>
          {ENTREGAS.map((e, i) => (
            <li key={e.t} className={s.entrega}>
              <span className={s.entregaN} aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={s.h3}>{e.t}</h3>
                <p>{e.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Campo>

      {/* ───── 3. A identidade do Studio Clareira, peça por peça ───── */}
      <Campo
        cor="linho"
        seed={1209}
        id="na-pratica"
        titulo="t-pratica"
        className={s.pratica}
      >
        <div className={s.praticaTopo}>
          <h2 id="t-pratica" className={s.h2}>
            A identidade do Studio Clareira, peça por peça
          </h2>
          {/* RASCUNHO: texto de abertura da demonstração; o conceito vem do manual de marca */}
          <p className={s.praticaLide}>
            A prova mais honesta do processo é a marca da própria agência. Ela
            nasce da metáfora da clareira: o lugar na floresta onde a luz
            atravessa as árvores e o caminho fica claro. O lobo é a essência:
            inteligência, percepção e planejamento. Veja como cada peça foi
            pensada e para que serve.
          </p>
        </div>

        <div className={s.colagem}>
          {/* Símbolo */}
          <article className={`${s.peca} ${s.pSimbolo}`}>
            <div className={s.sombra}>
              <div className={s.simboloFolha} style={v("--rasgo", R.simbolo)}>
                <Recorte
                  src="/brand/simbolo-lobo.svg"
                  caixa={[181, 134, 897, 952]}
                  className={s.simboloImg}
                />
              </div>
            </div>
            <Fita rasgoCss={R.fitas[0]} className={s.fitaSimbolo} />
            <h3 className={s.h3}>Símbolo</h3>
            {/* RASCUNHO */}
            <p>
              O lobo em duas cores, laranja e claro. Representa quem lê o
              cenário antes de agir, e é a peça que cabe onde o logotipo inteiro
              não cabe: a foto do perfil, o selo, o carimbo.
            </p>
          </article>

          {/* Logotipo */}
          <article className={`${s.peca} ${s.pLogo}`}>
            <div className={s.logos}>
              <div
                className={`${s.logoH} ${casca.papel}`}
                style={v("--rasgo", R.logoH)}
              >
                <Logo className={s.logoHImg} />
              </div>
              <div className={s.logoV} style={v("--rasgo", R.logoV)}>
                <Recorte
                  src="/brand/logo-vertical-branco.svg"
                  caixa={CAIXA.vertical}
                  className={s.logoVImg}
                />
              </div>
            </div>
            <h3 className={s.h3}>Logotipo</h3>
            {/* RASCUNHO */}
            <p>
              Duas versões do mesmo logotipo: a horizontal, para fundo claro e
              espaços largos como o topo do site, e a vertical, para fundo
              escuro e formatos altos. Cada uma tem o seu lugar, e o manual diz
              qual usar onde.
            </p>
          </article>

          {/* Paleta */}
          <article className={`${s.peca} ${s.pPaleta}`}>
            <h3 className={s.h3}>Paleta de cores</h3>
            <ul className={s.cores}>
              {CORES.map((c, i) => (
                <li
                  key={c.nome}
                  className={s.cor}
                  style={
                    {
                      ...v("--rasgo", R.cor[i]),
                      background: c.bg,
                      color: c.fg,
                    } as CSSProperties
                  }
                >
                  <span className={s.corNome}>{c.nome}</span>
                  <span className={s.corHex}>{c.hex}</span>
                  <span className={s.corPapel}>{c.papel}</span>
                </li>
              ))}
            </ul>
            {/* RASCUNHO */}
            <p>
              Quatro cores com hierarquia: a brasa chama atenção, a floresta
              apoia, a noite dá contraste e o linho dá respiro. O manual também
              diz onde cada cor não pode ir: laranja em texto pequeno sobre
              bege, por exemplo, perde a leitura.
            </p>
          </article>

          {/* Tipografia */}
          <article className={`${s.peca} ${s.pTipo}`}>
            <div className={s.sombra}>
              <div className={s.tipoFolha} style={v("--rasgo", R.tipo)}>
                <p className={s.tipoChunk} aria-hidden>
                  Aa
                </p>
                <p className={s.tipoChunkNome}>Chunk</p>
                <p className={s.tipoPoppins}>
                  Poppins para o texto corrido: leve de ler, em pesos de 300 a
                  700.
                </p>
              </div>
            </div>
            <h3 className={s.h3}>Tipografia</h3>
            {/* RASCUNHO */}
            <p>
              A Chunk faz os títulos e as chamadas: pesada, com personalidade. A
              Poppins cuida do texto corrido e das descrições. Duas fontes
              bastam, desde que cada uma saiba o seu papel.
            </p>
          </article>

          {/* Elementos de apoio */}
          <article className={`${s.peca} ${s.pApoio}`}>
            <div className={s.sombra}>
              <div className={s.apoioFaixa} style={v("--rasgo", R.apoio)}>
                <Recorte
                  src={ADESIVO.cursor.src}
                  caixa={ADESIVO.cursor.caixa}
                  className={s.apoioCursor}
                />
                <Recorte
                  src={ADESIVO.balao.src}
                  caixa={ADESIVO.balao.caixa}
                  className={s.apoioBalao}
                />
                <Recorte
                  src={ADESIVO.bezier.src}
                  caixa={ADESIVO.bezier.caixa}
                  className={s.apoioBezier}
                />
                <Recorte
                  src={ADESIVO.selo.src}
                  caixa={ADESIVO.selo.caixa}
                  className={s.apoioSelo}
                />
              </div>
            </div>
            <h3 className={s.h3}>Elementos de apoio</h3>
            {/* RASCUNHO */}
            <p>
              O cursor de seta, o balão de conversa, o ícone bezier e o selo
              estrela com o lobo. São as peças que dão movimento aos posts e à
              página sem mexer no logotipo.
            </p>
          </article>

          {/* Aplicações */}
          <article className={`${s.peca} ${s.pApps}`}>
            <h3 className={s.h3}>Aplicações</h3>
            {/* RASCUNHO */}
            <p>
              O teste de um sistema é vê-lo em uso. Aqui, a identidade da
              própria agência numa garrafa, num estojo de fones e em canecas.
              Cada superfície pede um arranjo diferente, e o mesmo conjunto de
              peças dá conta de todos.
            </p>
            <div className={s.apps}>
              <figure className={s.appGarrafa}>
                <div className={s.sombra}>
                  <div
                    className={`${s.appPapel} ${casca.papel}`}
                    style={v("--rasgo", R.app[0])}
                  >
                    <Image
                      src="/posts/mockup-3.jpg"
                      alt="Garrafa térmica branca com o logotipo do Studio Clareira, apoiada numa almofada laranja"
                      width={1600}
                      height={2000}
                      sizes="(min-width: 900px) 24vw, 78vw"
                    />
                  </div>
                </div>
                <Fita rasgoCss={R.fitas[1]} className={s.fitaApp1} />
                <figcaption>Aplicação da marca da agência: garrafa</figcaption>
              </figure>
              <figure className={s.appFone}>
                <div className={s.sombra}>
                  <div
                    className={`${s.appPapel} ${casca.papel}`}
                    style={v("--rasgo", R.app[1])}
                  >
                    <Image
                      src="/posts/mockup-4.jpg"
                      alt="Estojo de fones de ouvido laranja com o lobo e o logotipo do Studio Clareira em branco"
                      width={2000}
                      height={1336}
                      sizes="(min-width: 900px) 34vw, 86vw"
                    />
                  </div>
                </div>
                <Fita rasgoCss={R.fitas[2]} className={s.fitaApp2} />
                <figcaption>
                  Aplicação da marca da agência: estojo de fones
                </figcaption>
              </figure>
              <figure className={s.appCaneca}>
                <div className={s.sombra}>
                  <div
                    className={`${s.appPapel} ${casca.papel}`}
                    style={v("--rasgo", R.app[2])}
                  >
                    <Image
                      src="/posts/mockup-5.jpg"
                      alt="Duas canecas esmaltadas empilhadas, uma laranja e uma branca, com a marca do Studio Clareira"
                      width={2000}
                      height={1500}
                      sizes="(min-width: 900px) 30vw, 82vw"
                    />
                  </div>
                </div>
                <Fita rasgoCss={R.fitas[3]} className={s.fitaApp3} />
                <figcaption>Aplicação da marca da agência: canecas</figcaption>
              </figure>
            </div>
          </article>
        </div>
      </Campo>

      {/* ───── 4. O que vem no manual de marca ───── */}
      <Campo
        cor="verde"
        seed={1213}
        id="manual-de-marca"
        titulo="t-manual"
        className={s.manual}
      >
        <div className={s.manualTopo}>
          <h2 id="t-manual" className={s.h2}>
            O que vem no manual de marca
          </h2>
          {/* RASCUNHO: o manual da própria agência como referência, sem prometer formato nem tamanho. */}
          <p className={s.manualLide}>
            O manual é o que mantém a marca igual em qualquer peça. A agência
            segue o dela, e o seu reúne estas partes.
          </p>
        </div>
        <ul className={s.manualLista}>
          {MANUAL.map((m, i) => (
            <li key={m.t} className={s.manualItem}>
              <div className={s.manualFolha} style={v("--rasgo", R.manual[i])}>
                {/* RASCUNHO: descrição de cada parte do manual. */}
                <h3 className={s.h3}>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Campo>

      {/* ───── 5. Sinais ───── */}
      <Campo
        cor="linho"
        seed={1217}
        id="sinais"
        titulo="t-sinais"
        className={s.sinais}
      >
        <div className={s.sinaisTopo}>
          <h2 id="t-sinais" className={s.h2}>
            Sinais de que a sua marca precisa de uma identidade nova
          </h2>
          {/* RASCUNHO */}
          <p className={s.sinaisLide}>
            Nem toda marca precisa começar do zero. Mas algumas já mostram, no
            dia a dia, que o visual deixou de acompanhar o negócio.
          </p>
        </div>
        <ul className={s.sinaisLista}>
          {SINAIS.map((t, i) => (
            <li key={t} className={s.sinal} style={v("--rasgo", R.sinal[i])}>
              <span className={s.sinalMarca} aria-hidden />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        {/* RASCUNHO */}
        <p className={s.sinaisFecho}>
          Se você se reconheceu em dois ou mais, vale uma conversa: a agência
          olha o que a marca tem hoje e diz o que precisa mudar.
        </p>
      </Campo>

      {/* ───── 6. Depois da identidade ───── */}
      <Campo
        cor="noite"
        seed={1221}
        id="depois"
        titulo="t-depois"
        className={s.depois}
      >
        <h2 id="t-depois" className={s.h2}>
          Depois da identidade, a marca precisa aparecer
        </h2>
        {/* RASCUNHO */}
        <p className={s.depoisLide}>
          Identidade pronta é o ponto de partida. O próximo passo é colocar a
          marca para trabalhar onde as pessoas vão encontrá-la.
        </p>
        <div className={s.depoisFolhas}>
          <div
            className={`${s.depoisFolha} ${s.depoisA}`}
            style={v("--rasgo", R.depois[0])}
          >
            <h3 className={s.depoisT}>
              <Link href={REDES} className={s.depoisLink}>
                Gestão de redes sociais em Curitiba
              </Link>
            </h3>
            {/* RASCUNHO */}
            <p>
              Com a identidade definida, o conteúdo ganha voz e visual próprios.
              Veja como a agência cuida do feed.
            </p>
          </div>
          <div
            className={`${s.depoisFolha} ${s.depoisB}`}
            style={v("--rasgo", R.depois[1])}
          >
            <h3 className={s.depoisT}>
              <Link href={LANDING} className={s.depoisLink}>
                Criação de landing page
              </Link>
            </h3>
            {/* RASCUNHO */}
            <p>
              A página que recebe quem chegou pelo perfil, no mesmo visual da
              marca.
            </p>
          </div>
        </div>
        {/* RASCUNHO */}
        <p className={s.depoisRodape}>
          Quer ver tudo o que a agência faz? Volte à{" "}
          <Link href="/" className={s.linkClaro}>
            página inicial do Studio Clareira
          </Link>
          .
        </p>
      </Campo>

      <Perguntas
        itens={PERGUNTAS}
        titulo="Perguntas sobre identidade visual"
        seed={1291}
      />

      {/* RASCUNHO: chamada final */}
      <Chamada
        seed={1299}
        titulo="Uma marca que dá para reconhecer de longe."
        texto="Conte pelo WhatsApp o momento da sua marca. A agência entende o cenário e monta uma proposta para o seu caso."
        mensagem={MENSAGEM}
        botao="Falar sobre identidade visual"
      />
    </Pagina>
  );
}
