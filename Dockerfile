# syntax=docker/dockerfile:1

# Studio Clareira: imagem de produção (Next.js standalone).
# Build:  docker build --build-arg SITE_URL=https://seu-dominio -t clareira .
# Run:    docker run -p 3000:3000 clareira

ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

FROM node:${NODE_VERSION} AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Domínio público (canonical, Open Graph, robots, sitemap, JSON-LD). Entra no BUILD:
#   docker build --build-arg SITE_URL=https://seu-dominio .
#   Dokploy: Environment > Build-time Arguments > SITE_URL=https://seu-dominio
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
# A Poppins vem do Google Fonts no build (next/font/google): o build precisa de internet.
RUN npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ARG SITE_URL
ENV SITE_URL=${SITE_URL} \
    NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null || exit 1

CMD ["node", "server.js"]
