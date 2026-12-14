<script setup lang="ts">
/**
 * A slowly shifting topographic map.
 *
 * Each frame samples a noise field on a coarse grid and traces its contour
 * lines with marching squares. Every fifth line is drawn heavier, the way
 * index contours are on a real map, and the pointer raises a low, wide swell
 * that trails well behind it: the lines lean toward the pointer, they don't
 * ring it.
 *
 * It only works while it is on screen, holds still for people who ask for
 * reduced motion, and has no dependencies.
 */
const props = withDefaults(defineProps<{
  /** Line colour. Defaults to the primary-500 token, which reads on both themes. */
  color?: string
  /** Grid resolution in CSS pixels. Smaller is smoother and costs more. */
  cell?: number
  /** Size of the terrain features in CSS pixels. */
  scale?: number
  /** Elevation between neighbouring lines. */
  interval?: number
  /** Drift speed. 0 draws a still map. */
  speed?: number
  seed?: number
  /** Let the pointer raise a gentle swell that follows it. */
  interactive?: boolean
}>(), {
  cell: 10,
  scale: 440,
  interval: 0.085,
  speed: 1,
  seed: 7,
  interactive: true
})

const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const ready = ref(false)
let teardown = () => {}

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return

  const noise = createNoise3D(props.seed)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
  const color = props.color
    || getComputedStyle(el).getPropertyValue('--ui-color-primary-500').trim()
    || '#668454'

  // The swell stays under two contour intervals high, so it bends the lines
  // near the pointer without stacking rings around it.
  const HILL_RADIUS = 260
  const HILL_HEIGHT = 0.14
  // Share of the remaining distance covered per frame. Low, so the swell
  // drifts after the pointer over a second or two.
  const HILL_FOLLOW = 0.03
  const HILL_FADE = 0.025
  const FRAME_MS = 1000 / 30

  let width = 0
  let height = 0
  let cols = 0
  let rows = 0
  let dpr = 1
  let field = new Float32Array(0)
  let time = props.seed * 3.7
  let last = 0
  let frame = 0
  let onScreen = false
  const hill = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, target: 0 }

  function sample() {
    const { cell, scale } = props
    const stride = cols + 1
    const falloff = 2 * HILL_RADIUS * HILL_RADIUS
    const raised = hill.strength > 0.002

    for (let j = 0; j <= rows; j++) {
      const y = j * cell
      for (let i = 0; i <= cols; i++) {
        const x = i * cell
        let value = noise(x / scale, y / scale, time)
          + 0.45 * noise(x / scale * 2.1 + 31.4, y / scale * 2.1 + 15.9, time * 1.4)
        if (raised) {
          const dx = x - hill.x
          const dy = y - hill.y
          value += hill.strength * HILL_HEIGHT * Math.exp(-(dx * dx + dy * dy) / falloff)
        }
        field[j * stride + i] = value
      }
    }
  }

  function draw() {
    if (!width || !height) return
    sample()

    const { cell, interval } = props
    const stride = cols + 1
    const minor = new Path2D()
    const major = new Path2D()

    for (let j = 0; j < rows; j++) {
      const y0 = j * cell
      for (let i = 0; i < cols; i++) {
        const a = field[j * stride + i]! // top left
        const b = field[j * stride + i + 1]! // top right
        const c = field[(j + 1) * stride + i + 1]! // bottom right
        const d = field[(j + 1) * stride + i]! // bottom left

        // Only the levels that actually cross this cell: usually none or one.
        const from = Math.ceil(Math.min(a, b, c, d) / interval)
        const to = Math.floor(Math.max(a, b, c, d) / interval)
        if (from > to) continue

        const x0 = i * cell
        for (let n = from; n <= to; n++) {
          const level = n * interval
          const shape = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
          if (shape === 0 || shape === 15) continue

          const path = n % 5 === 0 ? major : minor
          // Where the level crosses each edge, by linear interpolation.
          const topX = x0 + cell * (level - a) / (b - a)
          const rightY = y0 + cell * (level - b) / (c - b)
          const bottomX = x0 + cell * (level - d) / (c - d)
          const leftY = y0 + cell * (level - a) / (d - a)
          const x1 = x0 + cell
          const y1 = y0 + cell

          switch (shape) {
            case 1: case 14:
              path.moveTo(x0, leftY)
              path.lineTo(bottomX, y1)
              break
            case 2: case 13:
              path.moveTo(bottomX, y1)
              path.lineTo(x1, rightY)
              break
            case 3: case 12:
              path.moveTo(x0, leftY)
              path.lineTo(x1, rightY)
              break
            case 4: case 11:
              path.moveTo(topX, y0)
              path.lineTo(x1, rightY)
              break
            case 6: case 9:
              path.moveTo(topX, y0)
              path.lineTo(bottomX, y1)
              break
            case 7: case 8:
              path.moveTo(x0, leftY)
              path.lineTo(topX, y0)
              break
            case 5: // saddle
              path.moveTo(x0, leftY)
              path.lineTo(topX, y0)
              path.moveTo(bottomX, y1)
              path.lineTo(x1, rightY)
              break
            case 10: // saddle
              path.moveTo(topX, y0)
              path.lineTo(x1, rightY)
              path.moveTo(x0, leftY)
              path.lineTo(bottomX, y1)
              break
          }
        }
      }
    }

    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx!.clearRect(0, 0, width, height)
    ctx!.strokeStyle = color
    ctx!.lineCap = 'round'
    ctx!.lineWidth = 1
    ctx!.globalAlpha = 0.5
    ctx!.stroke(minor)
    ctx!.lineWidth = 1.5
    ctx!.globalAlpha = 1
    ctx!.stroke(major)

    ready.value = true
  }

  function resize() {
    width = el!.clientWidth
    height = el!.clientHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    el!.width = Math.round(width * dpr)
    el!.height = Math.round(height * dpr)
    cols = Math.ceil(width / props.cell)
    rows = Math.ceil(height / props.cell)
    field = new Float32Array((cols + 1) * (rows + 1))
    draw()
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const elapsed = now - last
    if (elapsed < FRAME_MS) return
    last = now

    time += Math.min(elapsed, 100) / 1000 * 0.03 * props.speed
    hill.x += (hill.targetX - hill.x) * HILL_FOLLOW
    hill.y += (hill.targetY - hill.y) * HILL_FOLLOW
    hill.strength += (hill.target - hill.strength) * HILL_FADE
    draw()
  }

  function play() {
    if (frame || !onScreen || document.hidden || reducedMotion.matches || !props.speed) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function pause() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function sync() {
    pause()
    play()
  }

  function onPointerMove(event: PointerEvent) {
    if (!onScreen || !finePointer.matches) return
    const rect = el!.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height

    // Coming back in: start the hill under the pointer instead of sliding it over.
    if (inside && hill.strength < 0.02) {
      hill.x = x
      hill.y = y
    }
    hill.targetX = x
    hill.targetY = y
    hill.target = inside ? 1 : 0
  }

  const resizer = new ResizeObserver(resize)
  resizer.observe(el)

  const watcher = new IntersectionObserver(([entry]) => {
    onScreen = !!entry?.isIntersecting
    sync()
  })
  watcher.observe(el)

  document.addEventListener('visibilitychange', sync)
  reducedMotion.addEventListener('change', sync)
  if (props.interactive) window.addEventListener('pointermove', onPointerMove, { passive: true })

  teardown = () => {
    pause()
    resizer.disconnect()
    watcher.disconnect()
    document.removeEventListener('visibilitychange', sync)
    reducedMotion.removeEventListener('change', sync)
    window.removeEventListener('pointermove', onPointerMove)
  }
})

onBeforeUnmount(() => teardown())
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    :data-ready="ready"
    class="block size-full opacity-0 transition-opacity duration-1500 ease-out data-[ready=true]:opacity-100"
  />
</template>
