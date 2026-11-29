# Klui landing — Payload CMS + Next.js
# Multi-stage build on Node 24 (Payload requires ^24.22.3 in this repo).
# The runner keeps node_modules and the app source on purpose: Payload's CLI
# (`payload migrate`) has to run at boot, and Next's standalone output cannot
# run it. The image is therefore a little larger than a static site.

FROM node:24.22.3-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json .npmrc* ./
RUN npm ci

FROM base AS builder
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json
COPY --from=builder /app/postcss.config.mjs ./postcss.config.mjs
COPY --from=builder /app/src ./src
COPY --from=builder /app/content ./content
COPY --from=builder /app/public ./public
COPY --from=builder /app/docker ./docker

RUN mkdir -p /app/media && chown -R nextjs:nodejs /app/.next /app/media

USER nextjs
EXPOSE 3000
CMD ["sh", "/app/docker/entrypoint.sh"]
