import { useEffect } from 'react'

// Letters inside the ref'd element hop when the pointer moves onto them
export default function useLetterHop(ref) {
  useEffect(() => {
    const root = ref.current
    if (
      !root ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    let current = null

    function onPointerMove(e) {
      const letter = e.target.closest?.('.wave-text > span')
      if (letter === current) return
      current = letter
      letter?.classList.add('is-hopping')
    }

    function onPointerLeave() {
      current = null
    }

    function onAnimationEnd(e) {
      e.target.classList.remove('is-hopping')
    }

    root.addEventListener('pointermove', onPointerMove)
    root.addEventListener('pointerleave', onPointerLeave)
    root.addEventListener('animationend', onAnimationEnd)

    return () => {
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerleave', onPointerLeave)
      root.removeEventListener('animationend', onAnimationEnd)
    }
  }, [ref])
}
