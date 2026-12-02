import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('serves the seeded marketing pages', async () => {
    const pages = await payload.find({ collection: 'pages', limit: 10 })
    expect(pages.totalDocs).toBeGreaterThanOrEqual(2)
    expect(pages.docs.map((page) => page.slug)).toEqual(
      expect.arrayContaining(['home', 'selfhosted']),
    )
    expect(pages.docs.find((page) => page.slug === 'home')?.layout?.length).toBeGreaterThan(3)
  })

  it('serves the seeded blog posts', async () => {
    const posts = await payload.find({ collection: 'posts', limit: 10 })
    expect(posts.totalDocs).toBeGreaterThanOrEqual(2)
    expect(posts.docs[0].content).toBeDefined()
  })
})
