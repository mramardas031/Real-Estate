import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// The clip that shows only the part of `layer` behind `box`, with the same round corners.
function clipTo(layer, box) {
  const outer = layer.getBoundingClientRect()
  const inner = box.getBoundingClientRect()
  const sides = [inner.top - outer.top, outer.right - inner.right, outer.bottom - inner.bottom, inner.left - outer.left]
  return `inset(${sides.map((side) => `${side}px`).join(' ')} round ${getComputedStyle(box).borderTopLeftRadius})`
}

// The sky falls behind as the page leaves it.
export function useGuideMotion(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.homecoming-sky', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: '[data-opening]', start: 'top top', end: 'bottom top', scrub: 1 },
        })
      })
    },
    { scope: root },
  )
}

// The areas grow around one another, from the carpet area outwards.
function growAreas(panel) {
  const [carpet, builtUp, superBuiltUp] = ['carpet', 'built', 'super'].map((name) => panel.querySelector(`[data-area=${name}]`))
  const timeline = gsap.timeline({ defaults: { duration: 0.8, ease: 'expo.inOut' } })
  timeline.from(carpet, { opacity: 0, duration: 0.4, ease: 'power2.out', clearProps: 'opacity' })
  for (const [area, inside] of [
    [builtUp, carpet],
    [superBuiltUp, builtUp],
  ]) {
    const layer = area.querySelector(':scope > [data-layer]')
    timeline
      .from(layer, { opacity: 0, duration: 0.01, clearProps: 'opacity' }, '-=0.35')
      .fromTo(layer, { clipPath: clipTo(layer, inside) }, { clipPath: clipTo(layer, layer), clearProps: 'clipPath' }, '<')
      .from(area.querySelector(':scope > [data-words]'), { opacity: 0, y: 10, duration: 0.5, ease: 'power3.out', clearProps: 'all' }, '-=0.45')
  }
  return timeline
}

// Shows the chosen chapter. On wide screens the card springs out of the subject beside it and
// its contents follow; on narrow ones it unfolds under the subject. Every change starts from
// wherever the last one got to.
export function useChapterMotion(root, chosen, wide) {
  const last = useRef({})
  const areas = useRef(null)

  useGSAP(
    () => {
      const before = last.current
      last.current = { chosen, wide }
      const panels = gsap.utils.toArray('[data-panel]')
      const next = panels.find(({ id }) => id === chosen)
      const others = panels.filter((panel) => panel !== next)
      const pieces = next.querySelectorAll('[data-piece]')
      const card = root.current.querySelector('[data-card]')
      areas.current?.progress(1).kill()
      areas.current = null

      if (!before.chosen || before.chosen === chosen || before.wide !== wide || prefersCalm()) {
        const all = [card, ...panels, ...root.current.querySelectorAll('[data-piece]')]
        gsap.killTweensOf(all)
        gsap.set(all, { clearProps: 'transform,opacity,visibility,height' })
        gsap.set(others, wide ? { autoAlpha: 0 } : { height: 0, visibility: 'hidden' })
        if (before.chosen) ScrollTrigger.refresh()
        return
      }

      gsap.killTweensOf([card, ...panels, ...pieces])
      if (wide) {
        const subject = root.current.querySelector('[data-lit]').getBoundingClientRect()
        const middle = subject.top + subject.height / 2 - root.current.getBoundingClientRect().top
        gsap.to(others, { autoAlpha: 0, duration: 0.15, ease: 'power2.out' })
        gsap.set(next, { autoAlpha: 1 })
        gsap.fromTo(
          [card, next],
          { scale: 0.93, x: -28, transformOrigin: `0px ${middle}px` },
          { scale: 1, x: 0, duration: 0.8, ease: 'back.out(1.6)', clearProps: 'transform' },
        )
        gsap.fromTo(
          pieces,
          { opacity: 0, x: -36 },
          { opacity: 1, x: 0, duration: 0.7, delay: 0.06, stagger: 0.05, ease: 'expo.out', clearProps: 'transform,opacity' },
        )
      } else {
        // The tapped subject glides to the top, just below the header, so what it says is on
        // the screen. The browser's own scroll correction is off meanwhile.
        const page = document.documentElement
        const subject = root.current.querySelector('[data-lit]')
        const start = subject.getBoundingClientRect().top
        const end = parseFloat(getComputedStyle(page).scrollPaddingTop)
        page.style.overflowAnchor = 'none'
        gsap.set(next, { visibility: 'visible' })
        gsap.to(others, { height: 0, duration: 0.55, ease: 'power3.inOut', onComplete: () => gsap.set(others, { visibility: 'hidden' }) })
        gsap.to(next, {
          height: 'auto',
          duration: 0.55,
          ease: 'power3.inOut',
          onUpdate() {
            const top = start + (end - start) * this.ratio
            window.scrollBy({ top: subject.getBoundingClientRect().top - top, behavior: 'instant' })
          },
          onInterrupt: () => page.style.removeProperty('overflow-anchor'),
          onComplete: () => {
            page.style.removeProperty('overflow-anchor')
            ScrollTrigger.refresh()
          },
        })
        gsap.fromTo(
          pieces,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.15, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' },
        )
      }
      if (next.querySelector('[data-area]')) areas.current = growAreas(next)
    },
    { scope: root, dependencies: [chosen, wide] },
  )

  // Leaving the page halfway through.
  useGSAP(() => () => document.documentElement.style.removeProperty('overflow-anchor'), [])
}

// One card of the checklist. A tick fills the ring to a solid dot and darkens the card,
// which gives a little when pressed. Spread what it returns on the card.
export function useTickMotion(root, ticked) {
  const placed = useRef(false)

  const { contextSafe } = useGSAP(
    () => {
      const still = !placed.current || prefersCalm()
      placed.current = true
      gsap.to('[data-dot]', {
        scale: ticked ? 1 : 0,
        transformOrigin: '50% 50%',
        duration: still ? 0 : ticked ? 0.6 : 0.35,
        ease: ticked ? 'back.out(1.8)' : 'power3.inOut',
        overwrite: true,
      })
      gsap.to('[data-shade]', { opacity: ticked ? 1 : 0, duration: still ? 0 : 0.5, ease: 'sine.out', overwrite: true })
    },
    { scope: root, dependencies: [ticked] },
  )

  const press = contextSafe((down) => {
    if (prefersCalm()) return
    gsap.to(root.current, { scale: down ? 0.97 : 1, duration: down ? 0.14 : 0.6, ease: 'power3.out', overwrite: 'auto' })
  })

  return {
    onPointerDown: () => press(true),
    onPointerUp: () => press(false),
    onPointerLeave: () => press(false),
    onPointerCancel: () => press(false),
  }
}
