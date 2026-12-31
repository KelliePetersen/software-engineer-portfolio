import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { PAGES, pageFromPath } from '../pages'

// Which page is showing, and a way to move between pages without a reload
export default function usePage(initialPage) {
  const [page, setPage] = useState(initialPage)
  // Scroll positions by history entry. The browser can't restore these itself, as it would scroll before the page is swapped in.
  const scrollRef = useRef(new Map())

  const show = useCallback((next, scrollY = 0, { animate = true } = {}) => {
    function update() {
      flushSync(() => setPage(next))
      document.title = PAGES[next].title
      window.scrollTo(0, scrollY)
      // Keyboard and screen reader users land somewhere sensible rather than at the top of the document
      document
        .querySelector('[data-page-focus]')
        ?.focus({ preventScroll: true })
    }

    document.documentElement.dataset.navigation =
      next === 'contact' ? 'forward' : 'back'
    if (
      !animate ||
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      update()
    else document.startViewTransition(update)
  }, [])

  useEffect(() => {
    const positions = scrollRef.current
    window.history.scrollRestoration = 'manual'
    if (!window.history.state?.key)
      window.history.replaceState({ key: entryKey() }, '')

    const onScroll = () =>
      positions.set(window.history.state?.key, window.scrollY)
    // A back or forward swipe on a phone already animates the change itself
    const onPopState = (e) =>
      show(
        pageFromPath(window.location.pathname),
        positions.get(window.history.state?.key),
        { animate: !e.hasUAVisualTransition }
      )
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('popstate', onPopState)
    }
  }, [show])

  const navigate = useCallback(
    (next) => {
      if (pageFromPath(window.location.pathname) === next) return
      window.history.pushState({ key: entryKey() }, '', PAGES[next].path)
      show(next)
    },
    [show]
  )

  return { page, navigate }
}

function entryKey() {
  return Math.random().toString(36).slice(2)
}

// A click handler for a link to another page.
// Modified clicks (new tab, new window) are left to the browser.
export function navigateOnClick(navigate, page) {
  return (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return
    e.preventDefault()
    navigate(page)
  }
}
