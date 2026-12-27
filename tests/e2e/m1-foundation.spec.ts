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

test('synthetic HOF admin screen and validation API are available without persistence', async ({ page }) => {
  await page.goto('/demo')
  await expect(page.getByRole('heading', { name: 'Synthetic admin & ledger demo' })).toBeVisible()
  await expect(page.getByText('HOF whitelist validation')).toBeVisible()
  const response = await page.request.post('/api/demo/hof', { data: syntheticHof })
  expect(response.status()).toBe(200)
  const body = await response.json() as { persisted: boolean, familyId: string }
  expect(body.persisted).toBe(false)
  expect(body.familyId).toBe('HOF_SYNTH_001')
})

test('expense ledger preview screen and approval API are available without posting', async ({ page }) => {
  await page.goto('/demo')
  await expect(page.getByText('Expense approval preview')).toBeVisible()
  const response = await page.request.post('/api/demo/expense', {
    data: {
      amountPaise: 300_000,
      relatedCommitmentPaise: 300_000,
      monthlyAggregatePaise: 300_000,
      annualBudgetRemainingPaise: 10_000_000,
      category: 'ROUTINE_UTILITY'
    }
  })
  expect(response.status()).toBe(200)
  const body = await response.json() as { persisted: boolean, tier: string, requiredApprovals: string[] }
  expect(body.persisted).toBe(false)
  expect(body.tier).toBe('A')
  expect(body.requiredApprovals).toContain('Treasurer:APPROVE')
})

test('valid synthetic HOF payload is accepted without persistence', async ({ page }) => {
  const response = await page.request.post('/api/demo/hof', { data: syntheticHof })
  expect(response.status()).toBe(200)
  const body = await response.json() as { persisted: boolean, familyId: string }
  expect(body.persisted).toBe(false)
  expect(body.familyId).toBe('HOF_SYNTH_001')
})

test('expense preview API returns Category A steps without persistence', async ({ page }) => {
  const response = await page.request.post('/api/demo/expense', {
    data: {
      amountPaise: 300_000,
      relatedCommitmentPaise: 300_000,
      monthlyAggregatePaise: 300_000,
      annualBudgetRemainingPaise: 10_000_000,
      category: 'ROUTINE_UTILITY'
    }
  })
  expect(response.status()).toBe(200)
  const body = await response.json() as { persisted: boolean, tier: string, requiredApprovals: string[] }
  expect(body.persisted).toBe(false)
  expect(body.tier).toBe('A')
  expect(body.requiredApprovals).toContain('Treasurer:APPROVE')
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
  expect(body.safetyFlags).toEqual({
    ENABLE_PRODUCTION_DATA: false,
    ENABLE_LIVE_PAYMENTS: false,
    ENABLE_AUTO_DELETION: false,
    ENABLE_BACKUP_EXPIRY: false,
    ENABLE_CONTACT_MASKING: false
  })
  expect(Object.values(body.safetyFlags).every(value => value === false)).toBe(true)
})
