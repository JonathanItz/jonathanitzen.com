<script setup lang="ts">
defineProps<{
  /** Two-digit section number, e.g. "01". */
  index: string
  /** Render the title as this element. Defaults to a span; pass "h2" when it is the section's heading. */
  as?: string
}>()
</script>

<template>
  <div class="flex items-center gap-3 label-mono text-dimmed">
    <span class="text-primary">{{ index }}</span>
    <span
      aria-hidden="true"
      class="h-px w-8 bg-(--ui-border-accented)"
    />
    <component :is="as ?? 'span'">
      <slot />
    </component>
  </div>
</template>
