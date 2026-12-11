<script setup lang="ts">
import { profile } from '~/data/profile'

/*
  Responsive copies of the photo, made by scripts/photo.sh. Below the lg
  breakpoint the whole 4:3 frame is shown; above it, a 4:5 crop around Jon.
*/
const widths = { wide: [640, 960, 1280, 1600], tall: [480, 720, 960] }
const srcset = (crop: keyof typeof widths, format: string) =>
  widths[crop].map(width => `/img/jon-${crop}-${width}.${format} ${width}w`).join(', ')

const sizes = {
  wide: '(min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)',
  tall: '(min-width: 1280px) 512px, 42vw'
}

/* A 20px-wide preview that sits behind the photo until it has loaded. */
const preview = 'url(data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADQAwCdASoUABAAPu1iqU2ppaOiMAgBMB2JZQC+SCHaWOiDBoyDmUAA/q6N4FBFScUQpyvnHOAvFD18fKlErKgQ1fet8wVCUEjUfCGF0pYVMH8d0lykpOfOnZTazJmwAAA=)'

/* The depth map that goes with each crop, for DepthPhoto. */
const depthFor = (src: string) => `/img/jon-${src.includes('-tall-') ? 'tall' : 'wide'}-depth.webp`

/*
  The photo tilts like a card under a mouse pointer, and what is in it shifts
  with depth as if the card were a window. Each frame eases the lean toward the
  pointer, then hands it to CSS as --tilt-x and --tilt-y, which the tilt
  utilities in main.css turn into the rotation, and to DepthPhoto, which
  redraws the photo from that side. lift is 1 while the pointer is over the
  photo and 0 at rest.
*/
const tilt = useTemplateRef<HTMLElement>('tilt')
const depth = useTemplateRef('depth')
const target = { x: 0, y: 0, lift: 0 }
const current = { x: 0, y: 0, lift: 0 }
const axes = ['x', 'y', 'lift'] as const
let frame = 0
let last = 0

function step(now: number) {
  const el = tilt.value
  if (!el) {
    frame = 0
    return
  }

  const ease = 1 - Math.exp(-(now - last) / 110)
  last = now

  let settled = true
  for (const axis of axes) {
    const gap = target[axis] - current[axis]
    if (Math.abs(gap) < 0.001) {
      current[axis] = target[axis]
    } else {
      current[axis] += gap * ease
      settled = false
    }
  }

  el.style.setProperty('--tilt-x', current.x.toFixed(4))
  el.style.setProperty('--tilt-y', current.y.toFixed(4))
  depth.value?.look(current.x, current.y, current.lift)

  frame = settled ? 0 : requestAnimationFrame(step)
}

function run() {
  if (frame) return
  last = performance.now()
  frame = requestAnimationFrame(step)
}

function lean(event: PointerEvent) {
  if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Where the pointer is across the frame, from -1 (left, top) to 1 (right, bottom).
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  target.x = Math.min(1, Math.max(-1, (event.clientX - box.left) / box.width * 2 - 1))
  target.y = Math.min(1, Math.max(-1, (event.clientY - box.top) / box.height * 2 - 1))
  target.lift = 1
  run()
}

