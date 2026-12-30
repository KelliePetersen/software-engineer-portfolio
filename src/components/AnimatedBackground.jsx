import { useEffect, useRef } from 'react'

const FADE_MS = 250

const permutation = new Uint8Array(512)
{
  const p = [...Array(256).keys()]
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  for (let i = 0; i < 512; i++) permutation[i] = p[i & 255]
}

function hash(x, y, z) {
  const p = permutation
  return p[(p[(p[x & 255] + y) & 255] + z) & 255] / 255
}

function smooth(t) {
  return t * t * (3 - 2 * t)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

// Smooth value noise in three dimensions; the third is time, so the landscape shifts slowly
function noise(x, y, z) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const zi = Math.floor(z)
  const xf = smooth(x - xi)
  const yf = smooth(y - yi)
  const zf = smooth(z - zi)
  const v = (dx, dy, dz) => hash(xi + dx, yi + dy, zi + dz)
  return lerp(
    lerp(
      lerp(v(0, 0, 0), v(1, 0, 0), xf),
      lerp(v(0, 1, 0), v(1, 1, 0), xf),
      yf
    ),
    lerp(
      lerp(v(0, 0, 1), v(1, 0, 1), xf),
      lerp(v(0, 1, 1), v(1, 1, 1), xf),
      yf
    ),
    zf
  )
}

function toRgb(hex) {
  const n = parseInt(hex.trim().slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

function blend(from, to, t, alpha) {
  const [r, g, b] = from.map((v, i) => Math.round(v + (to[i] - v) * t))
  return `rgba(${r},${g},${b},${alpha})`
}

function drawDots(ctx, { width, height, time, pointer, colors }) {
  const gap = 26
  const reach = 170
  const baseAlpha = colors.dark ? 0.07 : 0.16
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      const dx = x - pointer.x
      const dy = y - pointer.y
      const distance = Math.hypot(dx, dy)
      const near = Math.max(0, 1 - distance / reach) ** 2 * pointer.strength
      const wave = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.008 - time * 0.9)
      // Dots near the pointer part around it
      const push = (near * 9) / (distance || 1)
      ctx.fillStyle = blend(
        colors.text,
        colors.primary,
        Math.min(1, near * 1.6),
        baseAlpha + wave * 0.06 + near * 0.6
      )
      ctx.beginPath()
      ctx.arc(x + dx * push, y + dy * push, 1.05 + near * 2.3, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

// Marching squares: which edges of a cell a contour crosses, by which corners are above the level
const CONTOUR_EDGES = [
  [],
  [[3, 0]],
  [[0, 1]],
  [[3, 1]],
  [[1, 2]],
  [
    [3, 0],
    [1, 2],
  ],
  [[0, 2]],
  [[3, 2]],
  [[3, 2]],
  [[0, 2]],
  [
    [0, 1],
    [3, 2],
  ],
  [[1, 2]],
  [[3, 1]],
  [[0, 1]],
  [[3, 0]],
  [],
]

function drawTopography(ctx, { width, height, time, pointer, colors }) {
  const cell = 16
  const levels = 11
  const hill = 120
  const cols = Math.ceil(width / cell) + 1
  const rows = Math.ceil(height / cell) + 1
  const field = new Float32Array(cols * rows)
  const z = time * 0.06

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cell
      const y = j * cell
      const dx = x - pointer.x
      const dy = y - pointer.y
      field[j * cols + i] =
        noise(x * 0.0022, y * 0.0022, z) * 0.7 +
        noise(x * 0.006, y * 0.006, z + 7) * 0.3 +
        Math.exp(-(dx * dx + dy * dy) / (2 * hill * hill)) *
          0.42 *
          pointer.strength
    }
  }

  const baseAlpha = colors.dark ? 0.09 : 0.11
  const base = blend(colors.text, colors.text, 0, baseAlpha)
  let stroke = base
  if (pointer.strength > 0.01) {
    stroke = ctx.createRadialGradient(
      pointer.x,
      pointer.y,
      0,
      pointer.x,
      pointer.y,
      hill * 2
    )
    stroke.addColorStop(
      0,
      blend(
        colors.text,
        colors.primary,
        pointer.strength,
        baseAlpha + 0.8 * pointer.strength
      )
    )
    stroke.addColorStop(
      0.35,
      blend(
        colors.text,
        colors.primary,
        pointer.strength * 0.8,
        baseAlpha + 0.35 * pointer.strength
      )
    )
    stroke.addColorStop(1, base)
  }
  ctx.strokeStyle = stroke
  ctx.lineWidth = 1

  for (let level = 1; level < levels; level++) {
    const threshold = level / levels
    ctx.beginPath()
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const corners = [
          field[j * cols + i],
          field[j * cols + i + 1],
          field[(j + 1) * cols + i + 1],
          field[(j + 1) * cols + i],
        ]
        const index =
          (corners[0] > threshold) |
          ((corners[1] > threshold) << 1) |
          ((corners[2] > threshold) << 2) |
          ((corners[3] > threshold) << 3)
        if (index === 0 || index === 15) continue

        const x = i * cell
        const y = j * cell
        const along = (a, b) =>
          (threshold - corners[a]) / (corners[b] - corners[a])
        const edges = [
          () => [x + cell * along(0, 1), y],
          () => [x + cell, y + cell * along(1, 2)],
          () => [x + cell * along(3, 2), y + cell],
          () => [x, y + cell * along(0, 3)],
        ]
        for (const [from, to] of CONTOUR_EDGES[index]) {
          ctx.moveTo(...edges[from]())
          ctx.lineTo(...edges[to]())
        }
      }
    }
    ctx.stroke()
  }
}

