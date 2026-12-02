import type { Post, SiteSetting } from '@/payload-types'
import { absoluteUrl, mediaUrl, siteUrl } from '@/lib/seo'

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function siteJsonLd(settings: SiteSetting) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: settings.siteName,
        url: siteUrl,
        logo: absoluteUrl('/brand/klui-white.png'),
        sameAs: [settings.githubUrl].filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: settings.siteName,
        description: settings.tagline,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Klui',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Self-hosted (Docker, Node.js)',
        description: settings.tagline,
        url: siteUrl,
        license: 'https://www.gnu.org/licenses/agpl-3.0.html',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  }
}

export function articleJsonLd(post: Post, settings: SiteSetting) {
  const image = mediaUrl(post.coverImage) || mediaUrl(settings.seo?.image) || absoluteUrl('/og.png')
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image,
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { '@type': 'Organization', name: 'Klui', url: siteUrl },
    publisher: {
      '@type': 'Organization',
      name: settings.siteName,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/klui-white.png') },
    },
  }
}
