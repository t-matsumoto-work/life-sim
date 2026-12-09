// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      // 全ページ共通の <html lang> と <title>
      htmlAttrs: { lang: 'ja' },
      title: '住みたい地域さがし',
    },
  },
  css: ['~/assets/styles/main.scss'],
});
