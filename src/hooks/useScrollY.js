import { useEffect, useState } from 'react'

// Single rAF-throttled scroll listener shared by anything that reacts to
// scroll position (header state, hero parallax, progress bar) instead of
// each feature attaching its own 'scroll' handler.
export function useScrollY() {
  const [scrollY, setScrollY] = useState(() => (typeof window !== 'undefined' ? window.scrollY : 0))

  useEffect(() => {
    let ticking = false
    function handleScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        ticking = false
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}
