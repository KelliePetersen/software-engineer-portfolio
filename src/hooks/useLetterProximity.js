import { useEffect } from 'react'

// Letters inside the ref'd element get --near, from 0 to 1, by how close the pointer is to them.
// CSS turns it into the effect
export default function useLetterProximity(ref) {
  useEffect(() => {
    const root = ref.current
    if (
      !root ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const letters = [...root.querySelectorAll('.wave-text > span')]
    const nearness = new Map(letters.map((el) => [el, 0]))
    let pointer = null
    let rafId = null

    function frame() {
      rafId = null
      const active = pointer && !document.querySelector('dialog[open]')
      const radius = parseFloat(getComputedStyle(root).fontSize) * 1.1
      let moving = false

      // Only the word on the pointer's line reacts, so one word never stirs the other
      let nearestWord = null
      if (active) {
        let best = Infinity
        for (const word of root.querySelectorAll('.wave-text')) {
          const rect = word.getBoundingClientRect()
          const distance = Math.abs(pointer.y - (rect.top + rect.height / 2))
          if (distance < best) {
            best = distance
            nearestWord = word
          }
        }
      }

      for (const el of letters) {
        let target = 0
        if (el.parentElement === nearestWord) {
          const rect = el.getBoundingClientRect()
          const dx = pointer.x - (rect.left + rect.width / 2)
          // The rect moves with the lift, so measure from the letter's resting height
          const lift =
            parseFloat(getComputedStyle(el).translate.split(' ')[1]) || 0
          const dy = pointer.y - (rect.top - lift + rect.height / 2)
          const t = Math.max(0, 1 - Math.hypot(dx, dy) / radius)
          target = t * t * (3 - 2 * t)
        }

        let near = nearness.get(el)
        near += (target - near) * 0.15
        if (Math.abs(target - near) > 0.002) moving = true
        else near = target
        nearness.set(el, near)
        el.style.setProperty('--near', near.toFixed(3))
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
      for (const el of letters) el.style.removeProperty('--near')
    }
  }, [ref])
}
