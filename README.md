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
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db   # Postgres on 127.0.0.1:5432
npm run dev                 # http://localhost:3000 — /admin and /docs
```

First run: open `/admin` and create the first admin user. Payload seeds the home page, the
self-hosted page, two blog posts and the site settings when the `pages` collection is empty, so the
site is never blank on a fresh database. Edit or delete that content in `/admin`; seeding only runs
again if every page has been removed.

## Editing the site

- **Pages** (`/admin/collections/pages`): every marketing page. `home` renders at `/`, `selfhosted`
  at `/selfhosted`. Each page is a stack of blocks — hero, feature split, feature grid, steps, FAQ,
  CTA, rich text — with its own meta title, description, social image and no-index switch.
- **Blog posts** (`/admin/collections/posts`): `/blog` and `/blog/<slug>`. The list is sorted by
  `publishedAt`.
- **Site settings** (`/admin/globals/site-settings`): navigation, footer columns, the cloud and GitHub
  URLs, the blog index heading, and the default share card.
- **Media** (`/admin/collections/media`): uploads for covers, social images and page visuals.

Pages are rendered on demand, so an edit is live on the next request.

## Production

```sh
docker compose up -d --build
```

The container applies Payload migrations (`payload migrate`) before serving.

## Where things live

| Path | Role |
| --- | --- |
| `src/app/(payload)` | Payload admin panel, REST and GraphQL routes |
| `src/app/(frontend)` | Marketing pages, blog and their layout |
| `src/app/(frontend)/styles.css` | Site design system (tokens, layout, components) |
| `src/app/(docs)` | Fumadocs docs route (`/docs`) |
| `src/collections` | Payload collections (Pages, Posts, Media, Users) |
| `src/globals` | Site settings global |
| `src/blocks` | Page block schema shared by the admin and the frontend |
| `src/components/site` | Frontend sections, header, footer, SEO and product visuals |
| `content/docs` | Documentation as Markdown/MDX, versioned by folder |
| `docker-compose.yml` | Postgres + web |
