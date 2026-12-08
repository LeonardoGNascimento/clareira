import Image from "next/image";
import Link from "next/link";
import s from "./pagina.module.css";
import { agencia, quiz, waLink } from "../agencia";
import { Pagina, Cabeca, Perguntas, Chamada } from "../_casca/Pagina";
import { ADESIVO, Campo, Fita, Recorte, casca, fita, folha, tarja, v } from "../_casca/ui";
import { faqLd, metaPagina, servicoLd } from "../_casca/seo";

const CAMINHO = "/gestao-de-redes-sociais-curitiba";
const MENSAGEM = "Olá, vim pelo site do Studio Clareira e quero falar sobre gestão de redes sociais.";

/* RASCUNHO: title (53 caracteres) e description para o dono aprovar. */
export const metadata = metaPagina({
  caminho: CAMINHO,
  titulo: "Gestão de redes sociais em Curitiba | Studio Clareira",
  descricao:
    "Gestão de redes sociais em Curitiba: estratégia, calendário e criação de posts, carrosséis, stories e reels para o seu perfil ser lembrado. Fale no WhatsApp.",
});

const MIGALHAS = [
  { nome: "Início", href: "/" },
  { nome: "Gestão de redes sociais", href: CAMINHO },
];

/* RASCUNHO: as sete perguntas e respostas (aparecem na página e no JSON-LD de FAQ). */
const PERGUNTAS: { q: string; a: string }[] = [
  {
    q: "O que está incluído na gestão de redes sociais?",
    a: "Planejamento e estratégia, calendário de publicações, criação de posts, carrosséis, stories e reels, textos e legendas e produção contínua. O que entra para a sua marca é definido na proposta, depois da primeira conversa.",
  },
  {
    q: "Eu mesmo posto. Por que contratar?",
    a: "Postar não é o problema; postar sem saber para quê é. A agência define o que dizer, para quem e com que frequência, e produz no ritmo certo enquanto você cuida do negócio.",
  },
  {
    q: "Dá para continuar postando e contratar só a estratégia e o design?",
    a: "Dá. Se você quiser continuar publicando, a agência pode cuidar só da estratégia e do design das peças. Marketing digital, design gráfico e landing page funcionam juntos, mas cada um pode ser contratado separado.",
  },
  {
    q: "Preciso ter uma marca pronta para começar?",
    a: "Não. Se a identidade ainda não existe ou não representa a marca hoje, dá para começar por ela. Se já existe, o conteúdo parte do que você tem.",
  },
  {
    q: "Como a gestão começa?",
    a: "Com uma conversa pelo WhatsApp. Você conta o momento da marca e o que está travando o perfil. Se fizer sentido seguir, a gente monta uma proposta para o seu caso.",
  },
  {
    q: "Quanto custa a gestão de redes sociais?",
    a:
      "Depende do que a marca precisa. O valor sai na proposta, depois da primeira conversa." +
      (agencia.precoReferencia ? ` ${agencia.precoReferencia}.` : ""),
  },
  {
    q: "Vocês atendem empresas fora de Curitiba?",
    /* RASCUNHO: hipótese, confirmar com o dono. */
    a: "Sim, o trabalho é feito online, com conversas por vídeo e WhatsApp.",
  },
];

/* RASCUNHO: as quatro dores e como a agência resolve (adaptadas do quiz da home). */
const DORES = [
  {
    id: "a",
    letra: "A",
    q: quiz.A,
    titulo: "Um ritmo que cabe na sua semana.",
    texto:
      "Constância não vem de força de vontade, vem de calendário. Na gestão de redes sociais, o ritmo de publicação é desenhado para a sua rotina aguentar, e o perfil não depende do seu humor.",
  },
  {
    id: "b",
    letra: "B",
    q: quiz.B,
    titulo: "Primeiro a estratégia, depois o post.",
    texto:
      "Antes de postar, o planejamento decide o que dizer, para quem e por quê. Cada peça ganha uma função, e o feed deixa de ser um monte de posts soltos.",
  },
  {
    id: "c",
    letra: "C",
    q: quiz.C,
    titulo: "Ideia que nasce da sua marca.",
    texto:
      "Quando a marca tem identidade, a ideia não depende da tendência da semana. A criação de conteúdo para redes sociais parte de uma voz e de um visual que são só seus.",
  },
  {
    id: "d",
    letra: "D",
    q: quiz.D,
    titulo: "Você toca o negócio, a agência cuida do conteúdo.",
    texto:
      "Planejar, desenhar e deixar pronto para publicar é o trabalho da agência. O seu tempo volta para o que só você faz.",
  },
] as const;

