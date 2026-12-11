<script setup lang="ts">
import { profile } from '~/data/profile'

/* The first paragraph is set large and inks in word by word; the rest follow as body copy. */
const [lead = '', ...rest] = profile.about
const words = lead.split(/\s+/).filter(Boolean)
</script>

<template>
  <section
    id="about"
    class="border-t border-default py-24 lg:py-36"
  >
    <div class="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div class="lg:col-span-3">
        <SectionLabel
          index="01"
          as="h2"
          class="lg:sticky lg:top-28"
        >
          About
        </SectionLabel>
      </div>

      <div class="lg:col-span-9">
        <p class="ink-passage font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)]/[1.12] text-pretty text-highlighted">
          <template
            v-for="(word, index) in words"
            :key="index"
          >
            <span
              class="ink-word"
              :style="{ '--at': (index / Math.max(words.length - 1, 1)).toFixed(3) }"
            >{{ word }}</span>{{ ' ' }}
          </template>
        </p>

        <div
          v-if="rest.length"
          class="mt-12 max-w-xl space-y-5 text-lg/relaxed text-pretty text-muted lg:mt-16"
        >
          <p
            v-for="paragraph in rest"
            :key="paragraph"
            class="reveal"
          >
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
