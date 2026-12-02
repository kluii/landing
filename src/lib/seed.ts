import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

type TextNode = {
  type: 'text'
  text: string
  detail: number
  format: number
  mode: 'normal'
  style: string
  version: number
}

const text = (value: string): TextNode => ({
  type: 'text',
  text: value,
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  version: 1,
})

const richText = (children: unknown[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children,
  },
})

const paragraph = (value: string) => ({
  type: 'paragraph',
  version: 1,
  children: [text(value)],
})

const heading = (value: string) => ({
  type: 'heading',
  tag: 'h2',
  version: 1,
  children: [text(value)],
})

const bullets = (items: string[]) => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  version: 1,
  children: items.map((item, index) => ({
    type: 'listitem',
    value: index + 1,
    version: 1,
    children: [text(item)],
  })),
})

const homeLayout = [
  {
    blockType: 'hero',
    heading: 'A kanban board for everyday team work.',
    lead: 'Organize projects into clear columns, assign cards to teammates, and keep checklists, files, and deadlines together on Klui Cloud.',
    actions: [
      { label: 'Open Klui Cloud', href: 'https://app.klui.fr', style: 'primary' },
      { label: 'Self-host Klui', href: '/selfhosted', style: 'ghost' },
    ],
    note: 'Start free in your browser at app.klui.fr',
    showcase: {
      type: 'screenshot',
    },
  },
  {
    blockType: 'featureSplit',
    heading: 'Bring your Trello boards in two minutes',
    body: 'Keep the workflow your team already knows without rebuilding boards by hand. Export a board from Trello, upload it to Klui, and pick up right where you left off.',
    bullets: [
      { text: 'Columns and cards keep their exact order' },
      { text: 'Labels, due dates, and checklists stay on every card' },
      { text: 'Invite teammates by link or email when the board is ready' },
    ],
    action: { label: 'Open Klui Cloud', href: 'https://app.klui.fr' },
    visual: {
      type: 'list',
      listHeadLeft: 'Included from Trello',
      listHeadRight: 'Import',
      items: [
        { label: 'Boards and columns', meta: 'Kept in order' },
        { label: 'Cards and descriptions', meta: 'Imported' },
        { label: 'Checklists and due dates', meta: 'Preserved' },
        { label: 'Color labels and tags', meta: 'Mapped' },
        { label: 'Board access and roles', meta: 'Per board' },
      ],
    },
    reverse: false,
  },
  {
    blockType: 'featureGrid',
    heading: 'Everything your team needs on the board',
    lead: 'Klui keeps the interface clear so anyone on the team can open a board, update a card, and find what matters in seconds.',
    items: [
      {
        icon: 'board',
        title: 'Boards and columns',
        body: 'Drag cards between lists, reorder priorities in place, and organize work by project or team.',
      },
      {
        icon: 'card',
        title: 'Cards with context',
        body: 'Keep descriptions, checklists, file attachments, due dates, and comments together on each task.',
      },
      {
        icon: 'bolt',
        title: 'Live team updates',
        body: 'See card moves and comments appear as teammates work, without refreshing the page.',
      },
      {
        icon: 'lock',
        title: 'Clear board permissions',
        body: 'Control who can view, comment, or edit each board, or share a read-only link with guests.',
      },
    ],
  },
  {
    blockType: 'faq',
    heading: 'Common questions',
    lead: 'Answers about Klui Cloud, importing boards, and team access.',
    items: [
      {
        question: 'How do I start using Klui Cloud?',
        answer:
          'Open app.klui.fr, create an account, and start your first board in your browser. Nothing needs to be installed on your computer.',
      },
      {
        question: 'Can I import my boards from Trello?',
        answer:
          'Yes. Export any Trello board as JSON and import it into Klui. Your columns, cards, checklists, labels, and due dates come across together.',
      },
      {
        question: 'Who can see the boards I create?',
        answer:
          'Boards stay private to the people you invite by default. You can assign owner, editor, or viewer roles per board, or create a view-only link for clients.',
      },
      {
        question: 'Can our team move to a self-hosted server later?',
        answer:
          'Yes. Klui is open source and uses the same data format on Klui Cloud and self-hosted installations, so you can export your boards and move whenever you choose.',
      },
    ],
  },
  {
    blockType: 'cta',
    heading: 'Start your next board on Klui Cloud',
    body: 'Create a workspace at app.klui.fr in under a minute, or read about our self-hosted edition if your team runs its own servers.',
    actions: [
      { label: 'Open Klui Cloud', href: 'https://app.klui.fr', style: 'primary' },
      { label: 'Self-hosting guide', href: '/selfhosted', style: 'ghost' },
    ],
    note: 'klui.fr · Hosted at app.klui.fr',
  },
]

