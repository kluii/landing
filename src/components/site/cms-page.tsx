import { notFound } from 'next/navigation'

import type { Page, SiteSetting } from '@/payload-types'
import { RenderBlocks } from './blocks'
import { JsonLd, siteJsonLd } from './json-ld'

export function CmsPage({ page, settings }: { page: Page | null; settings: SiteSetting }) {
  if (!page) notFound()

  return (
    <main id="main">
      <JsonLd data={siteJsonLd(settings)} />
      <RenderBlocks blocks={page.layout} />
    </main>
  )
}
