export default defineNuxtConfig({
  compatibilityDate: '2026-11-30',
  srcDir: '.',
  css: [
    '~/assets/css/global.css',
    '~/assets/css/layout.css',
    '~/assets/css/components.css',
    '~/assets/css/responsive.css',
  ],
  components: [{ path: '~/components', pathPrefix: false }],
  devtools: { enabled: false },
})
