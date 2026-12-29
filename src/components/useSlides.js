import { useEffect, useState } from 'react'
import { prefersCalm } from './useButtonMotion.js'

const HOLD = 3200 // from one photo to the next, in milliseconds

// Which of `count` photos a frame shows, and the one that is leaving. It moves on by itself
// while the frame is on screen, unless `paused` or the visitor prefers less motion. `delay`
// keeps neighbouring frames out of step.
export function useSlides(frame, count, { paused = false, delay = 0 } = {}) {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: null })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [frame])

  useEffect(() => {
    if (paused || !visible || count < 2 || prefersCalm()) return
    const timer = setTimeout(
      () => setSlide((slide) => ({ index: (slide.index + 1) % count, previous: slide.index })),
      HOLD + (previous === null ? delay : 0),
    )
    return () => clearTimeout(timer)
  }, [index, previous, count, paused, visible, delay])

  const show = (next) =>
    setSlide((slide) => (slide.index === next ? slide : { index: next, previous: slide.index }))

  return { index, previous, show, started: visible || previous !== null }
}
