<script setup lang="ts">
/**
 * Gives the photo in its slot depth: near things slide one way and far things
 * the other as the viewpoint moves, the way a spatial photo does on a phone.
 *
 * It needs a depth map of the photo (a greyscale copy, white where it is
 * near; scripts/photo.sh makes them). A WebGL canvas over the image redraws it
 * from the viewpoint its parent passes to look().
 *
 * At rest the canvas shows exactly what the image does. Without WebGL or a
 * mouse, or before the depth map has loaded, the image is simply left showing.
 */
const props = withDefaults(defineProps<{
  /** The URL of the depth map for the image at a given URL. */
  depthFor: (src: string) => string
  /** How far the nearest and farthest things slide apart, as a fraction of the frame's width. */
  strength?: number
}>(), {
  strength: 0.05
})

const VERTEX = `
attribute vec2 position;
varying vec2 uv;

void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`

/*
  Something at height h (0 far, 1 near) is drawn shift * (h - FOCUS) away from
  where it is in the photo, so things at FOCUS stay put. For each pixel, walk
  down from the nearest height until the photo's surface rises to meet the
  walk: that is the first thing the eye would hit, so near things cover far ones.
*/
const FRAGMENT = `
precision highp float;

uniform sampler2D photo;
uniform sampler2D depth;
uniform vec2 scale;
uniform vec2 shift;
varying vec2 uv;

const float FOCUS = 0.5;
const int STEPS = 24;

void main() {
  vec2 at = 0.5 + (uv - 0.5) * scale;
  float height = 1.0;
  float gap = texture2D(depth, at - shift * (height - FOCUS)).r - height;

  for (int i = 0; i < STEPS; i++) {
    float lower = height - 1.0 / float(STEPS);
    float lowerGap = texture2D(depth, at - shift * (lower - FOCUS)).r - lower;
    if (lowerGap >= 0.0) {
      height = mix(height, lower, gap / min(gap - lowerGap, -0.0001));
      break;
    }
    height = lower;
    gap = lowerGap;
  }

  gl_FragColor = texture2D(photo, at - shift * (height - FOCUS));
}`

const root = useTemplateRef<HTMLElement>('root')
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const ready = ref(false)
const view = { x: 0, y: 0, lift: 0 }
let draw = () => {}
let teardown = () => {}

defineExpose({
  /**
   * Redraws the photo as seen from the pointer. x and y say where the pointer
   * is across the frame, from -1 (left, top) to 1 (right, bottom); lift runs
   * from 0 at rest to 1 while the photo is hovered.
   */
  look(x: number, y: number, lift: number) {
    view.x = x
    view.y = y
    view.lift = lift
    draw()
  }
})

onMounted(() => {
  const el = canvas.value
  const img = root.value?.querySelector('img')
  if (!el || !img || !matchMedia('(hover: hover) and (pointer: fine)').matches) return

  const gl = el.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)

  // One triangle, big enough to cover the canvas.
  const position = gl.getAttribLocation(program, 'position')
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const names = ['photo', 'depth']
  names.forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.uniform1i(gl.getUniformLocation(program, name), unit)
  })
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

  const scale = gl.getUniformLocation(program, 'scale')
  const shift = gl.getUniformLocation(program, 'shift')
  let loaded = false
  let pending: HTMLImageElement | undefined

  function upload(name: string, source: HTMLImageElement) {
    gl!.activeTexture(gl!.TEXTURE0 + names.indexOf(name))
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, source)
  }

  /* Runs again when the browser swaps the image for another crop or size. */
  function load() {
    if (!img!.complete || !img!.naturalWidth) return

    const map = new Image()
    pending = map
    map.onload = () => {
      if (pending !== map || gl!.isContextLost()) return
      upload('photo', img!)
      upload('depth', map)
      loaded = true
      ready.value = true
      draw()
    }
    map.src = props.depthFor(img!.currentSrc || img!.src)
  }

  draw = () => {
    if (!loaded || !el.width || !el.height) return

    // The share of the photo that the frame shows on each axis, as object-fit: cover crops it.
    const frame = el.width / el.height
    const shape = img.naturalWidth / img.naturalHeight
    const coverX = Math.min(1, frame / shape)
    const coverY = Math.min(1, shape / frame)

    // Push in while hovered, by just enough that nothing slides in from beyond the photo's edges.
    const zoom = 1 - props.strength * Math.max(1, frame) * view.lift

    gl.uniform2f(scale, coverX * zoom, coverY * zoom)
    // Near things lean toward the pointer, by the same distance on both axes.
    gl.uniform2f(shift, view.x * props.strength * coverX, -view.y * props.strength * frame * coverY)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    el!.width = Math.round(el!.clientWidth * dpr)
    el!.height = Math.round(el!.clientHeight * dpr)
    gl!.viewport(0, 0, el!.width, el!.height)
    draw()
  }

  /* Rare, and not worth rebuilding for: go back to the plain image. */
  function lost() {
    loaded = false
    ready.value = false
  }

  const resizer = new ResizeObserver(resize)
  resizer.observe(el)
  img.addEventListener('load', load)
  el.addEventListener('webglcontextlost', lost)
  load()

  teardown = () => {
    draw = () => {}
    pending = undefined
    resizer.disconnect()
    img.removeEventListener('load', load)
    el.removeEventListener('webglcontextlost', lost)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
})

onBeforeUnmount(() => teardown())
</script>

<template>
  <div
    ref="root"
    class="relative"
  >
    <slot />
    <canvas
      ref="canvas"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 size-full"
      :class="{ invisible: !ready }"
    />
  </div>
</template>
