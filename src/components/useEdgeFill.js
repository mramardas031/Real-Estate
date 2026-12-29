import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

// Which side of the box the pointer is nearest to, as the place just outside that side.
function side(box, { clientX, clientY }) {
  const { left, top, width, height } = box.getBoundingClientRect()
  const x = (clientX - left) / width - 0.5
  const y = (clientY - top) / height - 0.5
  return Math.abs(x) > Math.abs(y) ? { xPercent: 101 * Math.sign(x), yPercent: 0 } : { xPercent: 0, yPercent: 101 * (Math.sign(y) || 1) }
}

const below = { xPercent: 0, yPercent: 101 }

// Black slides into a box from the side the pointer comes in and leaves by the side it goes
// out, while the words turn white. `root` holds the box, which has a data-edge layer.
// Spread `props` on the box, or call `fill(true)` to fill it without a pointer.
export function useEdgeFill(root) {
  const motion = useRef(null)

  useGSAP(
    (_, contextSafe) => {
      const box = root.current
      const layer = box.querySelector('[data-edge]')
      let isOn = false
      motion.current = contextSafe((on, from = below) => {
        if (on === isOn) return
        isOn = on
        const duration = prefersCalm() ? 0 : 0.6
        // Halfway out it turns round where it is. Otherwise it starts outside the nearest side.
        if (on && !gsap.isTweening(layer)) gsap.set(layer, { ...from, visibility: 'visible' })
        gsap.to(layer, { ...(on ? { xPercent: 0, yPercent: 0 } : from), duration, ease: 'expo.out', overwrite: true })
        gsap.to(box, { color: on ? '#ffffff' : '#161616', duration: duration * 0.6, ease: 'power2.out', overwrite: 'auto' })
      })
    },
    { scope: root },
  )

  const fill = (on, from) => motion.current(on, from)

  return {
    fill,
    props: {
      onPointerEnter: (event) => event.pointerType === 'mouse' && fill(true, side(root.current, event)),
      onPointerLeave: (event) => event.pointerType === 'mouse' && fill(false, side(root.current, event)),
      onFocus: (event) => event.currentTarget.matches(':focus-visible') && fill(true),
      onBlur: () => fill(false),
    },
  }
}
