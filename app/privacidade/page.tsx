import s from "./pagina.module.css";
import { agencia, waLink } from "../agencia";
import { Pagina, Cabeca } from "../_casca/Pagina";
import { Campo, Fita, casca, fita, folha, v } from "../_casca/ui";
import { metaPagina } from "../_casca/seo";
import { abs } from "../site";

const CAMINHO = "/privacidade";
const ATUALIZADO_ISO = "2026-12-08";
const ATUALIZADO = "8 de dezembro de 2026";
const MENSAGEM = "Olá, vim pelo site do Studio Clareira e tenho uma pergunta sobre privacidade e dados pessoais.";

export const metadata = metaPagina({
  caminho: CAMINHO,
  titulo: "Política de privacidade | Studio Clareira",
  descricao:
    "Como o site do Studio Clareira trata dados pessoais: sem formulário, sem rastreadores, contato pelo WhatsApp. Seus direitos pela LGPD e como exercê-los.",
});

const MIGALHAS = [
  { nome: "Início", href: "/" },
  { nome: "Política de privacidade", href: CAMINHO },
];

/* Rasgos da página (seeds 2200–2399). */
const R = {
  folha: folha(2201),
  fita: fita(2203),
  fitaB: fita(2205),
};

const webPageLd = {
  "@type": "WebPage",
  "@id": (abs(CAMINHO) ?? CAMINHO) + "#pagina",
  name: "Política de privacidade",
  inLanguage: "pt-BR",
  dateModified: ATUALIZADO_ISO,
  ...(abs(CAMINHO) ? { url: abs(CAMINHO) } : {}),
};

