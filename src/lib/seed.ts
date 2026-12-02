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
    eyebrow: 'Open source · AGPL-3.0',
    heading: 'The kanban board you actually own.',
    lead: 'Klui is a fast, self-hosted board for teams that would rather keep their work on their own server. The same drag, drop and ship as the tools you know, without the seat count.',
    actions: [
      { label: 'Open Klui cloud', href: 'https://app.klui.dev', style: 'primary' },
      { label: 'Self-host Klui', href: '/selfhosted', style: 'ghost' },
    ],
    command: 'docker run -p 3000:3000 ghcr.io/klui/klui:latest',
    note: 'No credit card. No seat maths. Your board, your database.',
    showcase: {
      type: 'board',
      caption: 'app.klui.dev / boards / roadmap',
      columns: [
        {
          title: 'Backlog',
          cards: [
            { title: 'Import a Trello board', meta: 'Docs · 4 subtasks', tag: 'Tooling' },
            { title: 'Audit the self-host guide', meta: 'Docs', tag: 'Docs' },
            { title: 'Board templates', meta: 'Design', tag: 'Design' },
          ],
        },
        {
          title: 'In progress',
          cards: [
            { title: 'Realtime presence', meta: 'Core · 3 subtasks', tag: 'Core' },
            { title: 'Postgres migration notes', meta: 'Infra', tag: 'Infra' },
          ],
        },
        {
          title: 'Review',
          cards: [
            { title: 'Keyboard palette', meta: 'Frontend · 2 subtasks', tag: 'Frontend' },
            { title: 'OIDC sign-in', meta: 'Auth', tag: 'Auth' },
          ],
        },
        {
          title: 'Done',
          cards: [
            { title: 'Docker image', meta: 'Shipped 12 Nov', tag: 'Release' },
            { title: 'REST and GraphQL', meta: 'Shipped 4 Nov', tag: 'API' },
          ],
        },
      ],
    },
  },
  {
    blockType: 'featureSplit',
    eyebrow: 'Keyboard first',
    heading: 'Move cards without touching the mouse.',
    body: 'Every board action has a key, every list has a search, and the command palette opens where your hands already are. Klui is built for people who live in a terminal and still want a board their team can read.',
    bullets: [
      { text: 'Command palette for cards, boards and people' },
      { text: 'Single-key move, label and assign' },
      { text: 'A focus ring on every control, not just inputs' },
    ],
    action: { label: 'Read the docs', href: '/docs' },
    visual: {
      type: 'list',
      items: [
        { label: 'Open command palette', meta: '⌘ K' },
        { label: 'Move card to next column', meta: '⇧ →' },
        { label: 'Assign to me', meta: 'A' },
        { label: 'Add a label', meta: 'L' },
        { label: 'Search every board', meta: '/' },
      ],
    },
    reverse: false,
  },
  {
    blockType: 'featureSplit',
    eyebrow: 'Self-hosted by default',
    heading: 'One container. One Postgres. Your rules.',
    body: 'Klui is a normal web application. Point it at a database, give it a secret, and put it behind the proxy you already run. There is no control plane to phone home to and no per-seat switch to negotiate.',
    bullets: [
      { text: 'Postgres 15 or newer, nothing else required' },
      { text: 'Attachments on local disk or S3-compatible storage' },
      { text: 'Migrations applied on boot' },
    ],
    action: { label: 'Self-hosting guide', href: '/selfhosted' },
    visual: {
      type: 'terminal',
      terminalLabel: 'bash',
      terminalCode:
        'git clone https://github.com/klui/klui.git\ncd klui\ncp .env.example .env\n# set DATABASE_URL and PAYLOAD_SECRET\ndocker compose up -d',
    },
    reverse: true,
  },
  {
    blockType: 'featureGrid',
    eyebrow: 'The board',
    heading: 'What you expect from a kanban tool. Nothing you do not.',
    lead: 'Klui keeps the familiar shape of a board and spends its complexity on the parts you cannot see: sync, permissions and a database you control.',
    items: [
      {
        icon: 'board',
        title: 'Boards and columns',
        body: 'Drag cards between lists, reorder in place, and keep swimlanes for the work that needs them.',
      },
      {
        icon: 'card',
        title: 'Cards that hold context',
        body: 'Checklists, labels, assignees, due dates, attachments and comments live on the card.',
      },
      {
        icon: 'bolt',
        title: 'Realtime, one server',
        body: 'Presence and card moves sync through the app you already run. No extra service to babysit.',
      },
      {
        icon: 'lock',
        title: 'Roles you can reason about',
        body: 'Owner, admin, member and viewer, set per board. No hidden enterprise tier for permissions.',
      },
      {
        icon: 'search',
        title: 'Search that finds the card',
        body: 'Full-text search across boards, cards, comments and attachments from one field.',
      },
      {
        icon: 'api',
        title: 'An API for the rest',
        body: 'REST and GraphQL on every resource. Script the boring parts and integrate the rest.',
      },
    ],
  },
  {
    blockType: 'faq',
    eyebrow: 'Questions',
    heading: 'The short answers.',
    lead: 'Everything else lives in the documentation.',
    items: [
      {
        question: 'Is Klui really open source?',
        answer:
          'Yes. The application, the admin panel and the database schema are AGPL-3.0. You can read every line, fork it, or run it unchanged for as long as you like.',
      },
      {
        question: 'Can I import from Trello?',
        answer:
          'Klui imports Trello board exports as JSON and accepts a CSV of cards. Columns, labels and checklists come across. Attachments need to be uploaded again.',
      },
      {
        question: 'What does the cloud version include?',
        answer:
          'The same build, with managed Postgres, backups and upgrades. Self-hosting stays free. Move between the two whenever you want; the data model is identical.',
      },
      {
        question: 'Do I need to know Docker?',
        answer:
          'For the compose path, yes, enough to edit a .env file. If you would rather not, the documentation also covers a plain Node deployment behind a reverse proxy.',
      },
      {
        question: 'Where does my data live?',
        answer:
          'In your Postgres database and your attachment storage. Klui has no hosted telemetry and no external service in the request path.',
      },
    ],
  },
  {
    blockType: 'cta',
    eyebrow: 'Start',
    heading: 'Put your board back on your own server.',
    body: 'Start on the cloud in a minute. Move to self-hosted when you are ready. Same board, same data model, no migration project.',
    actions: [
      { label: 'Open Klui cloud', href: 'https://app.klui.dev', style: 'primary' },
      { label: 'Read the docs', href: '/docs', style: 'ghost' },
    ],
    note: 'AGPL-3.0 · Postgres · Node 24',
  },
]

