<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { id: 'about', label: 'About' },
  ...(profile.projects.length ? [{ id: 'work', label: 'Work' }] : []),
  { id: 'contact', label: 'Contact' }
]

/** The section under the middle of the viewport, if any. */
const active = ref<string>()
/** The link under the pointer or keyboard focus, which the pill follows first. */
const hovered = ref<string>()
const current = computed(() => hovered.value ?? active.value)

const nav = useTemplateRef<HTMLElement>('nav')
const pill = ref({ left: 0, width: 0, visible: false })

function movePill() {
  const link = current.value && nav.value?.querySelector<HTMLElement>(`[data-link="${current.value}"]`)
  pill.value = link
    ? { left: link.offsetLeft, width: link.offsetWidth, visible: true }
    : { ...pill.value, visible: false }
}

watch(current, movePill, { flush: 'post' })

onMounted(() => {
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = entry.target.id
      else if (active.value === entry.target.id) active.value = undefined
    }
  }, { rootMargin: '-45% 0px -55% 0px' })

  for (const { id } of links) {
    const section = document.getElementById(id)
    if (section) spy.observe(section)
  }

  // Web fonts change the link widths after first paint.
  const resizer = new ResizeObserver(movePill)
  if (nav.value) resizer.observe(nav.value)

  onBeforeUnmount(() => {
    spy.disconnect()
    resizer.disconnect()
  })
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 h-(--header-height)">
    <div class="wrap flex h-full items-center justify-between gap-4">
      <NuxtLink
        to="/"
        class="group flex items-center gap-3 rounded-lg"
        :aria-label="`${profile.name}, home`"
      >
        <span
          aria-hidden="true"
          class="grid size-9 place-items-center rounded-xl bg-primary font-serif text-xl/none font-semibold text-inverted transition-transform duration-500 ease-out-expo group-hover:-rotate-8"
        >
          {{ profile.name.charAt(0) }}
        </span>
        <span class="hidden font-serif text-lg font-medium tracking-tight text-highlighted sm:block">
          {{ profile.name }}
        </span>
      </NuxtLink>

      <div class="flex items-center gap-1 rounded-full border border-default bg-default/60 p-1 backdrop-blur-md">
        <nav
          ref="nav"
          aria-label="Sections"
          class="relative flex"
          @pointerleave="hovered = undefined"
          @focusout="hovered = undefined"
        >
          <span
            aria-hidden="true"
            class="absolute inset-y-0 left-0 rounded-full bg-elevated transition-[translate,width,opacity] duration-500 ease-out-expo"
            :class="pill.visible ? 'opacity-100' : 'opacity-0'"
            :style="{ translate: `${pill.left}px 0`, width: `${pill.width}px` }"
          />
          <NuxtLink
            v-for="link in links"
            :key="link.id"
            :to="{ path: '/', hash: `#${link.id}` }"
            :data-link="link.id"
            :aria-current="active === link.id ? 'location' : undefined"
            class="relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300 sm:px-4"
            :class="current === link.id ? 'text-highlighted' : 'text-muted'"
            @pointerenter="hovered = link.id"
            @focus="hovered = link.id"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <span
          aria-hidden="true"
          class="h-4 w-px bg-(--ui-border-accented)"
        />

        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<style scoped>
/* The bar is clear over the hero and frosts over as the page scrolls under it. */
header::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-bottom: 1px solid var(--ui-border);
  background: color-mix(in oklab, var(--ui-bg) 78%, transparent);
  backdrop-filter: blur(16px) saturate(1.5);
}

@supports (animation-timeline: scroll()) {
  header::before {
    animation: frost linear both;
    animation-timeline: scroll(root);
    animation-range: 0 6rem;
  }
}

@keyframes frost {
  from {
    opacity: 0;
  }
}
</style>