export default function Page() {
  const contato = waLink(MENSAGEM);
  return (
    <Pagina caminho={CAMINHO} migalhas={MIGALHAS} mensagem={MENSAGEM} ld={[webPageLd]}>
      {/* RASCUNHO: revisar com o Alisson (e, se ele quiser, com um advogado) */}
      <Cabeca
        migalhas={MIGALHAS}
        gigante="Dados"
        h1="Política de privacidade"
        lide="O que o site do Studio Clareira guarda sobre você, para quê e como pedir para apagar. Em poucas palavras: quase nada."
        micro={`Última atualização: ${ATUALIZADO}.`}
      />

      <Campo cor="verde" seed={2211} className={s.campo}>
        <div className={s.folhaWrap}>
          <article className={`${casca.papel} ${s.folha}`} style={v("--rasgo", R.folha)}>
            <div className={s.resumo}>
              <p className={s.resumoTitulo}>Em resumo</p>
              <ul>
                <li>O site não tem formulário, não pede cadastro e não usa ferramentas de estatística ou de anúncios.</li>
                <li>O site não grava cookies.</li>
                <li>Quando você chama no WhatsApp, a conversa acontece lá, sob as regras do WhatsApp.</li>
                <li>Você pode pedir a qualquer momento o acesso, a correção ou a exclusão dos seus dados.</li>
              </ul>
            </div>

            <h2 id="quem-somos">Quem é o responsável</h2>
            <p>
              O responsável pelo tratamento dos dados é o <strong>Studio Clareira</strong>, agência de marketing de{" "}
              {agencia.cidade}. Esta política vale para este site e para o contato que começa nele.
            </p>
            <p>
              Para falar sobre privacidade, chame pelo{" "}
              <a href={contato}>WhatsApp {agencia.whatsappVisivel}</a>
              {agencia.email && (
                <>
                  {" "}
                  ou escreva para <a href={`mailto:${agencia.email}`}>{agencia.email}</a>
                </>
              )}
              .
            </p>

            <h2 id="dados">Quais dados e para quê</h2>
            <p>O site coleta pouco. Existem dois tipos de dado, e só estes:</p>
            <h3>Registros técnicos de acesso</h3>
            <p>
              Como qualquer site, o servidor onde ele fica hospedado pode registrar automaticamente o endereço IP, o
              navegador, a página visitada e o horário de cada acesso. Esses registros servem para manter o site no ar e
              seguro, por exemplo para identificar abuso ou ataque. Não usamos esses registros para montar o seu perfil
              nem para publicidade.
            </p>
            <h3>O que você manda pelo WhatsApp</h3>
            <p>
              Os botões do site abrem uma conversa no WhatsApp com uma mensagem pronta. O site não recebe nada disso:
              se você enviar a mensagem, ela chega direto para a agência, junto com o seu número de telefone, o nome do
              seu perfil e o que você escrever. Usamos essas informações para responder, entender o que a sua marca
              precisa e, se fizer sentido, montar uma proposta.
            </p>
            <p>
              Não existe formulário no site, não existe área de login e não pedimos nome, e-mail nem telefone dentro
              dele.
            </p>

            <h2 id="base-legal">Base legal</h2>
            <p>
              O tratamento segue a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Os registros técnicos têm
              como base o legítimo interesse de manter o site seguro e funcionando (art. 7º, IX). A conversa no
              WhatsApp começa por iniciativa sua e é usada para responder ao seu pedido e, se você quiser seguir, para
              preparar a contratação (art. 7º, V). Em ambos os casos usamos só o necessário para essa finalidade.
            </p>

            <h2 id="compartilhamento">Com quem os dados são compartilhados</h2>
            <p>Não vendemos nem cedemos dados para publicidade. Há dois terceiros envolvidos, por força do próprio serviço:</p>
            <ul>
              <li>
                <strong>Provedor de hospedagem</strong>, que mantém o site no ar e gera os registros técnicos de acesso.
              </li>
              <li>
                <strong>WhatsApp (Meta)</strong>, que opera a conversa. O que você envia por lá segue os termos e a
                política de privacidade do WhatsApp, e os dados podem ser processados fora do Brasil.
              </li>
            </ul>
            <p>Também podemos compartilhar dados se uma lei ou uma autoridade exigir.</p>

            <h2 id="cookies">Cookies e rastreadores</h2>
            <p>
              O site não define cookies e não usa Google Analytics, Meta Pixel ou ferramentas parecidas. As fontes e as
              imagens são entregues pelo próprio site, sem chamar servidores de terceiros. Por isso não há banner de
              cookies.
            </p>
            <p>
              Os links para o WhatsApp levam você para fora do site. A partir daí valem as regras e os cookies do
              WhatsApp.
            </p>

            <h2 id="direitos">Seus direitos</h2>
            <p>O art. 18 da LGPD garante que você pode pedir, a qualquer momento:</p>
            <ul>
              <li>confirmar se tratamos dados seus;</li>
              <li>acessar os dados que temos;</li>
              <li>corrigir dado incompleto, errado ou desatualizado;</li>
              <li>anonimizar, bloquear ou eliminar dado desnecessário ou tratado fora da lei;</li>
              <li>levar os dados para outro fornecedor (portabilidade);</li>
              <li>apagar os dados que tratamos com o seu consentimento;</li>
              <li>saber com quem compartilhamos os dados;</li>
              <li>saber o que acontece se você não consentir, e retirar o consentimento.</li>
            </ul>
            <p>
              Também é possível reclamar à Autoridade Nacional de Proteção de Dados (ANPD) se achar que o tratamento
              não está correto.
            </p>

            <h2 id="exercer">Como exercer seus direitos</h2>
            <p>
              Mande a solicitação pelo <a href={contato}>WhatsApp {agencia.whatsappVisivel}</a>
              {agencia.email && (
                <>
                  {" "}
                  ou por <a href={`mailto:${agencia.email}`}>{agencia.email}</a>
                </>
              )}
              , dizendo o que você quer. Podemos pedir uma confirmação de que o pedido é seu, para não entregar dados a
              outra pessoa. Respondemos em até 15 dias.
            </p>

            <h2 id="retencao">Por quanto tempo guardamos</h2>
            <p>
              Os registros técnicos ficam pelo tempo que o provedor de hospedagem os mantém, para fins de segurança. As
              conversas de WhatsApp ficam enquanto houver uma conversa ou um trabalho em andamento. Depois disso, ou se
              você pedir, apagamos, exceto o que a lei nos obrigue a manter, como registros de um contrato fechado.
            </p>

            <h2 id="mudancas">Mudanças nesta política</h2>
            <p>
              Se o site passar a coletar algo novo, como um formulário ou uma ferramenta de estatística, esta política
              será atualizada antes. A data da última versão aparece abaixo.
            </p>
            <p className={s.data}>
              Última atualização: <time dateTime={ATUALIZADO_ISO}>{ATUALIZADO}</time>.
            </p>
          </article>
          <Fita rasgoCss={R.fita} className={s.fitaA} />
          <Fita rasgoCss={R.fitaB} className={s.fitaB} />
        </div>
      </Campo>
    </Pagina>
  );
}
