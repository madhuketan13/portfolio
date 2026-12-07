import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to the element matching the URL hash, or to the top when there is none.
 * Keyed on `location.key` so re-clicking a link to the current URL still scrolls.
 */
export function useScrollToHash() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])
}
