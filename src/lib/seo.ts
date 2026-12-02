import type { Metadata } from 'next'
import type { Media } from '@/payload-types'

type Seo = {
  title?: string | null
  description?: string | null
  image?: number | Media | null
  noIndex?: boolean | null
}

export const siteUrl = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://klui.fr'
).replace(/\/$/, '')

export const absoluteUrl = (path = '/') => `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`

export function mediaUrl(image?: number | Media | null) {
  if (!image || typeof image === 'number' || !image.url) return null
  return image.url.startsWith('http') ? image.url : absoluteUrl(image.url)
}

export function mediaPath(image?: number | Media | null) {
  if (!image || typeof image === 'number' || !image.url) return null
  if (image.url.startsWith('/')) return image.url
  try {
    const parsed = new URL(image.url)
    if (parsed.pathname.startsWith('/api/media/')) return `${parsed.pathname}${parsed.search}`
  } catch {
    return image.url
  }
  return image.url
}

type BuildMetadataArgs = {
  title: string
  description?: string | null
  seo?: Seo | null
  path: string
  type?: 'website' | 'article'
  publishedTime?: string | null
  defaultSeo?: Seo | null
}

export function buildMetadata({
  title,
  description,
  seo,
  path,
  type = 'website',
  publishedTime,
  defaultSeo,
}: BuildMetadataArgs): Metadata {
  const metaTitle = seo?.title || title
  const metaDescription = seo?.description || description || defaultSeo?.description || undefined
  const image = mediaUrl(seo?.image) || mediaUrl(defaultSeo?.image) || absoluteUrl('/og.png')

  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: { canonical: absoluteUrl(path) },
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      title: metaTitle,
      description: metaDescription,
      url: absoluteUrl(path),
      siteName: 'Klui',
      images: [{ url: image, width: 1200, height: 630, alt: metaTitle }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [image],
    },
  }
}
