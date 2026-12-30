import { useEffect } from 'react'

// Elements marked data-magnetic drift towards a nearby pointer and ease back when it leaves.
// data-magnetic is the pull, as a fraction of the pointer's distance from the element's centre;
// data-magnetic-reach is how far outside the element, in px, the pull starts.
// The offset goes in --magnet-x/--magnet-y, which global.css turns into a transform.
export default function useMagnetic() {
  useEffect(() => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const offsets = new Map()
    let pointer = null
    let rafId = null

    function frame() {
      rafId = null
      let moving = false

      // Elements from a page that has been swapped out
      for (const el of offsets.keys()) if (!el.isConnected) offsets.delete(el)

      for (const el of document.querySelectorAll('[data-magnetic]')) {
        const offset = offsets.get(el) ?? { x: 0, y: 0 }
        // The rect includes the current offset; take it back out to measure from where the element really sits
        const rect = el.getBoundingClientRect()
        let targetX = 0
        let targetY = 0

        if (pointer) {
          const dx = pointer.x - (rect.left - offset.x + rect.width / 2)
          const dy = pointer.y - (rect.top - offset.y + rect.height / 2)
          const outside = Math.hypot(
            Math.max(Math.abs(dx) - rect.width / 2, 0),
            Math.max(Math.abs(dy) - rect.height / 2, 0)
          )
          const reach = Number(el.dataset.magneticReach) || 40
          if (outside < reach) {
            // Full pull over the element, fading to nothing at the edge of its reach
            const pull = Number(el.dataset.magnetic) * (1 - outside / reach)
            targetX = dx * pull
            targetY = dy * pull
          }
        }

        offset.x += (targetX - offset.x) * 0.2
        offset.y += (targetY - offset.y) * 0.2
        if (
          Math.abs(targetX - offset.x) > 0.05 ||
          Math.abs(targetY - offset.y) > 0.05
        ) {
          moving = true
        } else {
          offset.x = targetX
          offset.y = targetY
        }
        offsets.set(el, offset)
        el.style.setProperty('--magnet-x', `${offset.x}px`)
        el.style.setProperty('--magnet-y', `${offset.y}px`)
      }

      if (moving) rafId = requestAnimationFrame(frame)
    }

    function schedule() {
      rafId ??= requestAnimationFrame(frame)
    }

    function onPointerMove(e) {
      pointer = { x: e.clientX, y: e.clientY }
      schedule()
    }

    function onPointerLeave() {
      pointer = null
      schedule()
    }

    document.addEventListener('pointermove', onPointerMove)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener(
        'pointerleave',
        onPointerLeave
      )
      if (rafId) cancelAnimationFrame(rafId)
      for (const el of offsets.keys()) {
        el.style.removeProperty('--magnet-x')
        el.style.removeProperty('--magnet-y')
      }
    }
  }, [])
}
