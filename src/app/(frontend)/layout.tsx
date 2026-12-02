import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import localFont from 'next/font/local'

import { getSiteSettings } from '@/lib/api'
import { siteUrl } from '@/lib/seo'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import './styles.css'

export const dynamic = 'force-dynamic'

const display = localFont({
  src: '../../../public/fonts/newsreader-latin.woff2',
  variable: '--font-newsreader',
  display: 'swap',
  weight: '400 600',
})

const sans = localFont({
  src: [
    { path: '../../../public/fonts/instrument-sans-latin-ext.woff2', weight: '400 600' },
    { path: '../../../public/fonts/instrument-sans-latin.woff2', weight: '400 600' },
  ],
  variable: '--font-instrument',
  display: 'swap',
})

const mono = localFont({
  src: '../../../public/fonts/jetbrains-mono-latin.woff2',
  variable: '--font-jetbrains',
  display: 'swap',
  weight: '400 600',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Klui — Kanban boards for teams, cloud or self-hosted',
    template: '%s — Klui',
  },
  description:
    'Organize projects, checklists, and team tasks in one shared kanban board. Start on Klui Cloud at app.klui.fr or self-host on your own server.',
  applicationName: 'Klui',
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Klui',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'Klui, an open-source kanban board' },
    ],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'page-type': 'software', 'site-kind': 'software' },
}

export const viewport: Viewport = {
  themeColor: '#121110',
  colorScheme: 'dark',
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings()

  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="pill"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader settings={settings} />
        {children}
        <SiteFooter settings={settings} />
      </body>
    </html>
  )
}
