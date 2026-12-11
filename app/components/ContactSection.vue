<script setup lang="ts">
import { profile } from '~/data/profile'

/* Set the last word of the heading in the italic, like the hero. */
const headingWords = profile.contact.heading.trim().split(/\s+/)
const headingAccent = headingWords.pop()
const headingStart = headingWords.join(' ')

const year = new Date().getFullYear()
</script>

<template>
  <section
    id="contact"
    class="px-2 pb-2 sm:px-3 sm:pb-3"
  >
    <div
      data-panel
      class="relative isolate overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]"
    >
      <div
        aria-hidden="true"
        data-panel-contours
        class="pointer-events-none absolute inset-0 -z-10 opacity-40"
      >
        <ContourField
          :seed="23"
          :scale="380"
          color="#86A073"
        />
      </div>

      <div class="wrap flex flex-col items-center pt-24 pb-20 text-center lg:pt-36 lg:pb-28">
        <SectionLabel index="03">
          Contact
        </SectionLabel>

        <h2 class="mt-8 font-display text-[clamp(4rem,1.8rem+11vw,12.5rem)]/[0.88]">
          {{ headingStart }} <span class="font-wonk text-primary">{{ headingAccent }}</span>
        </h2>

        <p class="mt-10 max-w-md text-lg/relaxed text-pretty text-dimmed lg:mt-12">
          {{ profile.contact.text }}
        </p>

        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <a
            v-for="(link, index) in profile.links"
            :key="link.label"
            :href="link.href"
            :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
            rel="noopener"
            data-panel-button
            class="group inline-flex h-13 items-center gap-2.5 rounded-full px-6 font-medium transition duration-300 ease-out-quint active:scale-[0.97]"
            :data-primary="index === 0"
          >
            <UIcon
              :name="link.icon"
              class="size-5"
            />
            {{ link.label }}
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 opacity-60 transition duration-300 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </a>
        </div>
      </div>

      <footer class="border-t">
        <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 label-mono text-dimmed">
          <p>© {{ year }} {{ profile.name }}</p>
          <!-- <p class="hidden md:block">
            Set in Fraunces, Public Sans &amp; DM Mono
          </p> -->
          <NuxtLink
            :to="{ path: '/', hash: '#top' }"
            class="group inline-flex items-center gap-2 transition-colors duration-300"
          >
            Back to top
            <UIcon
              name="i-lucide-arrow-up"
              class="size-3.5 transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5"
            />
          </NuxtLink>
        </div>
      </footer>
    </div>
  </section>
</template>

<style scoped>
/*
  The panel is dark in both themes, so it re-points the handful of theme
  tokens its contents use instead of styling each one by hand.
*/
[data-panel] {
  --panel-text: var(--color-moss-50);
  --ui-primary: var(--color-moss-300);
  --ui-text-dimmed: color-mix(in oklab, var(--panel-text) 68%, transparent);
  --ui-border-accented: color-mix(in oklab, var(--panel-text) 30%, transparent);

  color: var(--panel-text);
  background:
    radial-gradient(90% 70% at 50% 0%, color-mix(in oklab, var(--color-moss-700) 38%, transparent), transparent 70%),
    var(--panel-bg);
  box-shadow: inset 0 0 0 1px var(--panel-edge);
}

/* Rises into place as it enters. Tied to its own entry, so it always finishes. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-panel] {
      animation: panel-in linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 55%;
    }
  }
}

@keyframes panel-in {
  from {
    opacity: 0.4;
    transform: translateY(3rem) scale(0.96);
  }
}

/* Quieter contours behind the words. */
[data-panel-contours] {
  mask-image: radial-gradient(60% 50% at 50% 46%, rgb(0 0 0 / 0.35), black 100%);
}

footer {
  border-color: color-mix(in oklab, var(--panel-text) 12%, transparent);
}

footer a:hover {
  color: var(--panel-text);
}

[data-panel-button] {
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--panel-text) 26%, transparent);
}

[data-panel-button]:hover {
  background: color-mix(in oklab, var(--panel-text) 9%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--panel-text) 45%, transparent);
}

[data-panel-button][data-primary='true'] {
  color: var(--color-moss-950);
  background: var(--color-moss-200);
  box-shadow: none;
}

[data-panel-button][data-primary='true']:hover {
  background: var(--color-moss-50);
}
</style>
