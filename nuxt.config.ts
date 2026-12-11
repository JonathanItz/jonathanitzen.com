// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      link: [
        // Both cuts of the display face are in the first screen, so fetch them early.
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/fraunces-latin.woff2', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/fraunces-latin-italic-display.woff2', crossorigin: 'anonymous' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  ui: {
    // Only ship the Nuxt UI theme for the colours and components the site uses.
    theme: {
      colors: ['primary']
    },
    experimental: {
      componentDetection: true
    },
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      // Self-hosted in public/fonts, with @font-face rules in main.css, to keep the
      // variable axes (optical size, softness) that the headings lean on.
      { name: 'Fraunces', provider: 'none' },
      { name: 'Public Sans', provider: 'google', weights: ['400 700'], styles: ['normal'] },
      { name: 'DM Mono', provider: 'google', weights: [400, 500], styles: ['normal'] }
    ]
  }
})
