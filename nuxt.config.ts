// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon/module', '@nuxt/image'],
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/hemogrid-brand-kit/favicons/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/hemogrid-brand-kit/app-icons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [{ name: 'theme-color', content: '#f7f6f3' }],
    },
  },

  css: ['~/assets/css/main.css'],

  // Server-only secrets for the partner form, set as NUXT_* environment variables (see .env.example).
  runtimeConfig: {
    databaseUrl: '',
    resendApiKey: '',
    partnerInbox: '',
    partnerEmailFrom: '',
    public: {
      siteUrl: 'https://hemogrid.com', // Used for canonical links and share previews
    },
  },

  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [tailwindcss()],
  },

  // Self-hosted at build time by @nuxt/fonts: no request to Google at runtime.
  fonts: {
    families: [
      { name: 'Manrope', provider: 'google', weights: [400, 500, 600], global: true },
      { name: 'JetBrains Mono', provider: 'google', weights: [500], global: true },
    ],
  },

  // Hugeicons (stroke-rounded, 1.5px stroke) from the local @iconify-json/hugeicons package.
  // Icons used in components are bundled into the client, so they never flash in.
  icon: {
    mode: 'svg',
    clientBundle: { scan: true },
  },
})
