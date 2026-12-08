import Image from "next/image";
import Link from "next/link";
import { agencia } from "../agencia";
import { Cabeca, Chamada, Pagina, Perguntas } from "../_casca/Pagina";
import { faqLd, metaPagina, servicoLd } from "../_casca/seo";
import { ADESIVO, Campo, Fita, Recorte, casca, fita, folha, tarja, v } from "../_casca/ui";
import s from "./pagina.module.css";

const CAMINHO = "/criacao-de-landing-page";
const MENSAGEM = "Olá, vim pelo site do Studio Clareira e quero falar sobre uma landing page.";

const TITULO = "Criação de landing page em Curitiba | Studio Clareira";
const DESCRICAO =
  "Criação de landing page com estrutura, texto e design no visual da sua marca, botão de WhatsApp e versão para celular. Fale com a agência em Curitiba.";

/* RASCUNHO: title e description da página (palavra-chave "criação de landing page" no começo). */
export const metadata = metaPagina({ caminho: CAMINHO, titulo: TITULO, descricao: DESCRICAO });

const MIGALHAS = [
  { nome: "Início", href: "/" },
  { nome: "Criação de landing page", href: CAMINHO },
];

/* RASCUNHO: perguntas e respostas (as mesmas vão para o FAQPage do JSON-LD). */
const PERGUNTAS = [
  {
    q: "Quanto custa a criação de uma landing page?",
    a: "Depende do que a página precisa: quantas seções, quanto texto, que tipo de design. O valor sai na proposta, depois da primeira conversa pelo WhatsApp.",
  },
  {
    q: "Eu preciso de uma landing page ou de um site?",
    a: "Se o objetivo é levar a pessoa a chamar, a landing page costuma bastar. Se a empresa tem muitos serviços e quer ser encontrada em várias buscas, o site faz falta. Na primeira conversa a agência olha o seu caso e diz qual cabe agora.",
  },
  {
    q: "Por que ter uma landing page se eu já tenho Instagram?",
    a: "O perfil mostra a marca; a landing page explica a oferta e leva a pessoa a chamar. É para onde apontam a bio, os anúncios e os links que você manda.",
  },
  {
    q: "Landing page para pequenas empresas: faz sentido?",
    a: "Faz. Uma landing page é uma página só, e por isso cabe em negócio pequeno. O tamanho dela é combinado na conversa, conforme o que você vende.",
  },
  {
    q: "Dá para usar a landing page com o WhatsApp?",
    a: "Dá. O botão de WhatsApp faz parte da página e a mensagem pode ir escrita, com o assunto que trouxe a pessoa até lá. É assim que funciona a landing page da própria agência.",
  },
  {
    q: "Quanto tempo leva?",
    a: "Cada projeto tem um cronograma combinado no planejamento, antes de começar a produzir.",
  },
  {
    /* RASCUNHO: atendimento fora de Curitiba é hipótese, confirmar com o dono. */
    q: "Vocês criam landing page para quem não é de Curitiba?",
    a: "Sim, o trabalho é feito online, com conversas por vídeo e WhatsApp.",
  },
];

const ld = [
  servicoLd({
    nome: "Criação de landing page",
    tipo: "Design de landing pages",
    caminho: CAMINHO,
    descricao:
      "Criação de landing page: estrutura e texto da página, design no visual da marca, versão para celular, botão de WhatsApp e formulário de contato.",
  }),
  faqLd(PERGUNTAS, CAMINHO),
];

/* Seeds de rasgo desta página: 1400–1599. */
const R = {
  oQue: folha(1401),
  insta: folha(1402),
  basta: folha(1403),
  falta: folha(1404),
  anat: folha(1405),
  antes: folha(1406),
  depois: folha(1407),
  legenda: tarja(1408),
  fitaA: fita(1410),
  fitaB: fita(1411),
  fitaC: fita(1412),
  fitaD: fita(1413),
  fitaE: fita(1414),
};

