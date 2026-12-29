import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

// Returns the fact to show for the chosen word. The one on show first glides out, then the
// next follows piece by piece, both in the direction the black shape travels. Each part
// marked data-piece inside `stage` moves on its own.
export function useFactMotion(stage, chosen) {
  const [shown, setShown] = useState(chosen)
  const entered = useRef(chosen)

  useGSAP(
    () => {
      if (chosen !== shown) {
        const leave = prefersCalm()
          ? { duration: 0 }
          : { x: -28 * Math.sign(chosen - shown), opacity: 0, duration: 0.22, ease: 'power2.in' }
        gsap.to(stage.current, { ...leave, overwrite: true, onComplete: () => setShown(chosen) })
        return
      }

      // Back on the same word before its fact had left.
      if (entered.current === shown) {
        gsap.to(stage.current, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out', overwrite: true })
        return
      }

      const direction = Math.sign(shown - entered.current)
      entered.current = shown
      gsap.set(stage.current, { x: 0, opacity: 1, overwrite: true })
      if (prefersCalm()) return
      gsap.fromTo(
        stage.current.querySelectorAll('[data-piece]'),
        { x: 48 * direction, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, stagger: 0.055, ease: 'expo.out', overwrite: true, clearProps: 'transform,opacity' },
      )
    },
    { dependencies: [chosen, shown] },
  )

  return shown
}
