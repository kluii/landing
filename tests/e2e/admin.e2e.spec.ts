import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()

    const context = await browser.newContext()
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('http://localhost:3000/admin')
    await expect(page).toHaveURL('http://localhost:3000/admin')
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible({ timeout: 15000 })
  })

  test('can navigate to list view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users')
    await expect(page).toHaveURL('http://localhost:3000/admin/collections/users')
    const listViewArtifact = page.locator('h1', { hasText: 'Users' }).first()
    await expect(listViewArtifact).toBeVisible({ timeout: 15000 })
  })

  test('can navigate to edit view', async () => {
    await page.goto('http://localhost:3000/admin/collections/users/create')
    await expect(page).toHaveURL(/\/admin\/collections\/users\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="email"]')
    await expect(editViewArtifact).toBeVisible()
  })

  test('can open the home page editor and its blocks', async () => {
    await page.goto('http://localhost:3000/admin/collections/pages')
    await expect(page.locator('h1', { hasText: 'Pages' })).toBeVisible({ timeout: 15000 })
    await page.getByRole('link', { name: 'Home', exact: true }).click()
    await expect(page.locator('input[name="title"]')).toHaveValue('Home', { timeout: 15000 })
    await expect(page.getByText('Page sections')).toBeVisible()
    await expect(page.getByText('Hero', { exact: true }).first()).toBeVisible()
    await expect(page.locator('input[name="layout.0.heading"]')).toHaveValue(
      'A kanban board for everyday team work.',
    )
  })

  test('can navigate to blog posts and site settings', async () => {
    await page.goto('http://localhost:3000/admin/collections/posts')
    await expect(page.locator('h1', { hasText: 'Blog posts' })).toBeVisible({ timeout: 15000 })

    await page.goto('http://localhost:3000/admin/globals/site-settings')
    await expect(page.locator('input[name="siteName"]')).toHaveValue('Klui', { timeout: 15000 })
    await expect(page.locator('input[name="cloudUrl"]')).toHaveValue('https://app.klui.fr')
  })
})
