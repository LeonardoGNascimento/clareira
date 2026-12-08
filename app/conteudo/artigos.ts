/*
 * RASCUNHO: textos escritos pela equipe do site; o Alisson revisa antes de divulgar.
 *
 * Artigos da seção Conteúdo (/conteudo/{slug}). A lista alimenta a página /conteudo, as rotas dos artigos
 * e o sitemap.xml. O texto de cada artigo mora aqui também, em blocos simples.
 */

export type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "lista"; itens: string[] };

/* Nos textos ("p" e itens de lista), [texto do link](/rota) vira link interno. */

export type Artigo = {
  slug: string;
  /** h1 e base do title. */
  titulo: string;
  /** Title completo (50–60 caracteres). */
  tituloSeo: string;
  /** Meta description (140–160 caracteres). */
  descricao: string;
  /** Resumo curto que aparece na lista de /conteudo. */
  resumo: string;
  /** ISO 8601, ex.: "2026-12-08". */
  publicado: string;
  atualizado?: string;
  /** Página de serviço que resolve o problema do artigo (link no fim do texto). */
  servico: "/gestao-de-redes-sociais-curitiba" | "/identidade-visual-curitiba" | "/criacao-de-landing-page";
  /** Mensagem pronta do WhatsApp deste artigo. */
  mensagem: string;
  corpo: Bloco[];
};

