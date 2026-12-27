import { expect, test } from '@playwright/test'

const syntheticHof = {
  hof_full_name: 'Synthetic HOF One',
  family_id: 'HOF_SYNTH_001',
  ward_or_para: 'SYNTHETIC-PARA-A',
  primary_phone: 'SYNTHETIC-NOT-CALLABLE-001',
  family_member_count: 4,
  contribution_category: 'STANDARD'
}

test('foundation landing page clearly identifies non-production scope', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'LJM Engineering Foundation' })).toBeVisible()
  await expect(page.getByText('Non-production', { exact: true })).toBeVisible()
})

test('synthetic HOF form validates without persisting', async ({ page }) => {
  await page.goto('/demo')
  await page.getByRole('button', { name: 'Validate only — do not save' }).click()
  await expect(page.getByTestId('hof-result')).toContainText('"persisted": false')
  await expect(page.getByTestId('hof-result')).toContainText('HOF_SYNTH_001')
})

test('expense preview returns the required approval tier without posting a transaction', async ({ page }) => {
  await page.goto('/demo')
  await page.getByRole('button', { name: 'Preview approval steps' }).click()
  await expect(page.getByTestId('expense-result')).toContainText('"tier": "A"')
  await expect(page.getByTestId('expense-result')).toContainText('"persisted": false')
  await expect(page.getByTestId('expense-result')).toContainText('Treasurer:APPROVE')
})

test('HOF endpoint rejects additional dependent-person fields', async ({ page }) => {
  const response = await page.request.post('/api/demo/hof', {
    data: { ...syntheticHof, dependent_names: ['Synthetic dependent'] }
  })
  expect(response.status()).toBe(400)
})

test('no DELETE endpoint exists for the demo HOF resource', async ({ page }) => {
  const response = await page.request.delete('/api/demo/hof')
  expect(response.status()).toBe(404)
})

test('health endpoint reports all safety flags false', async ({ page }) => {
  const response = await page.request.get('/api/health')
  expect(response.ok()).toBe(true)
  const body = await response.json() as { safetyFlags: Record<string, boolean> }
  expect(Object.values(body.safetyFlags).every(value => value === false)).toBe(true)
})
