import type { Metadata } from 'next'

import { getPage, getSiteSettings } from '@/lib/api'
import { buildMetadata } from '@/lib/seo'
import { CmsPage } from '@/components/site/cms-page'

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([getPage('selfhosted'), getSiteSettings()])
  return buildMetadata({
    title: page?.seo?.title || page?.title || 'Self-hosted',
    description: page?.seo?.description || settings.tagline,
    seo: page?.seo,
    defaultSeo: settings.seo,
    path: '/selfhosted',
  })
}

export default async function SelfHostedPage() {
  const [page, settings] = await Promise.all([getPage('selfhosted'), getSiteSettings()])
  return <CmsPage page={page} settings={settings} />
}
