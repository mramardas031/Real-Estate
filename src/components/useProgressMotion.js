import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { updates } from '../data/updates.js'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const DISSOLVE = 0.9
const ZOOM = 0.035 // how much larger a photo is while it is out of sight
const SETTLE = 0.07 // so a pointer passing over a card does not call up its photo
const GLIDE = { duration: 1.1, ease: 'power2.inOut' } // the line and its number

export function useProgressMotion(root, index) {
  const weights = useRef(updates.map((_, i) => (i === index ? 1 : 0)))
  const shown = useRef(index)
  const built = useRef({ progress: updates[index].progress })

  const all = (name) => gsap.utils.toArray(`[data-${name}]`, root.current)

  // Each photo's share of the picture, turned into opacities for a stack. The stack is
  // always solid, so a dissolve never dims, and it can change course at any moment.
  const blend = (zoom) => {
    let below = 0
    all('photo').forEach((photo, i) => {
      const weight = weights.current[i]
      below += weight
      photo.style.opacity = weight > 0.001 ? weight / below : 0
      photo.firstElementChild.style.transform = zoom && weight < 1 ? `scale(${1 + ZOOM * (1 - weight)})` : ''
    })
  }

  // The line below the photo runs on from wherever it is.
  const draw = () => {
    const { progress } = built.current
    all('bar')[0].style.transform = `scaleX(${progress / 100})`
    all('built')[0].textContent = `${Math.round(progress)}%`
  }
  const glide = (progress) =>
    gsap.to(built.current, {
      progress,
      ...(prefersCalm() ? { duration: 0 } : { ...GLIDE, delay: SETTLE }),
      overwrite: true,
      onUpdate: draw,
    })

  // The chosen card's ring empties and closes again. Any other ring returns to its figure.
  const load = (chosen) =>
    all('ring').forEach((ring, i) => {
      const strokeDashoffset = 100 - updates[i].progress
      if (i === chosen) {
        gsap
          .timeline({ defaults: { overwrite: 'auto' } })
          .to(ring, { strokeDashoffset: 100, duration: 0.3, ease: 'sine.in' })
          .to(ring, { strokeDashoffset, duration: 0.9, ease: 'power2.out' })
      } else {
        gsap.to(ring, { strokeDashoffset, duration: 0.4, ease: 'sine.out', overwrite: true })
      }
    })

  useGSAP(
    () => {
      // Ready to paint before the first hover, so the first dissolve does not stall.
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        once: true,
        onEnter: () =>
          gsap.utils.toArray('[data-photo] img').forEach((image) => {
            image.loading = 'eager'
            image.decode().catch(() => {})
          }),
      })
      if (prefersCalm()) return

      // The section arrives once: the photo settles, the cards follow, the line fills.
      built.current.progress = 0
      draw()
      gsap
        .timeline({
          defaults: { duration: 1.1, ease: 'power3.out' },
          scrollTrigger: { trigger: '[data-frame]', start: 'top 70%', once: true },
        })
        .from('[data-photo]', { scale: 1.09, duration: 1.8 }, 0)
        .from('[data-intro] > *', { y: 28, opacity: 0, stagger: 0.09, clearProps: 'transform,opacity' }, 0)
        .from('[data-glass]', { y: 44, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity' }, 0.15)
        .add(() => shown.current === 0 && glide(updates[0].progress), 0.35)
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const calm = prefersCalm()
      all('card').forEach((card, i) => {
        gsap.to(card.querySelector('[data-shade]'), {
          opacity: i === index ? 1 : 0,
          duration: calm ? 0 : 0.45,
          ease: 'sine.out',
          overwrite: true,
        })
      })
      if (shown.current === index) return
      shown.current = index

      gsap.to(weights.current, {
        ...updates.map((_, i) => (i === index ? 1 : 0)),
        duration: calm ? 0.25 : DISSOLVE,
        delay: calm ? 0 : SETTLE,
        ease: 'sine.inOut',
        overwrite: true,
        onUpdate: () => blend(!calm),
      })
      glide(updates[index].progress)

      if (!calm) load(index)
    },
    { scope: root, dependencies: [index] },
  )

  // Every card gives a little when pressed and carries a light under the pointer. The last
  // one has no photo of its own, so it only darkens, and its arrow leans on, while it is pointed at.
  useGSAP(
    (_, contextSafe) => {
      const calm = prefersCalm()
      const cleanups = all('glass').map((card) => {
        const [light] = card.querySelectorAll('[data-light]')
        const isLink = card.hasAttribute('data-link')
        gsap.set(light, { xPercent: -50, yPercent: -50 })
        const follow = { duration: 0.6, ease: 'power3.out' }
        const x = gsap.quickTo(light, 'x', follow)
        const y = gsap.quickTo(light, 'y', follow)
        let box // measured once on the way in, not on every move

        const lean = (on) => {
          if (!isLink) return
          const to = { duration: calm ? 0 : 0.45, ease: 'power3.out', overwrite: true }
          gsap.to(card.querySelector('[data-shade]'), { ...to, opacity: on ? 1 : 0 })
          if (!calm) gsap.to(card.querySelector('[data-arrow]'), { ...to, x: on ? 5 : 0 })
        }
        const press = (down) =>
          !calm && gsap.to(card, { scale: down ? 0.98 : 1, duration: down ? 0.14 : 0.5, ease: 'power3.out', overwrite: 'auto' })

        const events = {
          pointerenter: (event) => {
            lean(true)
            if (calm || event.pointerType !== 'mouse') return
            box = card.getBoundingClientRect()
            const [left, top] = [event.clientX - box.left, event.clientY - box.top]
            // Appears where the pointer came in, not where it last left.
            x(left, left)
            y(top, top)
            gsap.to(light, { opacity: 1, duration: 0.5, ease: 'sine.out', overwrite: 'auto' })
          },
          pointermove: (event) => {
            if (!box) return
            x(event.clientX - box.left)
            y(event.clientY - box.top)
          },
          pointerleave: () => {
            box = undefined
            lean(false)
            press(false)
            gsap.to(light, { opacity: 0, duration: 0.6, ease: 'sine.out', overwrite: 'auto' })
          },
          pointerdown: () => press(true),
          pointerup: () => press(false),
          pointercancel: () => press(false),
          focus: () => lean(true),
          blur: () => lean(false),
        }
        const safe = Object.entries(events).map(([name, handler]) => [name, contextSafe(handler)])
        safe.forEach(([name, handler]) => card.addEventListener(name, handler))
        return () => safe.forEach(([name, handler]) => card.removeEventListener(name, handler))
      })
      return () => cleanups.forEach((cleanup) => cleanup())
    },
    { scope: root },
  )
}
