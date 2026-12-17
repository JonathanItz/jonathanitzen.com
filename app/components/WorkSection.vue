<script setup lang="ts">
import { profile } from '~/data/profile'

const number = (index: number) => String(index + 1).padStart(2, '0')

/** "https://www.kregtool.com/academy" → "kregtool.com/academy" */
function address(href: string) {
  try {
    const { hostname, pathname } = new URL(href)
    return hostname.replace(/^www\./, '') + pathname.replace(/\/$/, '')
  } catch {
    return href
  }
}
</script>

<template>
  <section
    id="work"
    class="border-t border-default py-24 lg:py-36"
  >
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <SectionLabel index="02">
            Work
          </SectionLabel>
          <h2 class="mt-6 reveal font-display text-[clamp(2.75rem,1.9rem+3.6vw,5.5rem)]/[0.95] text-highlighted">
            Selected <span class="font-wonk text-primary">work</span>
          </h2>
        </div>
        <p class="reveal label-mono text-dimmed">
          {{ number(profile.projects.length - 1) }} projects
        </p>
      </div>

      <ul
        data-work-list
        class="mt-14 border-b border-default lg:mt-20"
      >
        <li
          v-for="(project, index) in profile.projects"
          :key="project.title"
          class="reveal"
        >
          <component
            :is="project.href ? 'a' : 'div'"
            :href="project.href"
            :target="project.href ? '_blank' : undefined"
            :rel="project.href ? 'noopener' : undefined"
            data-work-row
            class="group relative grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-4 border-t border-default py-7 lg:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)_3rem] lg:gap-x-8 lg:py-10"
          >
            <span class="pt-2.5 label-mono text-dimmed transition-colors duration-300 group-hover:text-primary lg:pt-4">
              {{ number(index) }}
            </span>

            <div class="min-w-0">
              <h3
                data-work-title
                class="font-display text-3xl/[1.05] text-highlighted sm:text-4xl/[1.05] lg:text-5xl/[1.05]"
              >
                {{ project.title }}
              </h3>
              <p
                v-if="project.href"
                class="mt-2.5 font-mono text-xs text-dimmed transition-colors duration-300 group-hover:text-primary"
              >
                {{ address(project.href) }}
              </p>
            </div>

            <div class="col-span-2 col-start-2 row-start-2 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:pt-2">
              <p class="max-w-xl text-pretty text-muted">
                {{ project.description }}
              </p>
              <ul
                v-if="project.tags?.length"
                class="mt-5 flex flex-wrap gap-1.5"
              >
                <li
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-full border border-muted px-2.5 py-1 font-mono text-[0.6875rem]/none text-toned"
                >
                  {{ tag }}
                </li>
              </ul>
            </div>

            <span
              v-if="project.href"
              aria-hidden="true"
              class="relative col-start-3 row-start-1 grid size-10 place-items-center overflow-hidden rounded-full border border-muted text-highlighted transition-colors duration-500 ease-out-expo group-hover:border-primary group-hover:bg-primary group-hover:text-inverted lg:col-start-4 lg:size-12"
            >
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-10 group-hover:-translate-y-10"
              />
              <UIcon
                name="i-lucide-arrow-up-right"
                class="absolute size-5 -translate-x-10 translate-y-10 transition-transform duration-500 ease-out-expo group-hover:translate-0"
              />
            </span>
          </component>
        </li>
      </ul>

      <div
        v-if="profile.otherSites.length"
        class="mt-12 grid reveal gap-x-8 gap-y-5 lg:grid-cols-[4rem_minmax(0,1fr)]"
      >
        <span
          aria-hidden="true"
          class="hidden lg:block"
        />
        <div>
          <h3 class="label-mono text-dimmed">
            Other sites I've worked on
          </h3>
          <ul class="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            <li
              v-for="site in profile.otherSites"
              :key="site.label"
            >
              <a
                :href="site.href"
                target="_blank"
                rel="noopener"
                class="group inline-flex items-center gap-1 font-medium text-highlighted"
              >
                <span class="link-draw">{{ site.label }}</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 text-dimmed transition duration-300 ease-out-quint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* A moss rule that draws across the top of the row you are on. */
[data-work-row]::before {
  content: '';
  position: absolute;
  inset: -1px 0 auto;
  height: 1px;
  background: var(--ui-primary);
  scale: 0 1;
  transform-origin: 0 50%;
  transition: scale 0.7s var(--ease-out-expo);
}

[data-work-row] {
  transition: opacity 0.4s var(--ease-out-quint);
}

/* The title softens its serifs and steps aside: Fraunces' SOFT axis, animated. */
[data-work-title] {
  font-variation-settings: 'SOFT' 0, 'WONK' 0;
  transition:
    font-variation-settings 0.6s var(--ease-out-quint),
    translate 0.6s var(--ease-out-expo);
}

@media (hover: hover) {
  a[data-work-row]:hover::before,
  a[data-work-row]:focus-visible::before {
    scale: 1 1;
  }

  a[data-work-row]:hover [data-work-title],
  a[data-work-row]:focus-visible [data-work-title] {
    font-variation-settings: 'SOFT' 100, 'WONK' 0;
    translate: 0.625rem 0;
  }

  /* Everything else steps back while one row has your attention. */
  [data-work-list]:has(a[data-work-row]:hover) [data-work-row]:not(:hover) {
    opacity: 0.4;
  }
}
</style>
