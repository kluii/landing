import type { Metadata } from 'next'
import Link from 'next/link'

import { getPosts, getSiteSettings } from '@/lib/api'
import { formatDate } from '@/lib/format'
import { buildMetadata, absoluteUrl, siteUrl } from '@/lib/seo'
import { ArrowUpRight } from '@/components/site/ui'
import { JsonLd } from '@/components/site/json-ld'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return buildMetadata({
    title: settings.blog?.heading || 'Blog',
    description: settings.blog?.lead || settings.tagline,
    defaultSeo: settings.seo,
    path: '/blog',
  })
}

export default async function BlogIndexPage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getPosts()])

  return (
    <main id="main" className="blog-index">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: `${settings.siteName} blog`,
          url: absoluteUrl('/blog'),
          blogPost: posts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.publishedAt,
          })),
          publisher: { '@type': 'Organization', name: settings.siteName, url: siteUrl },
        }}
      />

      <header className="wrap blog-head">
        {settings.blog?.eyebrow ? <p className="eyebrow">{settings.blog.eyebrow}</p> : null}
        <h1>{settings.blog?.heading || 'Notes from the board.'}</h1>
        {settings.blog?.lead ? <p className="lead">{settings.blog.lead}</p> : null}
      </header>

      <div className="wrap blog-list">
        {posts.length === 0 ? (
          <p className="empty-state">No posts yet. The first one is being written.</p>
        ) : (
          posts.map((post, index) => (
            <article className={`post-row${index === 0 ? ' post-featured' : ''}`} key={post.id}>
              <Link href={`/blog/${post.slug}`} className="post-link">
                <div className="post-meta">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  {post.tags?.length ? (
                    <span className="post-tags">
                      {post.tags.map((tag) => (
                        <span key={tag.id ?? tag.tag}>{tag.tag}</span>
                      ))}
                    </span>
                  ) : null}
                </div>
                <h2>{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <span className="post-cta">
                  Read the post
                  <ArrowUpRight />
                </span>
              </Link>
            </article>
          ))
        )}
      </div>
    </main>
  )
}
