<script setup lang="ts">
import { profile } from '~/data/profile'

// The browser chrome follows the site's theme, not the system's.
const colorMode = useColorMode()

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: () => colorMode.value === 'dark' ? '#0D100C' : '#F6F5EF' }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = profile.name
const description = profile.tagline

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterCard: 'summary'
})

onMounted(() => {
  // For whoever opens the console.
  console.info(
    '%cHi.%c The contour lines are marching squares over Perlin noise, drawn on a canvas. Try moving your pointer across them.',
    'font: italic 600 1.25rem Georgia, serif; color: #668454',
    'font: inherit'
  )
})
</script>

<template>
  <div>
    <a
      href="#main"
      class="fixed top-3 left-3 z-100 -translate-y-20 rounded-full bg-inverted px-5 py-2.5 text-sm font-medium text-inverted transition-transform duration-300 ease-out-quint focus-visible:translate-y-0"
    >
      Skip to content
    </a>

    <SiteHeader />

    <main
      id="main"
      tabindex="-1"
      class="outline-none"
    >
      <span
        id="top"
        aria-hidden="true"
      />
      <NuxtPage />
    </main>
  </div>
</template>