/* RASCUNHO: entregas do serviço 03 da home, explicadas. */
const ENTREGAS = [
  {
    n: "01",
    nome: "Estrutura e texto da página",
    texto:
      "Antes de desenhar, a página ganha uma ordem: o que aparece primeiro, o que convence, onde fica o botão. O texto é escrito junto, na voz da sua marca, porque layout bonito com texto genérico não faz ninguém chamar.",
  },
  {
    n: "02",
    nome: "Design próprio, no visual da marca",
    texto:
      "A página usa a paleta, a tipografia e o jeito da sua identidade, para quem chega pelo perfil reconhecer a marca do outro lado do link.",
  },
  {
    n: "03",
    nome: "Versão para celular",
    texto:
      "O link da bio e a conversa no WhatsApp abrem no celular. A página é pensada para a tela pequena e conferida em vários tamanhos.",
  },
  {
    n: "04",
    nome: "Botão de WhatsApp e formulário de contato",
    texto:
      "Dois caminhos para chamar: o botão que abre a conversa já com uma mensagem escrita e o formulário, para quem prefere deixar os dados.",
  },
  {
    n: "05",
    nome: "Página no ar, pronta para anúncios e links da bio",
    texto:
      "A entrega é a página funcionando, pronta para receber o link da bio e, se você anunciar, o destino dos anúncios. Endereço e hospedagem entram na conversa e na proposta.",
  },
];

/* RASCUNHO: partes reais da landing page da agência e o porquê de cada uma. */
const PARTES = [
  {
    nome: "Primeira tela que diz o que a empresa é",
    texto: "Quem chega decide rápido se fica. Por isso a primeira tela diz quem somos e o que fazemos antes de qualquer outra coisa.",
  },
  {
    nome: "Quiz que abre o WhatsApp",
    texto:
      "Cada resposta leva à conversa com o problema já escrito. A pessoa não precisa pensar no que dizer, e a agência já sabe por onde começar.",
  },
  {
    nome: "Botão de WhatsApp flutuante no celular",
    texto: "Fica ao alcance do polegar enquanto a pessoa rola a página, e some quando a própria seção já tem um botão.",
  },
  {
    nome: "Perguntas frequentes",
    texto: "As dúvidas que seguram a mensagem, como o começo e o preço, ficam respondidas na página, sem a pessoa precisar perguntar.",
  },
  {
    nome: "Conferida em vários tamanhos de tela",
    texto: "Celular, tablet e computador, sem rolagem para o lado e com botões fáceis de tocar.",
  },
  {
    nome: "Funciona sem JavaScript",
    texto: "Os textos e os botões de WhatsApp funcionam mesmo que o script do navegador não carregue.",
  },
];

/* RASCUNHO: método aplicado à landing page. */
const ETAPAS = [
  {
    n: "01",
    nome: "Compreender",
    texto:
      "Entender o que a marca vende, para quem e o que a pessoa precisa saber para chamar. É aqui que se escolhe o único objetivo da página.",
  },
  {
    n: "02",
    nome: "Planejar",
    texto: "Definir a ordem das seções, o texto e a direção visual antes de construir qualquer coisa.",
  },
  {
    n: "03",
    nome: "Construir",
    texto:
      "Desenhar, escrever e montar a página, conferir em vários tamanhos de tela e colocá-la no ar com o botão de WhatsApp e o formulário funcionando.",
  },
];

/* Moldura de navegador desenhada em CSS, com o print da landing page da própria agência. */
function Navegador() {
  return (
    <div className={s.nav}>
      <div className={s.navBarra} aria-hidden>
        <span className={s.navPontos}>
          <i />
          <i />
          <i />
        </span>
        {/* RASCUNHO: sem domínio confirmado, o campo não inventa endereço */}
        <span className={s.navEndereco}>{agencia.dominio ?? "Studio Clareira · landing page"}</span>
      </div>
      <Image
        src="/lp/cartaz-hero.jpg"
        alt="Primeira tela da landing page do Studio Clareira: o título “Presença não é só postar, é ser lembrado” sobre papel rasgado, com o lobo ao lado"
        width={1440}
        height={900}
        sizes="(min-width: 900px) 44vw, 90vw"
      />
    </div>
  );
}

