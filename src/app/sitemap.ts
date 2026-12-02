import type { MetadataRoute } from 'next'

import { getPosts } from '@/lib/api'
import { absoluteUrl, siteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts(200)

  return [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/selfhosted'), changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.8 },
    { url: absoluteUrl('/docs'), changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