const VARIANTS = { dots: drawDots, topography: drawTopography }

function AnimatedBackground({ variant }) {
  const canvasRef = useRef(null)
  const variantRef = useRef(variant)
  const redrawRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
    const follow = animate && window.matchMedia('(pointer: fine)').matches
    const target = { x: 0, y: 0, active: false }
    const pointer = { x: 0, y: 0, strength: 0 }
    const start = performance.now()
    let width = 0
    let height = 0
    let colors
    let rafId = null

    function readColors() {
      const style = getComputedStyle(document.documentElement)
      colors = {
        text: toRgb(style.getPropertyValue('--text')),
        primary: toRgb(style.getPropertyValue('--primary')),
        dark: document.documentElement.dataset.theme === 'dark',
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height)
      VARIANTS[variantRef.current](ctx, {
        width,
        height,
        time,
        pointer,
        colors,
      })
    }

    function frame(now) {
      // Nothing behind an open dialog should react
      const active = target.active && !document.querySelector('dialog[open]')
      pointer.x += (target.x - pointer.x) * 0.12
      pointer.y += (target.y - pointer.y) * 0.12
      pointer.strength += ((active ? 1 : 0) - pointer.strength) * 0.06
      draw((now - start) / 1000)
      rafId = requestAnimationFrame(frame)
    }

    function redraw() {
      if (!animate) draw(0)
    }

    function onPointerMove(e) {
      if (!target.active) {
        pointer.x = e.clientX
        pointer.y = e.clientY
      }
      target.x = e.clientX
      target.y = e.clientY
      target.active = true
    }

    function onPointerLeave() {
      target.active = false
    }

    function onResize() {
      resize()
      redraw()
    }

    readColors()
    resize()
    redrawRef.current = redraw
    if (animate) rafId = requestAnimationFrame(frame)
    else draw(0)

    const themeObserver = new MutationObserver(() => {
      readColors()
      redraw()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    window.addEventListener('resize', onResize)
    if (follow) {
      window.addEventListener('pointermove', onPointerMove)
      document.documentElement.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener(
        'pointerleave',
        onPointerLeave
      )
      redrawRef.current = null
    }
  }, [])

  // Fade out, swap the drawing, fade back in
  useEffect(() => {
    const canvas = canvasRef.current
    if (variantRef.current === variant) {
      canvas.style.opacity = ''
      return
    }
    canvas.style.opacity = '0'
    const id = setTimeout(() => {
      variantRef.current = variant
      redrawRef.current?.()
      canvas.style.opacity = ''
    }, FADE_MS)
    return () => clearTimeout(id)
  }, [variant])

  return (
    <canvas ref={canvasRef} className="background-canvas" aria-hidden="true" />
  )
}

export default AnimatedBackground
