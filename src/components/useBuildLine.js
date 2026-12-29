import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const STEP = 6 // pixels between the measured points of the line
const EYE = 0.68 // how far down the window the end of the line stays

// From one node down to the next, with a loop on the way when there is a radius `r`.
function stretch(a, b, r) {
  const dy = b.y - a.y
  if (!r) return `C ${a.x} ${a.y + dy * 0.55} ${b.x} ${b.y - dy * 0.55} ${b.x} ${b.y}`
  // The loop turns away from the next node, so the line leaves it in the right direction.
  const on = Math.sign(b.x - a.x) || 1
  const x = a.x + on * r * 1.2
  const y = a.y + dy * 0.52
  const far = x - on * r * 2
  return [
    `C ${a.x + on * r * 0.9} ${a.y + dy * 0.3} ${x + on * r * 0.7} ${y + r * 0.8} ${x - on * r * 0.8} ${y + r * 0.8}`,
    `C ${x - on * r * 1.5} ${y + r * 0.8} ${far} ${y + r * 0.45} ${far} ${y}`,
    `C ${far} ${y - r * 0.55} ${x - on * r * 1.4} ${y - r * 0.85} ${x - on * r * 0.7} ${y - r * 0.75}`,
    `C ${x + on * r * 1.2} ${y - r * 0.45} ${b.x} ${b.y - dy * 0.42} ${b.x} ${b.y}`,
  ].join(' ')
}

// The house in one stroke, starting and ending at the middle of the roof. In the units of
// the drawing's viewBox, 400 by 200.
const house = [
  [225, 20], [330, 20], [330, 100], [300, 100], [300, 200], [400, 200],
  [0, 200], [40, 200], [40, 100], [330, 100], [120, 100], [120, 20], [225, 20],
] // prettier-ignore

export function useBuildLine(root) {
  useGSAP(
    () => {
      const [track] = gsap.utils.toArray('[data-track]')
      const [live] = gsap.utils.toArray('[data-live]')
      const [home] = gsap.utils.toArray('[data-house]')
      const [start] = gsap.utils.toArray('[data-start]')
      const nodes = gsap.utils.toArray('[data-node]')
      const items = gsap.utils.toArray('[data-step]')
      const drawn = { length: 0 }
      let total = 0
      let reached = [] // the lowest point of the line after every STEP pixels
      let stops = [] // the length of the line at each node

      // One small scene for every step, and the last for the windows of the house. Each plays
      // when the line arrives and runs back when it retreats.
      const scenes = items.map((item, i) =>
        gsap
          .timeline({ paused: true })
          .to(item.querySelector('.build-words'), { opacity: 1, duration: 0.7, ease: 'power2.out' }, 0)
          .to(nodes[i], { backgroundColor: getComputedStyle(nodes[i]).borderTopColor, duration: 0.3, ease: 'none' }, 0)
          .to(nodes[i], { scale: 1.35, duration: 0.7, ease: 'back.out(3)' }, 0),
      )
      scenes.push(
        gsap.timeline({ paused: true }).to(home.querySelectorAll('rect'), {
          opacity: 0.85,
          duration: 0.6,
          ease: 'power2.out',
          stagger: { amount: 0.7, from: 'random' },
        }),
      )
      const lit = scenes.map(() => false)
      const light = (i, on) => {
        if (on === lit[i]) return
        lit[i] = on
        if (prefersCalm()) scenes[i].progress(on ? 1 : 0)
        else if (on) scenes[i].play()
        else scenes[i].reverse()
      }

      const render = () => {
        live.style.strokeDasharray = `${drawn.length} ${total + 10}`
        items.forEach((_, i) => light(i, drawn.length >= stops[i] - 2))
        light(items.length, drawn.length >= total - 4)
      }

      const follow = () => {
        if (!total) return
        let length = total
        if (!prefersCalm()) {
          const eye = window.innerHeight * EYE - root.current.getBoundingClientRect().top
          const next = reached.findIndex((y) => y > eye)
          if (next >= 0) length = Math.max(0, next - 1) * STEP
        }
        if (prefersCalm()) {
          drawn.length = length
          render()
        } else gsap.to(drawn, { length, duration: 0.8, ease: 'power2.out', overwrite: true, onUpdate: render })
      }

      const measure = () => {
        const frame = root.current.getBoundingClientRect()
        const middle = (element) => {
          const box = element.getBoundingClientRect()
          return { x: box.left - frame.left + box.width / 2, y: box.top - frame.top + box.height / 2 }
        }
        const box = home.getBoundingClientRect()
        const scale = box.width / 400
        const corner = ([x, y]) => ({ x: box.left - frame.left + x * scale, y: box.top - frame.top + y * scale })
        const roof = corner(house[0])
        const points = [middle(start), ...nodes.map(middle)]
        // On narrow screens the words are where the line would cross to the house, so it
        // first goes straight down past them.
        const narrow = !window.matchMedia('(width >= 64rem)').matches
        if (narrow) points.push({ x: points.at(-1).x, y: items.at(-1).getBoundingClientRect().bottom - frame.top })
        points.push(roof)
        const radius = narrow ? 15 : 46

        let d = `M ${points[0].x} ${points[0].y}`
        stops = []
        points.slice(1).forEach((point, i) => {
          // A loop at the start and on the way to the last step.
          d += ` ${stretch(points[i], point, i === 0 || i === nodes.length - 1 ? radius : 0)}`
          track.setAttribute('d', d)
          stops.push(track.getTotalLength())
        })
        const roofLength = stops.at(-1)
        d += house.slice(1).map((p) => ` L ${corner(p).x} ${corner(p).y}`).join('')
        track.setAttribute('d', d)
        live.setAttribute('d', d)
        total = track.getTotalLength()

        // Along the house the line goes up as well as down, so there it counts as sinking
        // evenly from the roof to the ground.
        reached = []
        let lowest = 0
        for (let length = 0; length <= total; length += STEP) {
          const y =
            length < roofLength
              ? track.getPointAtLength(length).y
              : roof.y + ((length - roofLength) / (total - roofLength)) * 180 * scale
          lowest = Math.max(lowest, y)
          reached.push(lowest)
        }
        follow()
      }

      const observer = new ResizeObserver(measure)
      observer.observe(root.current)
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: follow, onRefresh: follow })
      return () => {
        observer.disconnect()
        gsap.killTweensOf(drawn)
      }
    },
    { scope: root },
  )
}
