# =========================================================================
# AV. ELA KIZIL HUKUK BUROSU - DOKPLOY PRODUCTION DOCKERFILE
# Multi-stage Bun builder -> Stateless Nginx Alpine with Clean URLs
# Dual-port support (80 and 3000 for Dokploy default routing)
# =========================================================================

FROM oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY . .
RUN bun run build

FROM nginx:alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
