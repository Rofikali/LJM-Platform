import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {}
    }
  },
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  typescript: {
    strict: true,
    typeCheck: true
  },
  nitro: {
    preset: 'node-server',
    esbuild: { options: { target: 'es2022' } }
  },
  runtimeConfig: {
    public: {
      appEnvironment: 'non-production'
    },
    safety: {
      ENABLE_PRODUCTION_DATA: false,
      ENABLE_LIVE_PAYMENTS: false,
      ENABLE_AUTO_DELETION: false,
      ENABLE_BACKUP_EXPIRY: false,
      ENABLE_CONTACT_MASKING: false
    }
  },
  app: {
    head: {
      title: 'LJM — Engineering Foundation',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
})
