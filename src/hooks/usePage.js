import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { PAGES, pageFromPath } from '../pages'

// Which page is showing, and a way to move between pages without a reload
export default function usePage(initialPage) {
  const [page, setPage] = useState(initialPage)

  const show = useCallback((next) => {
    function update() {
      flushSync(() => setPage(next))
      document.title = PAGES[next].title
      window.scrollTo(0, 0)
      // Keyboard and screen reader users land somewhere sensible rather than at the top of the document
      document
        .querySelector('[data-page-focus]')
        ?.focus({ preventScroll: true })
    }

    document.documentElement.dataset.navigation =
      next === 'contact' ? 'forward' : 'back'
    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      update()
    else document.startViewTransition(update)
  }, [])

  useEffect(() => {
    const onPopState = () => show(pageFromPath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [show])

  const navigate = useCallback(
    (next) => {
      if (pageFromPath(window.location.pathname) === next) return
      window.history.pushState(null, '', PAGES[next].path)
      show(next)
    },
    [show]
  )

  return { page, navigate }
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