const selfHostedLayout = [
  {
    blockType: 'hero',
    eyebrow: 'Self-hosted · AGPL-3.0',
    heading: 'Self-host Klui on your own server.',
    lead: 'Deploy Klui as one Next.js application and one PostgreSQL database. Run it on a VPS, a home server, or your own cluster with full parity with Klui Cloud.',
    actions: [
      { label: 'Read the install guide', href: '/docs', style: 'primary' },
      { label: 'View source', href: 'https://github.com/klui/klui', style: 'ghost' },
    ],
    command: 'git clone https://github.com/klui/klui.git && cd klui',
    note: 'AGPL-3.0 · PostgreSQL 15+ · Node 24',
    showcase: {
      type: 'terminal',
      caption: 'docker compose up',
      terminalLabel: 'docker-compose.yml',
      terminalCode:
        'services:\n  web:\n    image: ghcr.io/klui/klui:latest\n    environment:\n      DATABASE_URL: postgres://klui:secret@db:5432/klui\n      PAYLOAD_SECRET: ${PAYLOAD_SECRET}\n    ports: ["3000:3000"]\n    depends_on: [db]\n  db:\n    image: postgres:17-alpine\n    volumes: ["pgdata:/var/lib/postgresql/data"]',
    },
  },
  {
    blockType: 'featureSplit',
    eyebrow: 'Architecture',
    heading: 'One application and one database',
    body: 'Klui runs as a standard Next.js server backed by PostgreSQL and optional object storage for attachments. Put it behind Caddy, Nginx, or Traefik using the rules you already maintain.',
    bullets: [
      { text: 'PostgreSQL 15 or newer for every board, card, and comment' },
      { text: 'Local disk or any S3-compatible bucket for uploaded files' },
      { text: 'TLS, SSO, and rate limits handled at your reverse proxy' },
    ],
    action: { label: 'Read the documentation', href: '/docs' },
    visual: {
      type: 'list',
      listHeadLeft: 'Component',
      listHeadRight: 'Requirement',
      items: [
        { label: 'Runtime', meta: 'Node 24 + Next.js' },
        { label: 'Database', meta: 'PostgreSQL 15+' },
        { label: 'Attachments', meta: 'Disk or S3' },
        { label: 'Authentication', meta: 'Email + OIDC' },
        { label: 'Upgrades', meta: 'Pull, build, migrate' },
      ],
    },
    reverse: false,
  },
  {
    blockType: 'steps',
    eyebrow: 'Install',
    heading: 'From clone to board in three steps.',
    lead: 'The compose file builds the app, applies migrations, and serves the board on port 3000.',
    items: [
      {
        title: 'Pull the stack',
        body: 'Clone the repository and copy the example environment file.',
        code: 'git clone https://github.com/klui/klui.git\ncd klui && cp .env.example .env',
      },
      {
        title: 'Set two secrets',
        body: 'Point Klui at PostgreSQL and give it a signing secret.',
        code: 'DATABASE_URL=postgres://klui:secret@db:5432/klui\nPAYLOAD_SECRET=<openssl rand -hex 32>',
      },
      {
        title: 'Start the containers',
        body: 'Compose builds the image, applies migrations, and starts the server.',
        code: 'docker compose up -d\nopen http://localhost:3000',
      },
    ],
  },
  {
    blockType: 'featureGrid',
    heading: 'Full parity with Klui Cloud',
    lead: 'Self-hosting runs the same codebase as app.klui.fr, with zero locked features or per-seat licensing.',
    items: [
      {
        icon: 'board',
        title: 'Complete board features',
        body: 'Every board view, checklist, and import tool ships in the open-source container image.',
      },
      {
        icon: 'lock',
        title: 'Your retention policy',
        body: 'Backups, retention schedules, and deletions stay inside your own PostgreSQL database.',
      },
      {
        icon: 'bolt',
        title: 'Upgrades on your schedule',
        body: 'Pin a release tag and upgrade when it fits your maintenance window.',
      },
      {
        icon: 'api',
        title: 'REST and GraphQL API',
        body: 'Automate board provisioning or connect internal scripts across every resource.',
      },
    ],
  },
  {
    blockType: 'faq',
    heading: 'Deployment questions',
    lead: 'Hardware sizing, upgrades, and authentication details for self-hosted instances.',
    items: [
      {
        question: 'How big a server do I need?',
        answer:
          'One vCPU and 1 GB of RAM runs a small team comfortably. PostgreSQL and the app fit on the same host, and you can separate the database later without code changes.',
      },
      {
        question: 'Does it work without Docker?',
        answer:
          'Yes. Build the Next.js app, run the database migrations, and start it with Node 24. The documentation covers plain Node deployments.',
      },
      {
        question: 'Can I put it behind OIDC or SSO?',
        answer:
          'Yes. OIDC providers are configured via environment variables and work alongside standard email sign-in.',
      },
      {
        question: 'How do upgrades and backups work?',
        answer:
          'Dump PostgreSQL before upgrading, pull the new tag, and restart. Forward migrations run automatically before the container accepts traffic.',
      },
    ],
  },
  {
    blockType: 'cta',
    heading: 'Deploy Klui on your infrastructure',
    body: 'Follow the installation guide in the docs or open Klui Cloud if you prefer a managed workspace.',
    actions: [
      { label: 'Read the install guide', href: '/docs', style: 'primary' },
      { label: 'Open Klui Cloud', href: 'https://app.klui.fr', style: 'ghost' },
    ],
    note: 'AGPL-3.0 · No telemetry',
  },
]

