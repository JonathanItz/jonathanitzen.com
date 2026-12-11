<script setup lang="ts">
/**
 * Light/dark switch. Where the browser supports view transitions, the new
 * theme opens out from the button in a circle; elsewhere it just switches.
 */
const colorMode = useColorMode()

async function toggle(event: MouseEvent) {
  const next = colorMode.value === 'dark' ? 'light' : 'dark'
  const apply = async () => {
    colorMode.preference = next
    await nextTick()
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reducedMotion) {
    await apply()
    return
  }

  const button = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const x = button.left + button.width / 2
  const y = button.top + button.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  await document.startViewTransition(apply).ready

  document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
  )
}
</script>

<template>
  <button
    type="button"
    aria-label="Switch between light and dark theme"
    class="grid size-9 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-elevated hover:text-highlighted"
    @click="toggle"
  >
    <UIcon
      name="i-lucide-sun"
      class="col-start-1 row-start-1 size-4.5 scale-100 rotate-0 transition duration-500 ease-out-quint dark:scale-0 dark:-rotate-90"
    />
    <UIcon
      name="i-lucide-moon"
      class="col-start-1 row-start-1 size-4.5 scale-0 rotate-90 transition duration-500 ease-out-quint dark:scale-100 dark:rotate-0"
    />
  </button>
</template>