/* RASCUNHO: entregas (do serviço 01 da home), explicadas. Anúncios e relatórios ficam de fora até o dono confirmar. */
const ENTREGAS = [
  {
    t: "Planejamento e estratégia",
    d: "Antes de qualquer post, a agência define quem a marca quer alcançar, o que ela diz e qual é o papel de cada conteúdo. É o que separa um feed com direção de um feed apenas cheio.",
  },
  {
    t: "Gestão do perfil",
    d: "O perfil segue um plano em vez do improviso. A agência cuida da gestão das redes sociais da marca para o que vai ao ar ter começo, meio e fim.",
  },
  {
    t: "Calendário de publicações",
    d: "O que vai ao ar, quando e com que objetivo, combinado antes. Você sabe o que vem pela frente e o perfil ganha ritmo.",
  },
  {
    t: "Posts, carrosséis, stories e reels",
    d: "O formato certo para cada mensagem, sempre no visual da marca. O mesmo cuidado de design vale para o post fixo e para o story do dia.",
  },
  {
    t: "Textos e legendas",
    d: "A legenda é onde a marca fala. Ela é escrita na voz da marca, sem frase genérica que serviria para qualquer empresa.",
  },
  {
    t: "Produção contínua",
    d: "Para o perfil não parar quando falta tempo. A agência segue produzindo no ritmo combinado enquanto você cuida do negócio.",
  },
];

/* RASCUNHO: o método (compreender, planejar, construir) aplicado às redes sociais, com "Você recebe". */
const PASSOS = [
  {
    n: "00",
    t: "Começa com uma conversa",
    d: "Pelo WhatsApp. Você conta o momento da marca e o que está travando o perfil. A gente entende se e como pode ajudar.",
    r: "Você sai com: uma leitura do que trava o seu perfil e se faz sentido seguir.",
  },
  {
    n: "01",
    t: "Compreender",
    d: "Ler o cenário antes de produzir: quem é a marca, para quem ela fala e onde precisa ser encontrada. No perfil, isso começa pelo que já existe no feed.",
    r: "Você recebe: o diagnóstico da marca e do perfil.",
  },
  {
    n: "02",
    t: "Planejar",
    d: "Escolher o caminho: o que a marca diz, com que cara e com que frequência, antes de produzir qualquer peça.",
    r: "Você recebe: a proposta com a estratégia, o calendário e o que vai ser produzido.",
  },
  {
    n: "03",
    t: "Construir",
    d: "Conteúdo e identidade no mesmo fio. Posts, carrosséis, stories e reels saem no visual da marca e no ritmo combinado.",
    r: "Você recebe: as peças e os posts, prontos para publicar.",
  },
];

/* Rasgos da página (seeds 1000–1199, fora das da home). */
const R = {
  intro: folha(1001),
  introFita: fita(1003),
  quote: folha(1011),
  quoteFita: fita(1013),
  dor: [folha(1021), folha(1023), folha(1025), folha(1027)],
  dorFita: [fita(1031), fita(1033)],
  entregaFundo: tarja(1041),
  passo: [folha(1051), folha(1053), folha(1055), folha(1057)],
  peca: [folha(1061), folha(1063), folha(1065)],
  pecaFita: [fita(1071), fita(1073), fita(1075)],
  nota: folha(1081),
  notaFita: fita(1083),
  caminho: [folha(1091), folha(1093)],
};