export default function Page() {
  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} ld={ld} mensagem={MENSAGEM}>
      {/* RASCUNHO: h1, lide e botão da primeira dobra */}
      <Cabeca
        migalhas={MIGALHAS}
        gigante="Clique"
        h1={
          <>
            Criação de landing page que transforma visita em conversa
          </>
        }
        /* RASCUNHO: atendimento online fora de Curitiba ainda não confirmado, fora do lide. */
        lide="Uma página com um assunto e um próximo passo: levar quem chegou até o seu WhatsApp. A agência cria a landing page com estrutura, texto e design no visual da sua marca, em Curitiba."
        botao={{ texto: "Falar sobre a minha landing page", mensagem: MENSAGEM }}
        micro="A primeira conversa é pelo WhatsApp."
        figura={{
          src: "/lp/cartaz-hero.jpg",
          w: 1440,
          h: 900,
          alt: "Primeira tela da landing page do Studio Clareira: o título “Presença não é só postar, é ser lembrado” sobre papel rasgado, com o lobo ao lado",
        }}
      />

      {/* ───────── O que é ───────── */}
      <Campo cor="linho" seed={1450} titulo="t-oque" className={s.campo}>
        <div className={s.oQue}>
          <div className={`${casca.papel} ${s.folhaGrande}`} style={v("--rasgo", R.oQue)}>
            {/* RASCUNHO: texto desta seção */}
            <h2 id="t-oque" className={s.h2}>
              O que é uma landing page e quando ela faz sentido
            </h2>
            <p className={s.p}>
              Landing page é uma página com um único assunto e um único próximo passo. Não tem menu cheio de caminhos nem
              dez assuntos disputando a atenção. Quem chega vê o que a empresa faz, entende se é para si e encontra um
              botão claro para chamar.
            </p>
            <p className={s.p}>
              É a página para onde apontam o link da bio, os anúncios e a mensagem que você manda a um cliente. Em uma
              landing page para pequenas empresas, o próximo passo quase sempre é o WhatsApp, então ela é desenhada para
              chegar nele sem rodeio.
            </p>
          </div>
          <Fita rasgoCss={R.fitaA} className={s.fitaOQue} />

          <aside className={`${casca.papel} ${s.folhaInsta}`} style={v("--rasgo", R.insta)}>
            {/* RASCUNHO: texto desta seção */}
            <h3 className={s.h3}>E o Instagram?</h3>
            <p className={s.p}>
              O perfil mostra a marca; a landing page explica a oferta e leva a pessoa a chamar. O Instagram é feito para
              a pessoa continuar rolando. A landing page é feita para ela parar e decidir.
            </p>
            <p className={s.destaque}>Visita sem conversa é vitrine sem porta.</p>
          </aside>
          <Fita rasgoCss={R.fitaB} className={s.fitaInsta} />
          <Recorte src={ADESIVO.cursor.src} caixa={ADESIVO.cursor.caixa} className={s.adesivoCursor} />
        </div>
      </Campo>

      {/* ───────── Landing page ou site ───────── */}
      <Campo cor="noite" seed={1460} titulo="t-ousite" className={s.campo}>
        <h2 id="t-ousite" className={`${s.h2} ${s.h2Claro}`}>
          Landing page ou site: qual vem primeiro
        </h2>
        {/* RASCUNHO: comparação honesta entre landing page e site */}
        <div className={s.duas}>
          <div className={`${casca.papel} ${s.basta}`} style={v("--rasgo", R.basta)}>
            <h3 className={s.h3}>A landing page basta quando</h3>
            <p className={s.p}>Você vende uma coisa, ou um grupo de serviços parecidos, e quer que a pessoa chame.</p>
            <p className={s.p}>As visitas vêm de um link específico: a bio, um anúncio, uma mensagem.</p>
            <p className={s.p}>Você precisa de algo no ar sem montar um site inteiro.</p>
          </div>
          <div className={`${casca.papel} ${s.falta}`} style={v("--rasgo", R.falta)}>
            <h3 className={s.h3}>O site faz falta quando</h3>
            <p className={s.p}>A empresa tem muitos serviços ou produtos, e cada um pede a sua página.</p>
            <p className={s.p}>Quem busca precisa de informação em profundidade, com várias seções ou artigos.</p>
            <p className={s.p}>Você quer ser encontrado no Google por várias buscas diferentes.</p>
          </div>
          <Fita rasgoCss={R.fitaC} className={s.fitaBasta} />
        </div>
        <p className={`${s.p} ${s.pClaro} ${s.fecho}`}>
          Não é uma escolha para sempre. Muita empresa começa pela landing page, que é menor, e soma páginas conforme a
          necessidade. Na conversa, a agência diz qual dos dois cabe no seu momento.
        </p>
      </Campo>

      {/* ───────── Incluído ───────── */}
      <Campo cor="linho" seed={1470} titulo="t-incluido" className={s.campo}>
        <h2 id="t-incluido" className={s.h2}>
          O que está incluído na criação da landing page
        </h2>
        {/* RASCUNHO: explicação das entregas */}
        <ol className={s.entregas}>
          {ENTREGAS.map((e) => (
            <li key={e.n} className={s.entrega}>
              <span className={s.entregaNum} aria-hidden>
                {e.n}
              </span>
              <div>
                <h3 className={s.h3}>{e.nome}</h3>
                <p className={s.p}>{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Campo>

      {/* ───────── Anatomia ───────── */}
      <Campo cor="verde" seed={1480} titulo="t-anatomia" className={s.campo}>
        <div className={s.anat}>
          <div className={s.anatTopo}>
            {/* RASCUNHO: texto da anatomia */}
            <h2 id="t-anatomia" className={`${s.h2} ${s.h2Claro}`}>
              Anatomia de uma landing page: a da própria agência
            </h2>
            <p className={`${s.p} ${s.pClaro}`}>
              A melhor forma de explicar é mostrar. A página inicial do Studio Clareira é uma landing page, e cada parte
              dela está ali por um motivo.
            </p>
          </div>
          <figure className={s.anatFigura}>
            <Navegador />
            <Fita rasgoCss={R.fitaD} className={s.fitaFigura} />
            <figcaption className={s.legenda} style={v("--rasgo", R.legenda)}>
              A landing page da própria agência
            </figcaption>
          </figure>
          <ol className={`${casca.papel} ${s.partes}`} style={v("--rasgo", R.anat)}>
            {PARTES.map((p, i) => (
              <li key={p.nome} className={s.parte}>
                <span className={s.parteNum} aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className={s.h4}>{p.nome}</h3>
                  <p className={s.pPequeno}>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Campo>

      {/* ───────── Como funciona ───────── */}
      <Campo cor="linho" seed={1490} titulo="t-como" className={s.campo}>
        <h2 id="t-como" className={s.h2}>
          Como a landing page sai do papel
        </h2>
        {/* RASCUNHO: método aplicado à landing page */}
        <p className={`${s.p} ${s.comoLide}`}>
          O método da agência é compreender, planejar e construir. Aplicado à landing page, fica assim. E começa com uma
          conversa pelo WhatsApp, em que você conta o momento da marca e a gente entende se e como pode ajudar.
        </p>
        <ol className={s.etapas}>
          {ETAPAS.map((e) => (
            <li key={e.n} className={s.etapa}>
              <span className={s.etapaNum} aria-hidden>
                {e.n}
              </span>
              <h3 className={s.h3}>{e.nome}</h3>
              <p className={s.p}>{e.texto}</p>
            </li>
          ))}
        </ol>
      </Campo>

      {/* ───────── Antes e depois ───────── */}
      <Campo cor="noite" seed={1500} titulo="t-antesdepois" className={s.campo}>
        <h2 id="t-antesdepois" className={`${s.h2} ${s.h2Claro}`}>
          Antes e depois da landing page
        </h2>
        {/* RASCUNHO: links internos */}
        <div className={s.duas}>
          <div className={`${casca.papel} ${s.antes}`} style={v("--rasgo", R.antes)}>
            <h3 className={s.h3}>Antes: a marca clara</h3>
            <p className={s.p}>
              A landing page herda a identidade da marca. Se o logotipo, as cores e o jeito de falar ainda não estão
              definidos, vale começar pela{" "}
              <Link className={s.link} href="/identidade-visual-curitiba">
                identidade visual em Curitiba
              </Link>
              .
            </p>
          </div>
          <div className={`${casca.papel} ${s.depois}`} style={v("--rasgo", R.depois)}>
            <h3 className={s.h3}>Depois: gente chegando</h3>
            <p className={s.p}>
              A página existe, falta quem chegue até ela. O conteúdo faz esse trabalho: a{" "}
              <Link className={s.link} href="/gestao-de-redes-sociais-curitiba">
                gestão de redes sociais em Curitiba
              </Link>{" "}
              mantém o perfil ativo e aponta o link da bio para a sua landing page.
            </p>
          </div>
          <Fita rasgoCss={R.fitaE} className={s.fitaAntes} />
        </div>
        <p className={`${s.p} ${s.pClaro} ${s.fecho}`}>
          A landing page é uma das três frentes da{" "}
          <Link className={`${s.link} ${s.linkClaro}`} href="/">
            agência de marketing digital em Curitiba
          </Link>
          , ao lado do marketing digital e do design gráfico.
        </p>
      </Campo>

      <Perguntas itens={PERGUNTAS} seed={1510} titulo="Perguntas sobre landing page" />

      <Chamada
        seed={1520}
        titulo="Visita sem conversa é vitrine sem porta."
        texto="Conte pelo WhatsApp o que você vende e de onde vêm os seus clientes. A gente entende se a landing page é o próximo passo."
        mensagem={MENSAGEM}
        botao="Falar sobre a minha landing page"
      />
    </Pagina>
  );
}
