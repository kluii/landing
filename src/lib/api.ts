import { getPayload } from 'payload'
import config from '@/payload.config'

let client: ReturnType<typeof getPayload> | null = null

export function getClient() {
  if (!client) client = getPayload({ config })
  return client
}

export async function getPage(slug: string) {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

export async function getPosts(limit = 50) {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'posts',
    sort: '-publishedAt',
    limit,
    depth: 1,
  })
  return result.docs
}

export async function getPost(slug: string) {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] ?? null
}

export async function getSiteSettings() {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
}
