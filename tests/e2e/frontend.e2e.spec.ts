import { test, expect } from '@playwright/test'

test.describe('Marketing site', () => {
  test('home renders the hero and the cloud CTA', async ({ page }) => {
    await page.goto('http://localhost:3000/')

    await expect(page).toHaveTitle(/Klui/)
    await expect(page.locator('h1')).toContainText('kanban board')
    await expect(page.locator('main .hero .pill-primary').first()).toHaveAttribute(
      'href',
      'https://app.klui.dev',
    )
  })

  test('self-hosted page renders its install steps', async ({ page }) => {
    await page.goto('http://localhost:3000/selfhosted')

    await expect(page.locator('h1')).toContainText('Your server')
    await expect(
      page.getByRole('heading', { name: 'From clone to board in three steps.' }),
    ).toBeVisible()
  })

  test('blog index lists the seeded posts', async ({ page }) => {
    await page.goto('http://localhost:3000/blog')

    await expect(page.locator('h1')).toContainText('Notes from the board')
    await expect(page.locator('.post-row')).toHaveCount(2)
    await expect(page.locator('.post-row h2').first()).toBeVisible()
  })

  test('blog post renders its rich text', async ({ page }) => {
    await page.goto('http://localhost:3000/blog/klui-2-0')

    await expect(page.locator('h1')).toContainText('Klui 2.0')
    await expect(page.locator('.article-body h2').first()).toHaveText('A smaller server')
  })

  test('pages expose canonical, social and structured metadata', async ({ page }) => {
    await page.goto('http://localhost:3000/')

    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.png$/)
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
    await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached()
  })

  test('sitemap and robots are served', async ({ request }) => {
    const sitemap = await request.get('http://localhost:3000/sitemap.xml')
    expect(sitemap.ok()).toBeTruthy()
    expect(await sitemap.text()).toContain('/blog/klui-2-0')

    const robots = await request.get('http://localhost:3000/robots.txt')
    expect(robots.ok()).toBeTruthy()
    expect(await robots.text()).toContain('Disallow: /admin')
  })
})
