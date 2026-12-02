import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import type { Media } from '@/payload-types'
import { getPost, getSiteSettings } from '@/lib/api'
import { formatDate } from '@/lib/format'
import { buildMetadata, mediaPath } from '@/lib/seo'
import { articleJsonLd, JsonLd } from '@/components/site/json-ld'
import { ArrowUpRight } from '@/components/site/ui'

type Params = { slug: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const [post, settings] = await Promise.all([getPost(slug), getSiteSettings()])
  if (!post) return {}

  return buildMetadata({
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    seo: { ...post.seo, image: post.seo?.image || post.coverImage },
    defaultSeo: settings.seo,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
  })
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const [post, settings] = await Promise.all([getPost(slug), getSiteSettings()])
  if (!post) notFound()

  const cover =
    post.coverImage && typeof post.coverImage === 'object' ? (post.coverImage as Media) : null
  const coverSrc = mediaPath(post.coverImage)

  return (
    <main id="main" className="article">
      <JsonLd data={articleJsonLd(post, settings)} />

      <header className="wrap article-head">
        <div className="article-meta">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.tags?.length ? (
            <span className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag.id ?? tag.tag}>{tag.tag}</span>
              ))}
            </span>
          ) : null}
        </div>
        <h1>{post.title}</h1>
        <p className="lead">{post.excerpt}</p>
      </header>

      {coverSrc && cover ? (
        <figure className="wrap article-cover">
          <Image
            src={coverSrc}
            alt={cover.alt}
            width={cover.width ?? 1600}
            height={cover.height ?? 900}
            sizes="(max-width: 1300px) 100vw, 1252px"
            priority
          />
        </figure>
      ) : null}

      <div className="wrap article-body prose">
        <RichText data={post.content} />
      </div>

      <footer className="wrap article-foot">
        <Link href="/blog" className="text-link">
          Back to the blog
          <ArrowUpRight />
        </Link>
      </footer>
    </main>
  )
}
