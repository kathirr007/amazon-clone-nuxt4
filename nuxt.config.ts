// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  /* nitro: {
    preset: 'vercel',
  },
  serverHandlers: [
    {
      route: '/api',
      middleware: true,
      handler: '~~/server/routes/index.js'
    },
  ], */
  modules: ['@bootstrap-vue-next/nuxt', 'nuxt-auth-utils'],
  css: ['bootstrap/dist/css/bootstrap.min.css'],
})