const selfHostedLayout = [
  {
    blockType: 'hero',
    eyebrow: 'Self-hosted · Open source',
    heading: 'Your board. Your server. Your database.',
    lead: 'Klui ships as one Next.js application and one Postgres database. Run it on a VPS, a home lab or the cluster you already pay for. No per-seat bill and no vendor between you and your work.',
    actions: [
      { label: 'Read the install guide', href: '/docs', style: 'primary' },
      { label: 'View source', href: 'https://github.com/klui/klui', style: 'ghost' },
    ],
    command: 'git clone https://github.com/klui/klui.git && cd klui',
    note: 'AGPL-3.0 · Postgres 15+ · Node 24',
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
    eyebrow: 'The stack',
    heading: 'A normal web app, with nothing hidden.',
    body: 'Klui is a Next.js application with a Payload admin panel, a Postgres schema and object storage for attachments. If your team can run a web app, it can run Klui. There is no proprietary runtime and no agent to install on every machine.',
    bullets: [
      { text: 'Postgres 15 or newer for every board, card and comment' },
      { text: 'Local disk or any S3-compatible bucket for files' },
      { text: 'TLS, SSO and rate limits at the proxy you already trust' },
    ],
    action: { label: 'Read the architecture notes', href: '/docs' },
    visual: {
      type: 'list',
      items: [
        { label: 'Runtime', meta: 'Node 24 + Next.js' },
        { label: 'Database', meta: 'Postgres 15+' },
        { label: 'Files', meta: 'Disk or S3' },
        { label: 'Sign-in', meta: 'Email + OIDC' },
        { label: 'Upgrades', meta: 'Pull, build, migrate' },
      ],
    },
    reverse: false,
  },
  {
    blockType: 'steps',
    eyebrow: 'Install',
    heading: 'From clone to board in three steps.',
    lead: 'The compose file builds the app, applies migrations and serves the board on port 3000.',
    items: [
      {
        title: 'Pull the stack',
        body: 'Clone the repository and copy the example environment file.',
        code: 'git clone https://github.com/klui/klui.git\ncd klui && cp .env.example .env',
      },
      {
        title: 'Set two secrets',
        body: 'Point Klui at Postgres and give it a signing secret. That is the whole configuration.',
        code: 'DATABASE_URL=postgres://klui:secret@db:5432/klui\nPAYLOAD_SECRET=<openssl rand -hex 32>',
      },
      {
        title: 'Start it',
        body: 'Compose builds the image, applies migrations and starts the server.',
        code: 'docker compose up -d\nopen http://localhost:3000',
      },
    ],
  },
  {
    blockType: 'featureGrid',
    eyebrow: 'What you get',
    heading: 'The same product, without the middle layer.',
    lead: 'Self-hosting is not a reduced edition. It is the build the cloud runs, pointed at your infrastructure.',
    items: [
      {
        icon: 'board',
        title: 'The full board',
        body: 'Every feature on the hosted version ships in the image. No self-hosted licence tier and no feature flags to request.',
      },
      {
        icon: 'lock',
        title: 'Your retention policy',
        body: 'Backups, archives and deletion are decisions you make in your own database, not a policy you accept.',
      },
      {
        icon: 'bolt',
        title: 'Upgrades on your schedule',
        body: 'Pin a minor version and upgrade when it suits the team. Migrations run forward and are documented.',
      },
      {
        icon: 'card',
        title: 'Admin panel included',
        body: 'Payload gives you a real admin for users, media and content. No custom back office to build.',
      },
      {
        icon: 'api',
        title: 'Your own integrations',
        body: 'Point webhooks and scripts at your domain. REST and GraphQL are available on every resource.',
      },
      {
        icon: 'search',
        title: 'Search, without a vendor',
        body: 'Postgres full-text search keeps card lookup inside your database. No search service to pay for.',
      },
    ],
  },
  {
    blockType: 'faq',
    eyebrow: 'Self-hosting',
    heading: 'Before you put it on a server.',
    lead: 'The answers that decide whether Klui fits your infrastructure.',
    items: [
      {
        question: 'How big a server do I need?',
        answer:
          'One vCPU and 1 GB of RAM runs a small team comfortably. Postgres and the app fit on the same host. Move the database out when you outgrow it; nothing else changes.',
      },
      {
        question: 'Does it work without Docker?',
        answer:
          'Yes. Build the Next.js app, run the Payload migrations and start it with Node 24. The documentation covers the plain Node path.',
      },
      {
        question: 'Can I put it behind my SSO?',
        answer:
          'OIDC is configured with environment variables. If your provider speaks OIDC, it can sit in front of Klui without a code change.',
      },
      {
        question: 'How do upgrades work?',
        answer:
          'Pull the new tag, rebuild, and start. The container applies Payload migrations before it serves traffic. Downgrades need a database restore, so keep a backup first.',
      },
      {
        question: 'Where do attachments live?',
        answer:
          'A mounted volume by default, or any S3-compatible bucket. The database stores metadata and access, never the file body.',
      },
      {
        question: 'Do I lose the hosted features?',
        answer:
          'No. The image is the same build. What you take on yourself is operations: backups, TLS, monitoring and on-call.',
      },
    ],
  },
  {
    blockType: 'cta',
    eyebrow: 'Deploy',
    heading: 'Ship it on your own terms.',
    body: 'Read the install guide, bring a Postgres connection string, and put the board behind your own domain this afternoon.',
    actions: [
      { label: 'Read the install guide', href: '/docs', style: 'primary' },
      { label: 'View source', href: 'https://github.com/klui/klui', style: 'ghost' },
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

export async function seed(payload: Payload) {
  try {
    const [pages, posts, settings] = await Promise.all([
      payload.find({ collection: 'pages', limit: 1 }),
      payload.find({ collection: 'posts', limit: 1 }),
      payload.findGlobal({ slug: 'site-settings' }),
    ])

    if (!settings?.cloudUrl) {
      await payload.updateGlobal({
        slug: 'site-settings',
        data: {
          siteName: 'Klui',
          tagline:
            'An open-source, self-hosted kanban board for teams that want to keep their work.',
          cloudUrl: 'https://app.klui.dev',
          cloudLabel: 'Open cloud',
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
            tagline: 'A kanban board you can run, read and leave with.',
            columns: [
              {
                title: 'Product',
                links: [
                  { label: 'Self-hosting', href: '/selfhosted' },
                  { label: 'Klui cloud', href: 'https://app.klui.dev' },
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
            note: 'Klui is open source under the AGPL-3.0. Built and maintained in the open.',
          },
          seo: {
            title: 'Klui — the open-source, self-hosted kanban board',
            description:
              'Klui is a fast, open-source kanban board you can self-host with Docker and Postgres. The board you know, on a server you own.',
          },
        },
      })
    }

    if (pages.totalDocs === 0) {
      await payload.create({
        collection: 'pages',
        data: {
          title: 'Home',
          slug: 'home',
          layout: homeLayout as never,
          seo: {
            title: 'Klui — the open-source, self-hosted kanban board',
            description:
              'A fast, open-source kanban board you can run on your own server. Docker, Postgres and no per-seat pricing.',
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
            title: 'Self-host Klui — open-source kanban on your own server',
            description:
              'Deploy Klui with Docker and Postgres. One container, one database, no per-seat billing. The full board, on infrastructure you control.',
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