export const artigos: Artigo[] = [
  {
    slug: "o-que-postar-no-instagram-da-empresa",
    titulo: "O que postar no Instagram da empresa quando faltam ideias",
    tituloSeo: "O que postar no Instagram da empresa | Studio Clareira",
    descricao:
      "Sem ideia para o Instagram da empresa? Veja de onde tirar assuntos que o cliente quer ler e como montar um banco de ideias que não depende de inspiração.",
    resumo:
      "Faltar ideia quase nunca é falta de criatividade. É falta de uma decisão anterior ao post. Veja de onde tirar assuntos que o seu cliente quer ler.",
    publicado: "2026-12-08",
    servico: "/gestao-de-redes-sociais-curitiba",
    mensagem: "Olá, vim pelo site do Studio Clareira, li o artigo sobre o que postar no Instagram da empresa e quero ajuda com a estratégia e as ideias de conteúdo.",
    corpo: [
      {
        tipo: "p",
        texto:
          "Abrir o Instagram da empresa e não saber o que postar é uma das queixas mais comuns de quem tem um negócio. A sensação é de que as ideias acabaram. Quase sempre elas não acabaram: nunca foram decididas. Falta uma resposta anterior ao post, a de para que esse perfil existe e para quem ele fala.",
      },
      { tipo: "h2", texto: "Antes do post, uma pergunta" },
      {
        tipo: "p",
        texto:
          "Uma ideia de conteúdo só funciona quando tem destinatário. Pense numa pessoa específica que ainda não é sua cliente: a mulher que procura uma confeitaria para a festa do filho, o dono de oficina que precisa de um contador, o morador que quer reformar a cozinha. Agora complete a frase: depois de ver este post, essa pessoa vai entender que...",
      },
      {
        tipo: "p",
        texto:
          "Se a frase fecha com algo útil, como o fato de que você resolve aquele problema, de que trabalha de um jeito em que ela pode confiar ou de que existe perto dela, o post tem motivo. Se não fecha, ele ainda é só vontade de ocupar o feed.",
      },
      { tipo: "h2", texto: "As ideias já estão nas conversas com os clientes" },
      {
        tipo: "p",
        texto:
          "A fonte mais barata de conteúdo é a rotina do próprio negócio. Cliente pergunta, reclama, hesita, volta. Cada uma dessas cenas é um post que alguém, em algum lugar, também precisa ler. Vale abrir o histórico do WhatsApp e procurar:",
      },
      {
        tipo: "lista",
        itens: [
          "as perguntas que você responde toda semana, como o que está incluso, como funciona a entrega ou o que fazer antes de agendar;",
          "as dúvidas que aparecem antes de fechar, porque mostram o que o cliente ainda não entendeu sobre o seu trabalho;",
          "os erros que as pessoas cometem antes de procurar você e que você já viu muitas vezes;",
          "o que mudou na rotina do cliente depois do serviço, contado com a autorização dele.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Uma oficina mecânica que explica por que o carro faz barulho ao frear está respondendo uma pergunta real. Um salão que mostra como cuidar do cabelo entre uma visita e outra também. Nenhum dos dois precisou de inspiração. Precisou de atenção ao que já acontece todos os dias no balcão e no telefone.",
      },
      { tipo: "h2", texto: "Três funções que um post pode ter" },
      {
        tipo: "p",
        texto:
          "Quando tudo vira “conteúdo”, fica difícil escolher o que publicar. Ajuda pensar na função de cada post, e não só no assunto.",
      },
      { tipo: "h3", texto: "Mostrar o trabalho" },
      {
        tipo: "p",
        texto:
          "Antes e depois, o processo, o resultado de uma entrega. É a prova de que o negócio existe e faz bem o que diz. Funciona melhor com contexto: o que o cliente pedia, o que foi feito e por que foi feito assim. Uma foto solta de um bolo bonito mostra capricho. A foto com a história do pedido mostra como você pensa.",
      },
      { tipo: "h3", texto: "Explicar" },
      {
        tipo: "p",
        texto:
          "Responde uma dúvida. Desfaz um mito do seu setor, ensina a escolher, avisa o que olhar antes de contratar. É o tipo de post que a pessoa salva ou manda para alguém, e que continua útil semanas depois de publicado.",
      },
      { tipo: "h3", texto: "Dar a cara do negócio" },
      {
        tipo: "p",
        texto:
          "Quem decide, como a equipe pensa, o que vocês recusam fazer, o que importa para o negócio. Esse conteúdo cria a diferença entre ser um fornecedor qualquer e ser aquele de quem o cliente se lembra na hora de escolher.",
      },
      {
        tipo: "p",
        texto:
          "Um perfil com uma função só cansa. Só mostrar trabalho vira vitrine sem conversa. Só explicar vira aula sem rosto. Misturar as três dá ritmo ao feed e dá motivo para a pessoa continuar seguindo.",
      },
      { tipo: "h2", texto: "Um banco de ideias no lugar da caça diária" },
      {
        tipo: "p",
        texto:
          "Procurar ideia no dia em que precisa publicar é o pior momento para isso, porque a pressão pesa mais do que a criatividade. Funciona melhor separar duas tarefas: coletar e produzir.",
      },
      {
        tipo: "lista",
        itens: [
          "Escolha um lugar único para anotar, no celular ou num caderno, e use sempre o mesmo.",
          "Anote a ideia na hora em que ela aparece, ainda que incompleta. Uma linha basta: a pergunta do cliente, a frase que você disse no balcão, o serviço que ficou bom.",
          "Em um dia que você reservar, escolha as melhores anotações e transforme em posts.",
          "Pense em mais de um formato por ideia. O mesmo tema pode virar um carrossel, uma enquete nos stories e um vídeo curto.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Com o tempo, o banco deixa de ser uma lista e vira um retrato do que o seu cliente quer saber. É um material que nenhum modelo pronto de post tem, porque ele só existe no seu negócio.",
      },
      { tipo: "h2", texto: "O que não ajuda" },
      {
        tipo: "p",
        texto: "Algumas fontes de ideia parecem seguras e enfraquecem o perfil.",
      },
      {
        tipo: "lista",
        itens: [
          "Data comemorativa só porque está no calendário. Se o seu negócio não tem relação com a data, o post sai genérico.",
          "Tendência copiada sem ligação com o que você vende. Chama a atenção de quem não vai comprar.",
          "Frase motivacional pronta. Qualquer concorrente poderia ter publicado a mesma.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Um teste simples: troque o seu nome pelo de um concorrente. Se o post continuar fazendo sentido, ele não é seu. Reescreva com um detalhe que só o seu negócio tem, como um caso, uma regra da casa ou um jeito de fazer.",
      },
      { tipo: "h2", texto: "Quando o problema não é achar ideia" },
      {
        tipo: "p",
        texto:
          "Às vezes a lista de ideias existe e o perfil continua sem direção. Isso acontece quando cada post é decidido sozinho, sem uma linha que ligue um ao outro. É nesse ponto que entra o trabalho do Studio Clareira: [a agência cuida da estratégia de conteúdo e da gestão de redes sociais em Curitiba](/gestao-de-redes-sociais-curitiba), para que cada publicação saiba o que está fazendo no feed. Frequência enche o feed. Estratégia enche a memória do cliente.",
      },
      {
        tipo: "p",
        texto:
          "Se você prefere seguir por conta própria, o caminho acima já dá material para muitas semanas. O ponto é parar de esperar a inspiração chegar e tratar a ideia como parte do trabalho: coletar sempre, escolher com critério e publicar o que ajuda quem ainda não conhece o seu negócio.",
      },
    ],
  },
  {
    slug: "constancia-no-instagram",
    titulo: "Como manter a constância no Instagram sem viver para o perfil",
    tituloSeo: "Constância no Instagram: manter o ritmo | Studio Clareira",
    descricao:
      "Postar com regularidade sem sacrificar o resto do dia é possível. Veja como definir um ritmo realista, produzir em lote e manter o perfil vivo na semana cheia.",
    resumo:
      "Perfil que para de postar quase sempre parou por falta de tempo, não de vontade. Veja como definir um ritmo que cabe na rotina e se sustenta.",
    publicado: "2026-12-08",
    servico: "/gestao-de-redes-sociais-curitiba",
    mensagem: "Olá, vim pelo site do Studio Clareira, li o artigo sobre constância no Instagram e quero ajuda para manter o perfil ativo sem perder tempo.",
    corpo: [
      {
        tipo: "p",
        texto:
          "O padrão é conhecido. O perfil começa animado, com post todo dia, e na terceira semana a rotina do negócio engole o tempo. Passa um mês sem publicar, bate a culpa, vem uma rodada de posts, e o ciclo recomeça. Quem vive isso costuma achar que falta disciplina. Na maioria das vezes, falta um sistema que caiba na vida real.",
      },
      { tipo: "h2", texto: "Constância é ritmo possível, não volume" },
      {
        tipo: "p",
        texto:
          "A primeira armadilha é confundir constância com quantidade. Constância é publicar num ritmo que você consegue repetir por meses sem esgotar ninguém. Um perfil que publica pouco, sempre no mesmo compasso, passa mais confiança do que outro que publica muito durante duas semanas e some.",
      },
      {
        tipo: "p",
        texto:
          "Por isso o ritmo certo não vem de uma regra copiada da internet. Ele vem da sua agenda. Pergunte: quantos posts eu consigo entregar numa semana ruim, daquelas com cliente reclamando e fornecedor atrasado? Esse número, e não o da semana boa, é o seu ritmo.",
      },
      { tipo: "h2", texto: "Onde o tempo realmente vai" },
      {
        tipo: "p",
        texto:
          "Quando alguém diz que não tem tempo para postar, o tempo do post em si raramente é o problema. O que consome a energia é o que vem antes e em volta:",
      },
      {
        tipo: "lista",
        itens: [
          "decidir o assunto no dia, olhando para a tela em branco;",
          "procurar a foto certa no meio de centenas no celular;",
          "escrever a legenda com a cabeça ainda no atendimento;",
          "refazer porque a ideia não ficou boa, já na hora de publicar.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Cada uma dessas tarefas é pequena. Juntas, e feitas a cada publicação, viram o motivo pelo qual o perfil para. A solução está em tirar essas decisões do dia do post e tomá-las em outro momento, com calma, quando ninguém está esperando uma resposta sua.",
      },
      { tipo: "h2", texto: "Produzir em lote, publicar aos poucos" },
      {
        tipo: "p",
        texto:
          "Produzir em lote quer dizer reservar um momento fixo para criar vários posts de uma vez e deixá-los prontos para sair ao longo das semanas. A lógica é a mesma de quem cozinha para a semana: uma tarde de preparo evita a correria de todo fim de dia.",
      },
      {
        tipo: "p",
        texto:
          "Pense numa clínica odontológica com um perfil pequeno. Em vez de pensar em um post por dia, a recepcionista e o dentista separam um bloco da agenda, sempre no mesmo dia, para fotografar o consultório, gravar a resposta a duas ou três dúvidas comuns de pacientes e escrever as legendas. Os posts ficam prontos antes da semana começar. O dia a dia do consultório não interrompe a produção, e a produção não atrapalha o dia a dia.",
      },
      { tipo: "h3", texto: "O que faz o lote funcionar" },
      {
        tipo: "lista",
        itens: [
          "Um bloco na agenda, com dia e hora marcados, tratado como compromisso com cliente.",
          "As ideias já anotadas antes do bloco, para não gastar o tempo escolhendo assunto.",
          "Poucos formatos repetidos. Dois ou três modelos de post que você já sabe fazer rendem mais do que cinco formatos que você inventa a cada vez.",
          "Fotos e vídeos do negócio reunidos numa pasta, separados por assunto.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Se mais de uma pessoa cuida do perfil, defina quem escolhe o assunto, quem fotografa, quem escreve e quem publica. Quando todo mundo ajuda e ninguém é responsável, o perfil para na primeira semana corrida. Uma pessoa com o papel de fechar o lote, mesmo que os outros colaborem, resolve boa parte disso.",
      },
      { tipo: "h2", texto: "Uma reserva para a semana que dá errado" },
      {
        tipo: "p",
        texto:
          "Toda rotina tem semana que desanda. Quem mantém o perfil vivo nessas semanas não é o mais disciplinado. É quem tem posts de reserva: conteúdos que continuam valendo em qualquer data, como uma explicação sobre o seu serviço, a apresentação da equipe ou a resposta a uma dúvida frequente. Eles não envelhecem e salvam o ritmo quando o lote atrasa.",
      },
      {
        tipo: "p",
        texto:
          "Guarde alguns prontos e só use quando precisar. Quando o lote voltar ao normal, reponha a reserva.",
      },
      { tipo: "h2", texto: "Diminuir também é uma decisão" },
      {
        tipo: "p",
        texto:
          "Se mesmo com lote e reserva o ritmo não se sustenta, o plano está grande demais para a sua realidade. Reduzir os formatos, espaçar mais as publicações ou concentrar o esforço em uma rede só não é desistir. É ajustar o plano ao tamanho da equipe.",
      },
      {
        tipo: "p",
        texto:
          "O que prejudica o perfil não é publicar pouco. É sumir sem aviso e voltar sem direção. Quem olha o seu perfil para decidir se vai chamar não conta quantos posts você fez no mês. Ele vê se há sinal de que o negócio está funcionando e se o que você publica faz sentido junto.",
      },
      { tipo: "h2", texto: "Quando passar essa parte para outra pessoa" },
      {
        tipo: "p",
        texto:
          "Há um ponto em que organizar a produção não basta, porque o gargalo é o próprio tempo de quem toca o negócio. Nesse caso, a saída é dividir o trabalho. O Studio Clareira assume o planejamento e a produção contínua: [a agência faz a gestão de redes sociais em Curitiba](/gestao-de-redes-sociais-curitiba) para o perfil não parar quando falta tempo, e você continua cuidando do negócio.",
      },
      {
        tipo: "p",
        texto:
          "Mesmo com ajuda externa, o que faz o perfil render é o que só você sabe: o que os clientes perguntam, o que mudou no serviço, o que aconteceu esta semana. A constância fica por conta de um sistema. O conteúdo continua vindo de quem conhece o negócio por dentro.",
      },
    ],
  },
  {
    slug: "perfil-tem-visita-mas-ninguem-chama",
    titulo: "Seu perfil tem visita, mas ninguém chama? O que está faltando",
    tituloSeo: "Perfil com visita e ninguém chama? | Studio Clareira",
    descricao:
      "O perfil recebe visita e ninguém manda mensagem? Veja o que falta entre ver e chamar: bio, link, próximo passo claro e uma página que explique a oferta.",
    resumo:
      "Gente vê o perfil, mas pouca gente chama. Veja o que costuma faltar entre ver e chamar, e como uma página própria ajuda a fechar essa distância.",
    publicado: "2026-12-08",
    servico: "/criacao-de-landing-page",
    mensagem: "Olá, vim pelo site do Studio Clareira, li o artigo sobre perfil com visita e sem mensagem e quero conversar sobre uma landing page para o meu negócio.",
    corpo: [
      {
        tipo: "p",
        texto:
          "Você abre as estatísticas e vê que gente visita o perfil. Os stories são vistos, os posts recebem curtida. Mas o WhatsApp fica quieto. A tentação é concluir que falta alcance ou que o conteúdo precisa ser melhor. Muitas vezes o problema está num ponto anterior: o perfil mostra a marca, mas não diz o que fazer em seguida.",
      },
      { tipo: "h2", texto: "Ver e chamar são dois passos diferentes" },
      {
        tipo: "p",
        texto:
          "Quem visita o perfil de um negócio está tentando responder algumas perguntas rápidas. O que essa empresa faz? É para alguém como eu? Funciona onde eu moro? Como eu falo com ela? Se alguma dessas respostas demora ou não aparece, a pessoa não chama. Ela também não reclama. Só sai e volta ao que estava fazendo.",
      },
      {
        tipo: "p",
        texto:
          "Por isso um perfil bonito e bem cuidado pode vender pouco. Beleza chama atenção. Clareza leva à mensagem. Os dois trabalham juntos, mas o segundo costuma ficar para depois.",
      },
      { tipo: "h2", texto: "Onde a visita costuma se perder" },
      { tipo: "h3", texto: "A bio não diz o que você faz" },
      {
        tipo: "p",
        texto:
          "A bio tem poucos caracteres e muita gente os gasta com frases de efeito. Uma bio que cumpre seu papel responde, de forma direta, o que o negócio faz, para quem e onde. “Marmitas fitness, entrega em Curitiba” diz mais do que qualquer frase sobre paixão por comida.",
      },
      { tipo: "h3", texto: "O link da bio leva a lugar nenhum" },
      {
        tipo: "p",
        texto:
          "Há perfis cujo link abre a página inicial de um site genérico, um catálogo desatualizado ou uma lista com dez links sem hierarquia. A pessoa que clicou já decidiu dar um passo. Se o próximo passo é confuso, ela desiste. O link da bio deveria levar ao lugar onde a conversa começa, não a um arquivo.",
      },
      { tipo: "h3", texto: "Não existe um próximo passo claro" },
      {
        tipo: "p",
        texto:
          "Muitos posts terminam sem pedir nada. Quem lê gosta, pensa que vai chamar depois e esquece. Uma chamada simples ao final, como “chame no WhatsApp para pedir orçamento”, tira a decisão do campo do talvez. Não precisa ser insistente. Precisa existir.",
      },
      { tipo: "h3", texto: "O perfil mostra a marca, mas não a oferta" },
      {
        tipo: "p",
        texto:
          "Posts de bastidor, datas e frases deixam o perfil simpático. Para quem está decidindo contratar, falta ver o que exatamente você vende, como funciona e o que a pessoa recebe. Se essa informação está só na sua cabeça ou nas respostas que você dá no privado, ela não ajuda quem ainda não chamou.",
      },
      { tipo: "h3", texto: "Chamar dá trabalho" },
      {
        tipo: "p",
        texto:
          "Se a pessoa precisa copiar um número, abrir outro aplicativo e escrever uma mensagem do zero, parte dela desiste no caminho. Um botão que já abre a conversa com a mensagem pronta tira esse atrito. Quanto menos esforço entre a vontade de perguntar e a mensagem enviada, mais conversas começam.",
      },
      { tipo: "h2", texto: "Um teste de poucos segundos" },
      {
        tipo: "p",
        texto:
          "Peça a alguém que nunca viu o seu perfil, de preferência uma pessoa do perfil de cliente que você atende, para abri-lo e falar em voz alta, sem pensar muito:",
      },
      {
        tipo: "lista",
        itens: [
          "o que você acha que essa empresa vende;",
          "para quem ela vende;",
          "o que você faria para contratar.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Se a pessoa hesita em qualquer uma das três, você achou o ponto onde as visitas se perdem. É mais útil do que qualquer número de painel, porque mostra a causa e não só o sintoma. Repita com duas ou três pessoas diferentes. Quando todas travam no mesmo ponto, o ajuste é claro e não depende de achismo.",
      },
      { tipo: "h2", texto: "O que uma página própria resolve" },
      {
        tipo: "p",
        texto:
          "O Instagram é bom para ser encontrado e lembrado. Ele é limitado para explicar. Uma landing page é uma página criada para um único objetivo: explicar a oferta e levar a pessoa a chamar. Ela é o lugar para onde apontam a bio, os anúncios e os links que você manda.",
      },
      {
        tipo: "p",
        texto:
          "Pense num fotógrafo de casamentos com um perfil bonito. Quem visita vê fotos, gosta e fica sem saber como funciona a contratação, que tipo de casamento ele atende e como pedir uma data. Uma página curta que explique esses pontos e termine num botão de WhatsApp transforma a curiosidade em conversa. O perfil faz a pessoa gostar. A página faz a pessoa chamar.",
      },
      { tipo: "h2", texto: "Por onde começar" },
      {
        tipo: "p",
        texto:
          "Você não precisa mudar tudo de uma vez. Uma ordem razoável é revisar a bio, escrever uma chamada clara ao final dos posts que importam e garantir que o link da bio leve a um lugar que fale do seu negócio, não de um catálogo antigo. Depois de cada ajuste, repita o teste com outra pessoa. Mudar uma coisa por vez mostra o que realmente fez diferença.",
      },
      {
        tipo: "p",
        texto:
          "Se depois disso as pessoas ainda perguntam o básico no privado, é sinal de que a oferta precisa de um espaço próprio. O Studio Clareira trabalha justamente nessa ponte: [a agência cria a landing page](/criacao-de-landing-page) com estrutura, texto e design no visual da sua marca, para a visita virar conversa.",
      },
      {
        tipo: "p",
        texto:
          "Visita sem conversa é vitrine sem porta. A boa notícia é que a porta quase sempre pode ser aberta com ajustes simples, feitos na ordem certa.",
      },
    ],
  },
  {
    slug: "landing-page-ou-site",
    titulo: "Landing page ou site: qual a diferença e qual faz sentido para o seu negócio",
    tituloSeo: "Landing page ou site: qual escolher | Studio Clareira",
    descricao:
      "Landing page ou site? Entenda a diferença entre os dois, para que serve cada um e como decidir qual faz sentido para o seu negócio local neste momento.",
    resumo:
      "Os dois ficam na internet e os dois têm botão de contato, mas fazem trabalhos diferentes. Veja a diferença e como decidir qual faz sentido agora.",
    publicado: "2026-12-08",
    servico: "/criacao-de-landing-page",
    mensagem: "Olá, vim pelo site do Studio Clareira, li o artigo sobre landing page ou site e quero conversar sobre qual faz sentido para o meu negócio.",
    corpo: [
      {
        tipo: "p",
        texto:
          "Quando um negócio decide ter presença na internet fora das redes sociais, aparece uma dúvida: fazer um site completo ou uma landing page? Os dois são páginas na web e os dois podem ter um botão de contato. Mas foram pensados para trabalhos diferentes, e escolher o errado custa tempo e dinheiro.",
      },
      { tipo: "h2", texto: "O que é cada um" },
      {
        tipo: "p",
        texto:
          "Um site é um conjunto de páginas ligadas entre si: início, quem somos, serviços, contato, às vezes blog ou catálogo. A pessoa chega e escolhe por onde navegar. Ele funciona como o endereço oficial da empresa, onde cada visitante procura o que lhe interessa.",
      },
      {
        tipo: "p",
        texto:
          "Uma landing page é uma página só, criada para um objetivo só. Todo o conteúdo conduz a uma ação, como pedir orçamento, agendar uma conversa ou chamar no WhatsApp. Não tem menu cheio de caminhos, porque cada caminho a mais é uma chance de a pessoa sair sem agir.",
      },
      {
        tipo: "p",
        texto:
          "A diferença central, portanto, não é o tamanho. É a intenção. O site apresenta a empresa inteira. A landing page leva uma pessoa, que chegou com uma dúvida específica, até uma decisão.",
      },
      { tipo: "h2", texto: "Quando a landing page faz mais sentido" },
      {
        tipo: "lista",
        itens: [
          "Você tem um serviço principal e quer que as pessoas o contratem. Uma dedetizadora, um eletricista ou um fotógrafo de eventos, por exemplo, vendem uma coisa que a pessoa busca com urgência ou com um motivo claro.",
          "Você divulga por link na bio, mensagem ou anúncio. Quem clica já tem uma pergunta, e a página precisa responder a ela sem desvios.",
          "Você está começando e ainda não tem conteúdo para um site inteiro. Uma página bem feita é melhor do que cinco páginas com texto frouxo.",
          "Você quer medir o que funciona. Com um objetivo só, fica mais fácil saber se a página está fazendo o seu trabalho.",
        ],
      },
      { tipo: "h2", texto: "Quando o site faz mais sentido" },
      {
        tipo: "lista",
        itens: [
          "Você tem muitos produtos ou serviços e a pessoa precisa navegar para encontrar o que quer, como uma loja com catálogo ou uma clínica com várias especialidades.",
          "Seu público pesquisa por vários assuntos e você quer aparecer para cada um deles, com uma página para cada tema.",
          "A empresa precisa de um espaço institucional, com histórico, equipe e informações que passem credibilidade para clientes maiores ou parceiros.",
          "Você pretende publicar conteúdo com regularidade e organizar tudo num só endereço.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Note que os dois grupos se parecem com situações reais, e muitos negócios estão nos dois. Um salão pode ter um site com todos os serviços e, ao mesmo tempo, uma landing page para a campanha de um tratamento específico.",
      },
      { tipo: "h2", texto: "Um exemplo para comparar" },
      {
        tipo: "p",
        texto:
          "Imagine uma pessoa que precisa de um encanador no fim da tarde. Ela abre o Instagram de um profissional que alguém indicou, vê que o trabalho é sério e clica no link. Se o link leva a um site com dez menus, ela precisa descobrir onde está o contato. Se leva a uma página curta que diz o que ele faz, em que regiões atende e traz um botão de WhatsApp, ela chama.",
      },
      {
        tipo: "p",
        texto:
          "Agora imagine uma escola de idiomas com vários cursos, níveis e horários. Uma página única ficaria sobrecarregada. Ali faz sentido ter um site, com uma página para cada curso, e usar landing pages só para campanhas pontuais.",
      },
      { tipo: "h2", texto: "Dá para começar por uma e crescer" },
      {
        tipo: "p",
        texto:
          "A escolha não precisa ser definitiva. Muitos negócios locais começam por uma landing page, porque ela é mais simples de produzir, e depois ampliam para um site quando surge o material e a necessidade. O contrário também acontece: um site completo que ganha uma landing page para uma oferta específica.",
      },
      {
        tipo: "p",
        texto:
          "O erro mais comum é fazer um site grande demais, cheio de páginas pela metade, só porque “empresa séria tem site”. Um site com texto genérico e páginas sem conteúdo passa menos confiança do que uma página enxuta e bem escrita.",
      },
      { tipo: "h2", texto: "Perguntas para decidir" },
      {
        tipo: "lista",
        itens: [
          "O que eu quero que a pessoa faça ao chegar: chamar, agendar, comprar, conhecer a empresa?",
          "De onde ela vem: de um anúncio, do Instagram, de uma busca ou de uma indicação?",
          "Quantas coisas diferentes eu vendo e quanto a pessoa precisa explorar para escolher?",
          "Eu consigo manter várias páginas atualizadas, ou uma só já resolve?",
        ],
      },
      {
        tipo: "p",
        texto:
          "Se as respostas apontam para um objetivo único e para pessoas que chegam já com uma intenção, a landing page tende a ser o caminho mais direto. Se apontam para muita variedade e para a necessidade de ser encontrado por vários assuntos, o site faz mais sentido.",
      },
      { tipo: "h2", texto: "Como a agência ajuda a decidir" },
      {
        tipo: "p",
        texto:
          "O Studio Clareira começa a conversa pela pergunta de qual é o objetivo e só depois fala em formato. Quando a resposta é uma página que explique a oferta e leve a pessoa a chamar, [a agência cria a landing page](/criacao-de-landing-page) com estrutura, texto e design próprios, no visual da sua marca, já pensada para o celular e com o botão de WhatsApp no lugar certo.",
      },
      {
        tipo: "p",
        texto:
          "Se o seu caso pede um site completo, a conversa também serve para organizar o que precisa existir antes de construí-lo. Decidir bem o formato evita pagar duas vezes pelo mesmo trabalho.",
      },
    ],
  },
  {
    slug: "identidade-visual-o-que-inclui",
    titulo: "O que é identidade visual e o que vem além do logo",
    tituloSeo: "O que é identidade visual além do logo | Studio Clareira",
    descricao:
      "Identidade visual é mais do que um logo. Entenda o que inclui, como paleta, tipografia e manual de marca, e por que ela facilita criar posts e peças.",
    resumo:
      "Logo é uma peça da identidade visual, não ela inteira. Veja o que mais entra e por que ter regras claras deixa o trabalho criativo mais fácil.",
    publicado: "2026-12-08",
    servico: "/identidade-visual-curitiba",
    mensagem: "Olá, vim pelo site do Studio Clareira, li o artigo sobre identidade visual e quero conversar sobre a identidade da minha marca.",
    corpo: [
      {
        tipo: "p",
        texto:
          "Quando alguém diz que quer “fazer a identidade visual” do negócio, quase sempre está falando do logo. Faz sentido: o logo é a parte mais visível. Só que ele é uma peça de um conjunto. Um negócio com logo e sem identidade visual costuma ter o mesmo sintoma: cada material parece ter vindo de uma empresa diferente.",
      },
      { tipo: "h2", texto: "O que é identidade visual" },
      {
        tipo: "p",
        texto:
          "Identidade visual é o conjunto de elementos e regras que faz uma marca ser reconhecida sem precisar de legenda. É o que permite que alguém veja uma embalagem, um post ou uma fachada e perceba, antes de ler o nome, de quem é.",
      },
      {
        tipo: "p",
        texto:
          "A palavra importante é conjunto. Um elemento isolado pode ser bonito. Reconhecimento vem da repetição coerente de vários elementos, aplicados do mesmo jeito em todo lugar onde a marca aparece.",
      },
      { tipo: "h2", texto: "O que entra além do logo" },
      { tipo: "h3", texto: "Símbolo e logotipo" },
      {
        tipo: "p",
        texto:
          "O símbolo é a imagem da marca e o logotipo é o nome desenhado com tipografia própria. Muitas marcas usam os dois juntos, em versões diferentes: horizontal, vertical, só o símbolo. Uma versão para cada situação evita que o logo seja espremido onde não cabe.",
      },
      { tipo: "h3", texto: "Paleta de cores" },
      {
        tipo: "p",
        texto:
          "As cores da marca, com a função de cada uma: qual é a principal, qual dá apoio, qual serve de fundo e qual aparece só nos destaques. Sem essa hierarquia, cada pessoa que cria uma peça escolhe as cores do seu jeito.",
      },
      { tipo: "h3", texto: "Tipografia" },
      {
        tipo: "p",
        texto:
          "As fontes para títulos e para texto corrido. Parece um detalhe, mas a letra comunica tom: séria, próxima, firme, delicada. Definir poucas fontes e usá-las sempre é uma das formas mais baratas de deixar uma marca coerente.",
      },
      { tipo: "h3", texto: "Elementos de apoio" },
      {
        tipo: "p",
        texto:
          "Formas, padrões, ícones e estilo de imagem que acompanham a marca. É o que dá repertório visual para criar peças sem recorrer ao que todo mundo usa.",
      },
      { tipo: "h3", texto: "Manual de marca e aplicações" },
      {
        tipo: "p",
        texto:
          "O manual registra as regras: como usar o logo, o que não fazer, quais cores combinam, qual tipografia vai onde. E as aplicações mostram a identidade em uso: cartão, redes sociais, papelaria, embalagem, sinalização. É o que transforma a identidade de ideia em ferramenta de trabalho.",
      },
      { tipo: "h2", texto: "Identidade nasce antes do desenho" },
      {
        tipo: "p",
        texto:
          "Uma identidade visual boa não começa pelo desenho. Começa por perguntas: quem é a marca, para quem ela fala, o que a diferencia e como quer ser percebida. O desenho é a resposta visual a essas perguntas.",
      },
      {
        tipo: "p",
        texto:
          "Por isso uma identidade copiada de um concorrente, ou montada a partir de modelos prontos, tende a ficar genérica. Ela pode até ser limpa e correta, mas não diz nada de específico sobre o negócio. Quem vê não guarda.",
      },
      { tipo: "h2", texto: "Identidade não é coisa só de empresa grande" },
      {
        tipo: "p",
        texto:
          "Existe a impressão de que identidade visual é assunto de grande empresa. Num negócio local acontece o oposto. O cliente costuma conhecer a marca por poucos pontos de contato, como o perfil, a fachada e a embalagem, e cada um deles precisa dizer a mesma coisa. Uma padaria de bairro com avental, sacola e perfil coerentes é lembrada. Uma com três visuais diferentes parece três negócios.",
      },
      { tipo: "h2", texto: "Por que ter regras deixa a criação mais fácil" },
      {
        tipo: "p",
        texto:
          "Existe a ideia de que regras limitam a criatividade. Na prática, acontece o contrário. Quem cria posts para um perfil sem identidade começa sempre do zero: que cor usar, que fonte, que estilo de foto. Cada decisão pesa e o resultado muda de um post para o outro.",
      },
      {
        tipo: "p",
        texto:
          "Com uma identidade definida, essas perguntas já têm resposta. Sobra energia para decidir o que dizer. É por isso que uma das queixas mais comuns, a de faltar criatividade para criar, muitas vezes se resolve na base: a criatividade nasce da marca. Quando a marca está clara, o post passa a ser variação de algo conhecido, e não invenção a cada vez.",
      },
      { tipo: "h2", texto: "Sinais de que a identidade precisa de atenção" },
      {
        tipo: "lista",
        itens: [
          "Os posts do perfil parecem feitos por pessoas diferentes.",
          "O logo não funciona em tamanho pequeno, como na foto do perfil, ou perde a legibilidade em fundos coloridos.",
          "Você usa cores e fontes diferentes no cartão, no perfil e nos materiais impressos.",
          "Cada pessoa que cria uma peça pergunta qual é a cor ou a fonte certa, e ninguém sabe responder.",
          "O visual do negócio parece com o de vários concorrentes e você não sabe dizer o que o diferencia.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Um ou dois desses sinais já indicam que vale revisar. Não significa jogar fora o que existe. Em muitos casos, parte do que há serve de ponto de partida.",
      },
      { tipo: "h2", texto: "Como a agência trabalha a identidade" },
      {
        tipo: "p",
        texto:
          "Na Studio Clareira, o método é compreender, planejar e construir, nessa ordem. Primeiro a agência entende a marca e o cenário em que ela está. Depois define a direção. Só então desenha. [A agência cria a identidade visual em Curitiba](/identidade-visual-curitiba) com símbolo, logotipo, paleta, tipografia, manual de marca e aplicações, para que a marca seja reconhecida em qualquer lugar onde aparecer.",
      },
      {
        tipo: "p",
        texto:
          "Se o seu negócio já tem uma identidade, a conversa pode começar pelo que funciona e pelo que precisa ser ajustado. Nem toda marca precisa recomeçar do zero. Toda marca precisa de regras que as pessoas consigam seguir.",
      },
    ],
  },
];
