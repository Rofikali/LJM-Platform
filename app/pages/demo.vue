<script setup lang="ts">
import type { HofRecord } from '../../domain/hof/schema'

const hof = reactive<HofRecord>({
  hof_full_name: 'Synthetic HOF One',
  family_id: 'HOF_SYNTH_001',
  ward_or_para: 'SYNTHETIC-PARA',
  primary_phone: 'SYNTHETIC-NOT-CALLABLE-001',
  family_member_count: 4,
  contribution_category: 'STANDARD'
})

const expense = reactive({
  amountRupees: 3000,
  relatedCommitmentRupees: 3000,
  monthlyAggregateRupees: 3000,
  annualBudgetRemainingRupees: 100000,
  category: 'ROUTINE_UTILITY' as 'ROUTINE_UTILITY' | 'OTHER'
})

const hofResult = ref('')
const expenseResult = ref('')
const errorMessage = ref('')

async function validateHof() {
  errorMessage.value = ''
  try {
    const result = await $fetch('/api/demo/hof', { method: 'POST', body: hof })
    hofResult.value = JSON.stringify(result, null, 2)
  } catch {
    hofResult.value = ''
    errorMessage.value = 'HOF validation failed. Check the six-field whitelist and required values.'
  }
}

async function previewExpense() {
  errorMessage.value = ''
  try {
    const result = await $fetch('/api/demo/expense', {
      method: 'POST',
      body: {
        amountPaise: Math.round(expense.amountRupees * 100),
        relatedCommitmentPaise: Math.round(expense.relatedCommitmentRupees * 100),
        monthlyAggregatePaise: Math.round(expense.monthlyAggregateRupees * 100),
        annualBudgetRemainingPaise: Math.round(expense.annualBudgetRemainingRupees * 100),
        category: expense.category
      }
    })
    expenseResult.value = JSON.stringify(result, null, 2)
  } catch {
    expenseResult.value = ''
    errorMessage.value = 'Expense preview failed. Enter valid non-negative rupee amounts.'
  }
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 py-10">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <NuxtLink to="/" class="text-sm font-medium text-emerald-700 hover:underline">← Foundation home</NuxtLink>
        <h1 class="mt-3 text-3xl font-bold tracking-tight">Synthetic admin & ledger demo</h1>
        <p class="mt-2 text-slate-600">All requests are validated in memory and discarded. No data is persisted.</p>
      </div>
      <UBadge color="success" variant="subtle">Development-only API</UBadge>
    </div>

    <div v-if="errorMessage" role="alert" class="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
      {{ errorMessage }}
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-xl font-semibold">HOF whitelist validation</h2>
        <p class="mt-1 text-sm text-slate-600">Exactly six fields. Family-member count is an integer aggregate.</p>
        <form class="mt-5 space-y-3" @submit.prevent="validateHof">
          <label class="block text-sm font-medium">HOF full name
            <UInput v-model="hof.hof_full_name" class="mt-1" required />
          </label>
          <label class="block text-sm font-medium">Synthetic family ID
            <UInput v-model="hof.family_id" class="mt-1" required />
          </label>
          <label class="block text-sm font-medium">Ward / para
            <UInput v-model="hof.ward_or_para" class="mt-1" required />
          </label>
          <label class="block text-sm font-medium">Synthetic phone placeholder
            <UInput v-model="hof.primary_phone" class="mt-1" required />
          </label>
          <label class="block text-sm font-medium">Family-member count
            <UInput v-model.number="hof.family_member_count" class="mt-1" type="number" min="1" step="1" required />
          </label>
          <label class="block text-sm font-medium">Contribution category
            <UInput v-model="hof.contribution_category" class="mt-1" required />
          </label>
          <UButton type="submit">Validate only — do not save</UButton>
        </form>
        <pre v-if="hofResult" data-testid="hof-result" class="mt-4 overflow-auto rounded-lg bg-slate-950 p-3 text-xs text-emerald-200">{{ hofResult }}</pre>
      </section>

      <section class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-xl font-semibold">Expense approval preview</h2>
        <p class="mt-1 text-sm text-slate-600">Tier evaluation uses integer paise and the ratified approval thresholds.</p>
        <form class="mt-5 space-y-3" @submit.prevent="previewExpense">
          <label class="block text-sm font-medium">Expense category
            <USelect v-model="expense.category" :items="[{ label: 'Routine / utility', value: 'ROUTINE_UTILITY' }, { label: 'Other', value: 'OTHER' }]" class="mt-1" />
          </label>
          <label class="block text-sm font-medium">Amount (₹)
            <UInput v-model.number="expense.amountRupees" class="mt-1" type="number" min="0.01" step="0.01" required />
          </label>
          <label class="block text-sm font-medium">Related commitment total (₹)
            <UInput v-model.number="expense.relatedCommitmentRupees" class="mt-1" type="number" min="0.01" step="0.01" required />
          </label>
          <label class="block text-sm font-medium">Monthly aggregate (₹)
            <UInput v-model.number="expense.monthlyAggregateRupees" class="mt-1" type="number" min="0" step="0.01" required />
          </label>
          <label class="block text-sm font-medium">Annual budget remaining (₹)
            <UInput v-model.number="expense.annualBudgetRemainingRupees" class="mt-1" type="number" min="0" step="0.01" required />
          </label>
          <UButton type="submit">Preview approval steps</UButton>
        </form>
        <pre v-if="expenseResult" data-testid="expense-result" class="mt-4 overflow-auto rounded-lg bg-slate-950 p-3 text-xs text-emerald-200">{{ expenseResult }}</pre>
      </section>
    </div>
  </main>
</template>