export default function Page() {
  return (
    <Pagina
      caminho={CAMINHO}
      migalhas={MIGALHAS}
      mensagem={MENSAGEM}
      ld={[
        servicoLd({
          nome: "Gestão de redes sociais",
          tipo: "Gestão de redes sociais",
          caminho: CAMINHO,
          descricao:
            "Gestão de redes sociais para empresas de Curitiba: planejamento e estratégia, calendário de publicações, criação de posts, carrosséis, stories e reels, textos e legendas e produção contínua.",
        }),
        faqLd(PERGUNTAS, CAMINHO),
      ]}
    >
      {/* RASCUNHO: h1, lide e micro da primeira dobra (sem promessa de custo, a confirmar com o dono). */}
      <Cabeca
        migalhas={MIGALHAS}
        gigante="Feed"
        h1="Gestão de redes sociais em Curitiba"
        lide="Estratégia, calendário e conteúdo produzido para o seu perfil não parar quando falta tempo. A agência define o que dizer, para quem e com que frequência."
        botao={{ texto: "Falar sobre redes sociais", mensagem: MENSAGEM }}
        micro="A primeira conversa é pelo WhatsApp."
        figura={{
          src: "/posts/post-presenca.jpg",
          w: 1080,
          h: 1350,
          alt: "Post do feed da agência: Presença não é só postar, é ser lembrado. Frequência enche o feed. Estratégia enche a memória do cliente.",
        }}
      />

      {/* ───────── O que é ───────── */}
      <Campo cor="noite" seed={1101} titulo="t-o-que-e" className={s.intro}>
        <div className={s.introGrade}>
          <h2 id="t-o-que-e" className={s.introH}>
            Gestão de redes sociais é decidir o que dizer, não só publicar.
          </h2>
          <div className={s.introTexto}>
            {/* RASCUNHO: texto de abertura (palavra-chave e secundárias nas primeiras 100 palavras da página). */}
            <p>
              Muita empresa tem perfil, posta quando dá e se pergunta por que ninguém chama. O problema raramente é a
              falta de post. É a falta de direção: o que dizer, para quem, com que frequência e com que cara.
            </p>
            <p>
              A gestão de redes sociais do Studio Clareira junta as quatro coisas: estratégia, calendário, criação e
              produção contínua. Somos uma agência de social media em Curitiba que parte de uma ideia simples:{" "}
              <strong>frequência enche o feed, estratégia enche a memória do cliente.</strong>
            </p>
            <p>
              Na prática, é o gerenciamento de Instagram para empresas com plano, voz própria e alguém cuidando do
              perfil.
            </p>
          </div>
          <Recorte src={ADESIVO.balao.src} caixa={ADESIVO.balao.caixa} className={s.introBalao} />
        </div>
      </Campo>

      {/* ───────── As quatro dores ───────── */}
      <Campo cor="linho" seed={1103} id="o-que-trava" titulo="t-trava" className={s.dores}>
        <div className={s.doresTopo}>
          <h2 id="t-trava" className={s.h2}>
            O que trava o seu perfil
          </h2>
          {/* RASCUNHO: abertura da seção. */}
          <p className={s.doresLide}>
            São as quatro alternativas do post que a agência publicou no feed. Veja como cada uma se resolve e fale
            sobre a sua.
          </p>
        </div>
        <ul className={s.doresLista}>
          {DORES.map((d, i) => (
            <li key={d.id} className={`${s.dor} ${s[`dor_${d.id}` as keyof typeof s]}`}>
              <div className={`${casca.papel} ${s.dorFolha}`} style={v("--rasgo", R.dor[i])}>
                <span className={s.dorLetra} aria-hidden>
                  {d.letra}
                </span>
                <p className={s.dorTrava}>{d.q.opcao}</p>
                <h3 className={s.h3}>{d.titulo}</h3>
                <p className={s.corpo}>{d.texto}</p>
                {d.id === "c" && (
                  <p className={s.corpo}>
                    Se a marca ainda não tem identidade, dá para começar pela{" "}
                    <Link className={s.link} href="/identidade-visual-curitiba">
                      identidade visual em Curitiba
                    </Link>
                    .
                  </p>
                )}
                <a
                  className={casca.botao}
                  href={waLink(d.q.mensagem)}
                  aria-label={`Falar no WhatsApp sobre: ${d.q.opcao.toLowerCase()}`}
                >
                  Falar sobre isso no WhatsApp
                </a>
              </div>
              {i % 2 === 0 && <Fita rasgoCss={R.dorFita[i / 2]} className={`${s.dorFitaTopo}`} />}
            </li>
          ))}
        </ul>
      </Campo>

      {/* ───────── O que está incluído ───────── */}
      <Campo cor="verde" seed={1105} id="o-que-inclui" titulo="t-inclui" className={s.inclui}>
        <div className={s.incluiGrade}>
          <div className={s.incluiLado}>
            <h2 id="t-inclui" className={`${s.h2} ${s.h2Claro}`}>
              O que está incluído na gestão de redes sociais
            </h2>
            {/* RASCUNHO: abertura e citação da seção. */}
            <p className={s.incluiLide}>
              Seis frentes, da estratégia ao post publicado. O que entra para a sua marca sai na proposta.
            </p>
            <figure className={s.quoteWrap}>
              <div className={`${casca.papel} ${s.quote}`} style={v("--rasgo", R.quote)}>
                <blockquote>
                  Frequência enche o feed. Estratégia enche a memória do cliente.
                </blockquote>
                <figcaption>Do post &ldquo;Presença não é só postar&rdquo;, do feed da agência.</figcaption>
              </div>
              <Fita rasgoCss={R.quoteFita} className={s.quoteFita} />
            </figure>
          </div>
          <ol className={s.entregas}>
            {ENTREGAS.map((e, i) => (
              <li key={e.t} className={s.entrega}>
                <span className={s.entregaFundo} style={v("--rasgo", R.entregaFundo)} aria-hidden />
                <span className={s.entregaNum} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={s.entregaT}>{e.t}</h3>
                <p className={s.entregaD}>{e.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Campo>

      {/* ───────── Como funciona ───────── */}
      <Campo cor="noite" seed={1107} id="como-funciona" titulo="t-como" className={s.como}>
        <h2 id="t-como" className={`${s.h2} ${s.h2Claro}`}>
          Como funciona: primeiro o cenário, depois o caminho
        </h2>
        {/* RASCUNHO: abertura da seção (frase do método da marca). */}
        <p className={s.comoLide}>Compreender, planejar e construir. É assim que a agência conduz a gestão do seu perfil.</p>
        <ol className={s.passos}>
          {PASSOS.map((p, i) => (
            <li key={p.n} className={`${s.passo} ${s[`passo_${i}` as keyof typeof s]}`}>
              <span className={s.passoNum} aria-hidden>
                {p.n}
              </span>
              <div className={s.passoTexto}>
                <h3 className={`${s.h3} ${s.h3Claro}`}>{p.t}</h3>
                <p className={s.corpoClaro}>{p.d}</p>
              </div>
              <p className={`${casca.papel} ${s.passoRecebe}`} style={v("--rasgo", R.passo[i])}>
                {p.r}
              </p>
            </li>
          ))}
        </ol>
      </Campo>

      {/* ───────── Peças reais do feed ───────── */}
      <Campo cor="linho" seed={1109} id="pecas-do-feed" titulo="t-feed" className={s.feed}>
        <div className={s.feedGrade}>
          <div className={s.feedTexto}>
            <h2 id="t-feed" className={s.h2}>
              Peças do feed da própria agência
            </h2>
            {/* RASCUNHO: texto da seção. Peças da agência, nunca apresentadas como case de cliente. */}
            <p className={s.corpo}>
              A gente aplica primeiro na própria marca. Estas são peças publicadas no feed do Studio Clareira: o mesmo
              cuidado com estratégia, texto e design que a gestão de redes sociais leva para o seu perfil.
            </p>
            <div className={s.notaWrap}>
              <div className={`${casca.papel} ${s.nota}`} style={v("--rasgo", R.nota)}>
                <p>Não são projetos de clientes. São a nossa própria presença, em uso.</p>
              </div>
              <Fita rasgoCss={R.notaFita} className={s.notaFita} />
            </div>
          </div>
          <figure className={`${s.peca} ${s.peca_a}`}>
            <div className={`${casca.papel} ${s.pecaFoto}`} style={v("--rasgo", R.peca[0])}>
              <Image
                src="/posts/post-travar-perfil.jpg"
                alt="Post do feed da agência: O que você acha que pode travar seu perfil? A. Constância de postar. B. Estratégia e ideias de conteúdo. C. Criatividade para criar. D. Tempo para produzir."
                width={1080}
                height={1350}
                sizes="(min-width: 900px) 24vw, 80vw"
              />
            </div>
            <Fita rasgoCss={R.pecaFita[0]} className={s.pecaFita} />
            <figcaption className={s.legenda}>Post do feed da agência: a enquete sobre o que trava o perfil.</figcaption>
          </figure>
          <figure className={`${s.peca} ${s.peca_b}`}>
            <div className={`${casca.papel} ${s.pecaFoto}`} style={v("--rasgo", R.peca[1])}>
              <Image
                src="/posts/post-ponte.jpg"
                alt="Post do feed da agência: O que o seu negócio precisa é de uma ponte, entre quem você é e quem precisa te encontrar. Um lobo atravessa uma ponte suspensa sob um feixe de luz."
                width={1080}
                height={1350}
                sizes="(min-width: 900px) 20vw, 60vw"
              />
            </div>
            <Fita rasgoCss={R.pecaFita[1]} className={s.pecaFita} />
            <figcaption className={s.legenda}>Post do feed da agência: a ponte entre a marca e quem a procura.</figcaption>
          </figure>
          <figure className={`${s.peca} ${s.peca_c}`}>
            <div className={`${casca.papel} ${s.pecaFoto}`} style={v("--rasgo", R.peca[2])}>
              <Image
                src="/posts/post-quem-somos.jpg"
                alt="Post do feed da agência: Studio Clareira, quem somos? Retrato de um lobo de olhos alaranjados diante de uma lua."
                width={1080}
                height={1350}
                sizes="(min-width: 900px) 16vw, 50vw"
              />
            </div>
            <Fita rasgoCss={R.pecaFita[2]} className={s.pecaFita} />
            <figcaption className={s.legenda}>Post do feed da agência: &ldquo;Quem somos?&rdquo;.</figcaption>
          </figure>
        </div>
      </Campo>

      {/* ───────── Por onde começar ───────── */}
      <Campo cor="verde" seed={1111} id="por-onde-comecar" titulo="t-comecar" className={s.comeca}>
        <h2 id="t-comecar" className={`${s.h2} ${s.h2Claro}`}>
          Por onde começar: perfil, identidade ou página
        </h2>
        {/* RASCUNHO: orientação de quando faz sentido, com links para as outras páginas de serviço. */}
        <p className={s.comecaLide}>
          Dá para contratar só uma parte. A gestão de redes sociais faz parte do{" "}
          <Link className={s.linkClaro} href="/">
            marketing digital da agência
          </Link>
          , junto com design gráfico e landing pages. Estes são os três pontos de partida mais comuns.
        </p>
        <ul className={s.caminhos}>
          <li className={`${casca.papel} ${s.caminho}`} style={v("--rasgo", R.caminho[0])}>
            <h3 className={s.h3}>A marca ainda não tem cara</h3>
            <p className={s.corpo}>
              Sem símbolo, paleta e tipografia definidos, cada post nasce do zero. Comece pela{" "}
              <Link className={s.link} href="/identidade-visual-curitiba">
                identidade visual em Curitiba
              </Link>{" "}
              e depois leve a marca para o feed.
            </p>
          </li>
          <li className={`${casca.papel} ${s.caminho}`} style={v("--rasgo", R.caminho[1])}>
            <h3 className={s.h3}>Gente vê o perfil, mas pouca gente chama</h3>
            <p className={s.corpo}>
              O perfil mostra a marca; a landing page explica a oferta e leva a pessoa a chamar. Veja como funciona a{" "}
              <Link className={s.link} href="/criacao-de-landing-page">
                criação de landing page
              </Link>{" "}
              para onde a bio aponta.
            </p>
          </li>
          <li className={s.caminhoSimples}>
            <h3 className={`${s.h3} ${s.h3Claro}`}>A marca já tem identidade e perfil</h3>
            <p className={s.corpoClaro}>
              Então a gestão de redes sociais é o ponto de partida. Chame no WhatsApp e conte o que está travando.
            </p>
            <a className={casca.botaoClaro} href={waLink(MENSAGEM)}>
              Falar sobre redes sociais
            </a>
          </li>
        </ul>
      </Campo>

      <Perguntas itens={PERGUNTAS} titulo="Perguntas sobre gestão de redes sociais" seed={1113} />

      {/* RASCUNHO: título e texto da chamada final. */}
      <Chamada
        titulo="O seu perfil precisa de direção, não de mais post."
        texto="Conte o momento da marca pelo WhatsApp. A gente entende o que trava o perfil e diz se faz sentido seguir."
        mensagem={MENSAGEM}
        botao="Falar sobre redes sociais"
        seed={1115}
      />
    </Pagina>
  );
}
