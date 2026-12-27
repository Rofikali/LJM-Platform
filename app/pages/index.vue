<script setup lang="ts">
const features = [
  { title: 'HOF schema guard', description: 'Six fields only. Unknown or dependent-person fields are rejected.' },
  { title: 'Server-side authorization', description: 'Individual account category, office authority and exact grants are separate.' },
  { title: 'Append-only ledger kernel', description: 'Integer-paise entries and linked reversals; no update or delete API.' },
  { title: 'Non-production safety', description: 'Production data, live payments, deletion, masking and backup expiry are hard-locked off.' }
]
</script>

<template>
  <main class="mx-auto max-w-6xl px-5 py-12">
    <header class="mb-10">
      <p class="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Lokampur Jame Masjid</p>
      <h1 class="text-4xl font-bold tracking-tight text-slate-950">LJM Engineering Foundation</h1>
      <p class="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        M1 is a non-production engineering scaffold. It uses synthetic fixtures and policy simulations only.
        No family data is stored and no payment is executed.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <UButton to="/demo" color="primary">Open synthetic admin demo</UButton>
        <UBadge color="success" variant="subtle">Non-production</UBadge>
      </div>
    </header>

    <section class="grid gap-4 md:grid-cols-2">
      <article v-for="feature in features" :key="feature.title" class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 class="font-semibold text-slate-900">{{ feature.title }}</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">{{ feature.description }}</p>
      </article>
    </section>

    <section class="mt-10 rounded-xl border border-amber-300 bg-amber-50 p-5">
      <h2 class="font-semibold text-amber-950">Safety boundary</h2>
      <p class="mt-2 text-sm leading-6 text-amber-900">
        This demo cannot create authoritative records, issue receipts, connect to UPI, activate staff accounts,
        or perform retention/disposition actions.
      </p>
    </section>
  </main>
</template>