const releasePost = richText([
  paragraph(
    'Klui 2.0 is out. It is the first release we would run our own team on without a caveat, and most of the work is in the parts you do not see on the board.',
  ),
  heading('A smaller server'),
  paragraph(
    'Realtime used to need a second process for websockets. It is now handled by the application server, so a small deployment is one container and one database. Presence, card moves and comments still arrive without a refresh.',
  ),
  heading('What changed on the board'),
  bullets([
    'Cards open in a side panel, so the column keeps its place.',
    'Command palette searches cards, comments and attachments.',
    'Board roles are enforced by the API, not only the interface.',
    'Attachments can live on local disk or an S3-compatible bucket.',
    'The admin panel is Payload 3, with a real media library.',
  ]),
  heading('Upgrading'),
  paragraph(
    '2.0 includes a database migration and changes the attachment path. Take a backup, pull the new image and let the container apply the migration before it serves traffic. The upgrade notes list every step.',
  ),
  paragraph(
    'The cloud runs 2.0 today. Self-hosted images are on the same tag, and the compose file from 1.x still works with one added environment variable.',
  ),
])

const selfHostedPost = richText([
  paragraph(
    'Most kanban tools are a board on someone else’s server. That is a fine trade until the pricing page changes, the export is incomplete, or the board is the only copy of a quarter of work. We wanted a board we could take home.',
  ),
  heading('A board is a database'),
  paragraph(
    'Under the drag and drop, a kanban tool is a small relational model: boards, lists, cards, members and events. Postgres has done this well for decades. A board does not need a proprietary store, and it does not need a vendor in the request path.',
  ),
  paragraph(
    'Klui keeps that model in your Postgres. The application is a Next.js server you can run anywhere. If the project stops tomorrow, your data is still a set of tables you can query and a repository you can fork.',
  ),
  heading('What self-hosting costs'),
  paragraph(
    'It costs operations. You own backups, TLS, upgrades and the page when something breaks at 2am. That is a real cost, and pretending otherwise would be dishonest. What you get in return is control: retention, access, integrations and the ability to stay on a version that works.',
  ),
  paragraph(
    'The cloud exists for teams that would rather not carry that. Both run the same build, so the decision is not permanent. Start hosted, move when the trade changes.',
  ),
])

async function ensureAppScreenshot(payload: Payload): Promise<number | null> {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: 'klui-app-screenshot.png' } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0].id

  const filePath = path.resolve(process.cwd(), 'public/brand/klui-app-screenshot.png')
  if (!fs.existsSync(filePath)) return null

  const uploaded = await payload.create({
    collection: 'media',
    data: {
      alt: 'Klui kanban board workspace showing columns, cards, tags, and filters',
    },
    filePath,
  })
  return uploaded.id
}

