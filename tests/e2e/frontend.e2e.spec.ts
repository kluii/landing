import { test, expect } from '@playwright/test'

test.describe('Marketing site', () => {
  test('home renders the cloud hero, app screenshot, and no docker copy', async ({
    page,
  }) => {
    await page.goto('http://localhost:3000/')

    await expect(page).toHaveTitle(/Klui/)
    await expect(page.locator('h1')).toContainText('kanban board')
    await expect(page.locator('main .hero .btn-primary').first()).toHaveAttribute(
      'href',
      'https://app.klui.fr',
    )
    const screenshot = page.locator('.hero-showcase .screenshot-slot.has-image img')
    await expect(screenshot).toBeVisible()
    await expect(screenshot).toHaveJSProperty('complete', true)
    expect(await screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    await expect(page.locator('.plate')).toHaveCount(0)
    await expect(page.locator('main')).not.toContainText('docker')
    await expect(page.locator('main')).not.toContainText('Docker')
  })

  test('docs links open in a new tab', async ({ page }) => {
    await page.goto('http://localhost:3000/')

    const navDocs = page.locator('header .desktop-nav a[href="/docs"]')
    await expect(navDocs).toHaveAttribute('target', '_blank')
    await expect(navDocs).toHaveAttribute('rel', /noopener/)

    const footerDocs = page.locator('footer a[href="/docs"]')
    await expect(footerDocs).toHaveAttribute('target', '_blank')
  })

  test('self-hosted page renders its install steps', async ({ page }) => {
    await page.goto('http://localhost:3000/selfhosted')

    await expect(page.locator('h1')).toContainText('Self-host Klui')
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
