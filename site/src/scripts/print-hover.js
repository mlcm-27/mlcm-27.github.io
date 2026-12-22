import { printStep } from './screen.js'

// The CSS print stays visible until a mouse or pen reaches it.
const ink = document.querySelector('.print-ink')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const image = new Image()
let canvas, ctx, source, output, size
let pointerX = 0, pointerY = 0, pressure = 0, hovering = false, frame = 0, previous = 0

function prepare() {
  canvas = document.createElement('canvas')
  size = canvas.width = canvas.height = image.naturalWidth
  ctx = canvas.getContext('2d')
  ctx.drawImage(image, 0, 0)
  source = ctx.getImageData(0, 0, size, size)
  // Only the small patch under the pointer is drawn over the CSS mask.
  const width = canvas.width = canvas.height = Math.round(size * .32)
  canvas.style.width = canvas.style.height = width / size * 100 + '%'
  ctx.fillStyle = getComputedStyle(ink).color
  ctx.fillRect(0, 0, width, width)
  output = ctx.getImageData(0, 0, width, width)
  ink.append(canvas)
}

// Bend the original dots outward with a small twist. Only resample the
// alpha channel within the pointer radius, keeping the edges undisturbed.
function distort() {
  const a = source.data, b = output.data
  const width = output.width, radius = width / 2
  const left = Math.round(pointerX * size - radius)
  const top = Math.round(pointerY * size - radius)
  canvas.style.left = left / size * 100 + '%'
  canvas.style.top = top / size * 100 + '%'
  canvas.style.opacity = Math.min(1, pressure * 3)
  for (let j = 0; j < width; j++) {
    for (let i = 0; i < width; i++) {
      const dx = i - radius, dy = j - radius
      const fade = 1 - (dx * dx + dy * dy) / (radius * radius)
      if (fade <= 0) continue
      const index = 4 * (j * width + i) + 3
      b[index] = 0
      const push = pressure * fade * fade
      const sx = left + i - push * (.32 * dx - .2 * dy)
      const sy = top + j - push * (.32 * dy + .2 * dx)
      if (sx < 0 || sy < 0 || sx >= size - 1 || sy >= size - 1) continue
      const u = sx % 1, v = sy % 1
      const p = 4 * (Math.floor(sy) * size + Math.floor(sx)) + 3
      const q = p + size * 4
      const row = a[p] * (1 - u) + a[p + 4] * u
      const next = a[q] * (1 - u) + a[q + 4] * u
      // Open gaps between the dots where solid shadows would hide the twist.
      const pitch = 2 * printStep
      const along = (sx + sy) % pitch - printStep
      const across = (sx - sy + size) % pitch - printStep
      const distance = Math.sqrt((along * along + across * across) * .5)
      const coverage = printStep * (1 - .48 * push) + 1 - distance
      b[index] = (row * (1 - v) + next * v) * Math.min(1, coverage)
    }
  }
  ctx.putImageData(output, 0, 0)
}

function stop() {
  cancelAnimationFrame(frame)
  frame = previous = pressure = 0
  hovering = false
  canvas?.remove()
  canvas = ctx = source = output = null
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(draw)
}

function draw(now) {
  frame = 0
  const target = hovering ? 1 : 0
  const dt = Math.min(50, now - previous)
  previous = now
  pressure += (target - pressure) * (1 - Math.exp(-dt / 96))
  if (Math.abs(pressure - target) < .005) pressure = target
  if (!pressure) return stop()
  if (!canvas) prepare()
  distort()
  if (pressure !== target) schedule()
}

function track(event) {
  if (!motion.matches || event.pointerType === 'touch') return
  pointerX = event.offsetX / ink.clientWidth
  pointerY = event.offsetY / ink.clientHeight
  hovering = true
  if (!image.src) image.src = ink.dataset.src
  if (image.complete && image.naturalWidth) schedule()
}
ink.addEventListener('pointerenter', track)
ink.addEventListener('pointermove', track)
image.onload = () => {
  if (!hovering) return
  schedule()
}
ink.addEventListener('pointerleave', () => {
  hovering = false
  if (canvas) schedule()
})
motion.addEventListener('change', stop)
document.addEventListener('mlcm-theme', stop)
document.addEventListener('visibilitychange', stop)
window.addEventListener('pagehide', stop)
