import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

const MOTION = '(prefers-reduced-motion: no-preference)'

// Night falls over the villa while the panel comes into view, and the camera steps back
// until the whole house is in the frame. Without motion it is simply night.
export function useVisitMotion(root, { home, day }) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: 1.2 },
          })
          .fromTo('[data-scene]', { scale: 1.3 }, { scale: 1, ease: 'sine.out', duration: 1 }, 0)
          .fromTo('[data-sunset]', { opacity: 1 }, { opacity: 0, ease: 'sine.inOut', duration: 0.65 }, 0.35)

        const arrival = { trigger: root.current, start: 'top 50%', once: true }
        SplitText.create('[data-title]', {
          type: 'words',
          mask: 'words',
          wordsClass: 'intro-word',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              yPercent: 120,
              duration: 1.5,
              stagger: 0.06,
              ease: 'expo.out',
              scrollTrigger: arrival,
              onComplete: () => split.revert(),
            }),
        })
        gsap.from('[data-after]', {
          y: 24,
          opacity: 0,
          duration: 1.4,
          delay: 0.45,
          ease: 'power3.out',
          scrollTrigger: arrival,
        })
        gsap.from('[data-rise]', {
          y: 32,
          opacity: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.visit-plan', start: 'top 92%', once: true },
        })
      })
    },
    { scope: root },
  )

  // A new choice rolls up into the summary beside the button.
  const shown = useRef({ home, day })
  useGSAP(
    () => {
      const changed = Object.entries({ home, day }).filter(([key, value]) => shown.current[key] !== value)
      shown.current = { home, day }
      if (!changed.length || !window.matchMedia(MOTION).matches) return
      gsap.from(
        changed.map(([key]) => root.current.querySelector(`[data-chosen=${key}]`)),
        { yPercent: 100, duration: 0.5, ease: 'power3.out' },
      )
    },
    { dependencies: [home, day] },
  )
}

// Slides the pill to the chosen option. It starts from wherever it is, so quick changes
// of mind stay smooth.
export function useChoiceMotion(root, value) {
  const placed = useRef(false)

  const place = (duration) => {
    const option = root.current?.querySelector('input:checked')?.parentElement
    if (!option) return
    const { left, top } = root.current.getBoundingClientRect()
    const { width, height, ...box } = option.getBoundingClientRect().toJSON()
    const [x, y] = [box.left - left, box.top - top]
    const pill = root.current.querySelector('[data-pill]')
    gsap.set(pill, { width, height })
    gsap.to(pill, { x, y, duration, ease: 'power3.out', overwrite: 'auto' })
  }

  useGSAP(
    () => {
      place(placed.current && window.matchMedia(MOTION).matches ? 0.5 : 0)
      placed.current = true
    },
    { dependencies: [value] },
  )

  // The options change size with the window and once the font has loaded.
  useGSAP(() => {
    const observer = new ResizeObserver(() => place(0))
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
}