export async function seed(payload: Payload) {
  try {
    const [pages, posts, settings] = await Promise.all([
      payload.find({ collection: 'pages', limit: 1 }),
      payload.find({ collection: 'posts', limit: 1 }),
      payload.findGlobal({ slug: 'site-settings' }),
    ])

    if (!settings?.githubUrl || !settings?.nav?.length) {
      await payload.updateGlobal({
        slug: 'site-settings',
        data: {
          siteName: 'Klui',
          tagline:
            'A shared kanban board for everyday teams on Klui Cloud or self-hosted servers.',
          cloudUrl: 'https://app.klui.fr',
          cloudLabel: 'Open Klui Cloud',
          githubUrl: 'https://github.com/klui/klui',
          docsUrl: '/docs',
          blog: {
            eyebrow: 'Blog',
            heading: 'Notes from the board.',
            lead: 'Release notes, decisions and the occasional postmortem, written by the people building Klui.',
          },
          nav: [
            { label: 'Docs', href: '/docs' },
            { label: 'Blog', href: '/blog' },
            { label: 'Self-hosting', href: '/selfhosted' },
            { label: 'GitHub', href: 'https://github.com/klui/klui' },
          ],
          footer: {
            tagline: 'A kanban board you can run in the cloud or on your own server.',
            columns: [
              {
                title: 'Product',
                links: [
                  { label: 'Klui Cloud', href: 'https://app.klui.fr' },
                  { label: 'Self-hosting', href: '/selfhosted' },
                  { label: 'Blog', href: '/blog' },
                ],
              },
              {
                title: 'Resources',
                links: [
                  { label: 'Documentation', href: '/docs' },
                  { label: 'GitHub', href: 'https://github.com/klui/klui' },
                  { label: 'Releases', href: 'https://github.com/klui/klui/releases' },
                ],
              },
              {
                title: 'Project',
                links: [
                  {
                    label: 'AGPL-3.0 licence',
                    href: 'https://github.com/klui/klui/blob/main/LICENSE',
                  },
                  { label: 'Admin panel', href: '/admin' },
                ],
              },
            ],
            note: 'Klui is open source under the AGPL-3.0. Hosted at klui.fr.',
          },
          seo: {
            title: 'Klui — Kanban boards for teams, cloud or self-hosted',
            description:
              'Organize projects, checklists, and team tasks in one shared kanban board. Start on Klui Cloud at app.klui.fr or self-host on your own server.',
          },
        },
      })
    }

    if (pages.totalDocs === 0) {
      const screenshotId = await ensureAppScreenshot(payload)
      const seededHomeLayout = homeLayout.map((block, index) =>
        index === 0 && screenshotId
          ? { ...block, showcase: { ...block.showcase, screenshot: screenshotId } }
          : block,
      )

      await payload.create({
        collection: 'pages',
        data: {
          title: 'Home',
          slug: 'home',
          layout: seededHomeLayout as never,
          seo: {
            title: 'Klui — Kanban boards for teams on Klui Cloud',
            description:
              'Organize projects, checklists, and team tasks in one shared kanban board. Start in your browser at app.klui.fr.',
          },
        },
      })
      await payload.create({
        collection: 'pages',
        data: {
          title: 'Self-hosted',
          slug: 'selfhosted',
          layout: selfHostedLayout as never,
          seo: {
            title: 'Self-host Klui — Open-source kanban on your own server',
            description:
              'Deploy Klui with Docker Compose and PostgreSQL. One container, one database, and full parity with Klui Cloud.',
          },
        },
      })
    }

    if (posts.totalDocs === 0) {
      await payload.create({
        collection: 'posts',
        data: {
          title: 'Klui 2.0: a smaller server and a faster board',
          slug: 'klui-2-0',
          publishedAt: '2026-11-18T09:00:00.000Z',
          excerpt:
            'Realtime no longer needs a second process, the board gained a command palette, and attachments can live on S3. The release notes for 2.0.',
          tags: [{ tag: 'Release' }, { tag: 'v2.0' }],
          content: releasePost as never,
          seo: {
            title: 'Klui 2.0 release notes',
            description:
              'What changed in Klui 2.0: one-container realtime, a command palette, API-enforced roles and S3 attachments.',
          },
        },
      })
      await payload.create({
        collection: 'posts',
        data: {
          title: 'Why we built a kanban board you can take home',
          slug: 'why-self-hosted-kanban',
          publishedAt: '2026-10-02T09:00:00.000Z',
          excerpt:
            'A board is a small relational model. It does not need a proprietary store, and it does not need a vendor in the request path.',
          tags: [{ tag: 'Essay' }],
          content: selfHostedPost as never,
          seo: {
            title: 'Why we built a self-hosted kanban board',
            description:
              'The thinking behind Klui: a board is a database, self-hosting has a real cost, and both can be true.',
          },
        },
      })
    }
  } catch (error) {
    payload.logger.error({ err: error }, 'Klui seed failed')
  }
}
