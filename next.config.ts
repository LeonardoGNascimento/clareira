import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera .next/standalone (server.js + só os node_modules usados) para a imagem Docker.
  output: "standalone",
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Links das direções antigas que já circularam: tudo cai na página única.
    return [
      { source: "/m/:direcao*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
