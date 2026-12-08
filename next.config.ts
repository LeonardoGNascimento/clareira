import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera .next/standalone (server.js + só os node_modules usados) para a imagem Docker.
  output: "standalone",
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Agrupa o CSS por custo (bytes x requisições) em vez de fundir o que der: com o padrão, o CSS da página de
    // redes sociais (com os recortes dela) ia num bloco compartilhado que carregava em todas as páginas.
    cssChunking: "graph",
  },
  images: {
    // WebP (padrão): a doc do Next ainda recomenda WebP; AVIF codifica ~50% mais devagar e o cache de imagens
    // some a cada deploy (container novo), então o 1º visitante pagaria a codificação.
    formats: ["image/webp"],
    // 70 para foto sem texto (lobo, mockups); 75 (padrão) para os posts, que têm texto.
    qualities: [70, 75],
    // Degraus a mais no srcset: sem 480/560 uma foto de ~420px caía no arquivo de 640 (1,5x); sem 1440 o tablet
    // em 2x pulava de 1200 para 1920.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480, 560],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
    // O navegador guarda cada foto otimizada por 31 dias (antes: 4 h). Trocou o conteúdo de uma foto em public/?
    // Troque também o nome do arquivo, senão quem já visitou continua vendo a antiga até o cache vencer.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    // Links das direções antigas que já circularam: tudo cai na página única.
    return [
      { source: "/m/:direcao*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