function rest() {
  target.x = 0
  target.y = 0
  target.lift = 0
  run()
}

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <section class="relative isolate flex min-h-svh flex-col overflow-clip pt-(--header-height)">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 contour-mask opacity-35 lg:opacity-55 dark:opacity-30 dark:lg:opacity-45"
    >
      <ContourField />
    </div>

    <div class="wrap grid flex-1 items-center gap-x-12 gap-y-12 py-10 lg:grid-cols-12 lg:py-14">
      <div class="lg:col-span-7">
        <p class="flex enter-fade items-center gap-3 label-mono text-muted">
          <span class="h-px w-8 bg-primary" />
          {{ profile.eyebrow }}
        </p>

        <h1 class="mt-7 font-display text-[clamp(4.25rem,2.4rem+7.7vw,9.75rem)]/[0.9] text-highlighted [word-spacing:0.06em]">
          <span class="line-mask">
            <span class="enter-rise [--enter-delay:80]">Hi, I'm</span>
          </span>
          <span class="line-mask">
            <span class="enter-rise font-wonk text-primary [--enter-delay:190]">{{ profile.firstName }}.</span>
          </span>
        </h1>

        <p class="mt-8 max-w-lg enter-fade text-lg/relaxed text-pretty text-muted [--enter-delay:420] sm:text-xl/relaxed">
          {{ profile.tagline }}
        </p>

        <div class="mt-9 flex enter-fade flex-wrap items-center gap-x-7 gap-y-4 [--enter-delay:540]">
          <NuxtLink
            v-if="profile.projects.length"
            :to="{ path: '/', hash: '#work' }"
            class="group inline-flex h-12 items-center gap-3 rounded-full bg-inverted pr-2 pl-6 font-medium text-inverted transition-transform duration-300 ease-out-quint active:scale-[0.97]"
          >
            See my work
            <span class="relative grid size-8 place-items-center overflow-hidden rounded-full bg-primary">
              <UIcon
                name="i-lucide-arrow-down"
                class="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-8"
              />
              <UIcon
                name="i-lucide-arrow-down"
                class="absolute size-4 -translate-y-8 transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
              />
            </span>
          </NuxtLink>

          <NuxtLink
            :to="{ path: '/', hash: '#contact' }"
            class="link-draw font-medium text-highlighted"
          >
            Get in touch
          </NuxtLink>
        </div>
      </div>

      <figure class="lg:col-span-5">
        <div
          ref="tilt"
          class="tilt"
          @pointermove="lean"
          @pointerleave="rest"
          @pointercancel="rest"
        >
          <div
            class="relative tilt-card aspect-4/3 overflow-hidden rounded-[1.75rem] bg-elevated bg-cover bg-position-[25%_50%] shadow-2xl ring-1 ring-default lg:aspect-4/5"
            :style="{ backgroundImage: preview }"
          >
            <div class="absolute inset-0 enter-unveil [--enter-delay:150]">
              <div class="size-full enter-settle [--enter-delay:150]">
                <DepthPhoto
                  ref="depth"
                  :depth-for="depthFor"
                  class="parallax size-full"
                >
                  <picture class="block size-full">
                    <source
                      media="(min-width: 1024px)"
                      type="image/avif"
                      :srcset="srcset('tall', 'avif')"
                      :sizes="sizes.tall"
                      width="960"
                      height="1200"
                    >
                    <source
                      media="(min-width: 1024px)"
                      type="image/webp"
                      :srcset="srcset('tall', 'webp')"
                      :sizes="sizes.tall"
                      width="960"
                      height="1200"
                    >
                    <source
                      type="image/avif"
                      :srcset="srcset('wide', 'avif')"
                      :sizes="sizes.wide"
                    >
                    <source
                      type="image/webp"
                      :srcset="srcset('wide', 'webp')"
                      :sizes="sizes.wide"
                    >
                    <img
                      :src="profile.photo.src"
                      :alt="profile.photo.alt"
                      :width="profile.photo.width"
                      :height="profile.photo.height"
                      fetchpriority="high"
                      decoding="async"
                      class="size-full object-cover"
                    >
                  </picture>
                </DepthPhoto>
              </div>
            </div>
          </div>
        </div>

        <figcaption class="mt-4 flex enter-fade items-baseline justify-between gap-4 label-mono text-dimmed [--enter-delay:700]">
          <span class="flex items-baseline gap-2">
            <span class="whitespace-nowrap text-primary">Fig. 01</span>
            {{ profile.photo.caption }}
          </span>
          <span
            v-if="profile.photo.coordinates"
            class="hidden whitespace-nowrap sm:inline lg:hidden xl:inline"
          >
            {{ profile.photo.coordinates }}
          </span>
        </figcaption>
      </figure>
    </div>

    <div class="wrap pb-8 lg:pb-10">
      <dl class="grid enter-fade gap-x-8 gap-y-5 [--enter-delay:820] sm:grid-cols-3">
        <div
          v-for="fact in profile.facts"
          :key="fact.label"
          class="border-t border-default pt-4"
        >
          <dt class="label-mono text-dimmed">
            {{ fact.label }}
          </dt>
          <dd class="mt-1.5 font-medium text-highlighted">
            {{ fact.value }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
