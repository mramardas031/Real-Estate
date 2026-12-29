import gsap from 'gsap'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { prefersCalm } from '../useButtonMotion.js'

const STORE = 'scroll-positions'

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(STORE)) ?? {}
  } catch {
    return {}
  }
}

const positions = load()

// Goes to a chapter in under half a second, however far away it is. Returns a way to stop,
// which the visitor's own scrolling also does.
function glideTo(chapter) {
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const place = { top: window.scrollY }
  const glide = gsap.to(place, {
    top: chapter.getBoundingClientRect().top + window.scrollY - padding,
    duration: prefersCalm() ? 0 : 0.45,
    ease: 'power3.out',
    onUpdate: () => window.scrollTo({ top: place.top, behavior: 'instant' }),
  })
  const stop = () => {
    glide.kill()
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
  }
  window.addEventListener('wheel', stop, { passive: true })
  window.addEventListener('touchstart', stop, { passive: true })
  return stop
}

// A new page starts at the top. Back, Forward and Reload return to where the visitor was,
// so opening a project does not lose their place in the list. A change of filters leaves the
// page where it is, and a link to a #chapter goes there, faster when its state is `{ quick: true }`.
export function useScrollMemory() {
  const { pathname, hash, key, state } = useLocation()
  const quick = Boolean(state?.quick)
  const type = useNavigationType()
  const shown = useRef(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const save = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(positions))
      } catch {
        // Storage is blocked or full. Positions still work until the page is reloaded.
      }
    }
    window.addEventListener('pagehide', save)
    return () => window.removeEventListener('pagehide', save)
  }, [])

  useEffect(() => {
    const newPage = shown.current !== pathname
    shown.current = pathname
    const top = type === 'POP' ? positions[key + pathname] : undefined
    const chapter = hash && document.getElementById(hash.slice(1))
    if (top === undefined && chapter && quick && !newPage) return glideTo(chapter)
    if (top !== undefined) window.scrollTo({ top, behavior: 'instant' })
    else if (chapter) chapter.scrollIntoView({ behavior: newPage ? 'instant' : 'auto' })
    else if (newPage) window.scrollTo({ top: 0, behavior: 'instant' })

    // On a first visit the font can arrive later and move the chapter. Follow it, unless
    // the visitor has started to scroll.
    if (!chapter || document.fonts.status === 'loaded') return
    let waiting = true
    const stop = () => {
      waiting = false
    }
    const starts = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    starts.forEach((name) => window.addEventListener(name, stop, { once: true, passive: true }))
    document.fonts.ready.then(() => waiting && chapter.scrollIntoView({ behavior: 'instant' }))
    return () => {
      stop()
      starts.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [pathname, hash, key, type, quick])

  // The browser moves the page by itself while one page is swapped for another. That must not
  // be remembered as the visitor's place, so remembering stops the moment the old page goes.
  const settled = useRef(false)
  useLayoutEffect(
    () => () => {
      settled.current = false
    },
    [key, pathname],
  )

  useEffect(() => {
    settled.current = true
    const remember = () => {
      if (settled.current) positions[key + pathname] = window.scrollY
    }
    remember()
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [key, pathname])
}
