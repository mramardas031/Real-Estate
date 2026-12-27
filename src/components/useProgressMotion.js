import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { levelOf, updates } from '../data/updates.js'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const DISSOLVE = 0.9
const GLIDE = { duration: 1.1, ease: 'power2.inOut' } // the line, its number and the bar in the list
const ZOOM = 0.035 // how much larger a photo is while it is out of sight

// Once the section is on screen, colour climbs the first photo with its line and number.
// After that a photo's colour never moves: choosing another home dissolves one photo into
// the next, while the line glides to its new height and the number counts along with it.
export function useProgressMotion(root, { index, boxed }) {
  const weights = useRef(updates.map((_, i) => (i === index ? 1 : 0)))
  const shown = useRef(index)
  const climb = useRef(null)
  const marker = useRef({ progress: updates[index].progress, level: levelOf(updates[index]) })
  const wasBoxed = useRef(false)

  const find = (name) => root.current.querySelector(`[data-${name}]`)

  // Each photo's share of the picture, turned into opacities for a stack. The stack is
  // always solid, so a dissolve never dims, and it can change course at any moment.
  const blend = (zoom) => {
    let below = 0
    gsap.utils.toArray('[data-photo]', root.current).forEach((photo, i) => {
      const weight = weights.current[i]
      below += weight
      photo.style.opacity = weight > 0.001 ? weight / below : 0
      photo.firstElementChild.style.transform = zoom && weight < 1 ? `scale(${1 + ZOOM * (1 - weight)})` : ''
    })
  }

  const mark = () => {
    find('marker').style.setProperty('--level', marker.current.level)
    find('number').textContent = `${Math.round(marker.current.progress)}%`
  }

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

      gsap.fromTo(
        '[data-backdrop]',
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        },
      )

      const [first] = updates
      const photo = find('photo')
      const built = { progress: 0 }
      const draw = () => {
        marker.current.progress = built.progress
        marker.current.level = levelOf({ ...first, progress: built.progress })
        photo.style.setProperty('--level', marker.current.level)
        mark()
      }
      draw()
      climb.current = gsap.to(built, {
        progress: first.progress,
        duration: 2.2,
        ease: 'power3.inOut',
        onUpdate: draw,
        scrollTrigger: { trigger: '[data-frame]', start: 'top 65%', once: true },
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (shown.current === index) return
      shown.current = index
      const calm = prefersCalm()

      if (climb.current) {
        climb.current.scrollTrigger?.kill()
        climb.current.kill()
        climb.current = null
        find('photo').style.setProperty('--level', levelOf(updates[0]))
      }

      gsap.to(weights.current, {
        ...updates.map((_, i) => (i === index ? 1 : 0)),
        duration: calm ? 0.25 : DISSOLVE,
        ease: 'sine.inOut',
        overwrite: true,
        onUpdate: () => blend(!calm),
      })

      gsap.to(marker.current, {
        progress: updates[index].progress,
        level: levelOf(updates[index]),
        ...(calm ? { duration: 0 } : GLIDE),
        overwrite: true,
        onUpdate: mark,
      })
    },
    { scope: root, dependencies: [index] },
  )

  // One box serves every row. It appears in place, then glides from row to row.
  useGSAP(
    () => {
      const box = find('box')
      const fill = find('fill-level')
      const row = gsap.utils.toArray('[data-row]')[index]
      const calm = prefersCalm()
      const place = { y: row.offsetTop, height: row.offsetHeight }
      const filled = updates[index].progress - 100
      const move = { duration: calm ? 0 : 0.6, ease: 'power3.out', overwrite: 'auto' }

      if (boxed) {
        // A box that is still fading out glides on from where it is.
        if (!wasBoxed.current && Number(gsap.getProperty(box, 'opacity')) < 0.05) {
          gsap.set(box, { ...place, overwrite: true })
          gsap.set(fill, { xPercent: -100, overwrite: true })
        }
        gsap.to(box, { ...move, ...place, opacity: 1 })
        gsap.to(fill, { ...(calm ? { duration: 0 } : GLIDE), xPercent: filled, overwrite: true })
      } else {
        gsap.to(box, { opacity: 0, duration: calm ? 0 : 0.35, ease: 'sine.out', overwrite: true })
      }
      wasBoxed.current = boxed

      // The two share a place, so one has left before the other arrives.
      const swap = (name, isOn) =>
        gsap.utils.toArray(`[data-${name}]`).forEach((label, i) => {
          const on = isOn(i)
          gsap.to(label, {
            opacity: on ? 1 : 0,
            duration: calm ? 0 : on ? 0.35 : 0.14,
            delay: calm || !on ? 0 : 0.14,
            ease: 'sine.out',
            overwrite: true,
          })
        })
      swap('percent', (i) => boxed && i === index)
      swap('ready', (i) => !(boxed && i === index))
    },
    { scope: root, dependencies: [index, boxed] },
  )
}
