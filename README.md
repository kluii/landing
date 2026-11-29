# Klui — landing, docs and blog

One Next.js app serving:

- the marketing site (landing pages, changelog, blog) — content edited in Payload at `/admin`
- the documentation at `/docs` — Markdown/MDX in `content/docs`, rendered by Fumadocs

## Stack

- Next.js 16 (App Router) + React 19
- Payload 3 (admin panel, REST/GraphQL API, Postgres)
- Fumadocs 16 (docs UI, search, versioned directories)
- Tailwind 4 for the docs subtree only
- Node 24 (`.nvmrc`/`engines`), npm

## Local development

```sh
cp .env.example .env        # then set POSTGRES_PASSWORD, PAYLOAD_SECRET, DATABASE_URL
npm ci
docker compose up -d db     # Postgres only
npm run dev                 # http://localhost:3000 — /admin and /docs
```

First run: open `/admin` and create the first admin user.

## Production

```sh
docker compose up -d --build
```

The container applies Payload migrations (`payload migrate`) before serving.

## Where things live

| Path | Role |
| --- | --- |
| `src/app/(payload)` | Payload admin panel, REST and GraphQL routes |
| `src/app/(frontend)` | Public site pages |
| `src/app/(docs)` | Fumadocs docs route (`/docs`) |
| `src/collections` | Payload collections (Users, Media, blog posts next) |
| `content/docs` | Documentation as Markdown/MDX, versioned by folder |
| `docker-compose.yml` | Postgres + web |
