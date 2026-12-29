import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

const DIGITS = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]

// One place of the number: a strip of all ten digits, of which one shows. The strip has the
// 9 on top, so it rolls down for a larger digit and up for a smaller one.
function Digit({ digit, order }) {
  const root = useRef(null)
  const placed = useRef(false)

  useGSAP(
    () => {
      const [strip] = root.current.children
      const shown = strip.children[9 - digit]
      const place = (duration) => {
        // Digits differ in width. In em, so it holds at every font size.
        const width = `${shown.offsetWidth / parseFloat(getComputedStyle(shown).fontSize)}em`
        const motion = { duration, delay: duration && order * 0.03, ease: 'power3.out', overwrite: 'auto' }
        gsap.to(strip, { yPercent: -10 * (9 - digit), ...motion })
        gsap.to(root.current, { width, ...motion })
      }
      place(placed.current && !prefersCalm() ? 0.8 : 0)
      if (placed.current) return
      placed.current = true

      // Measured again once the font has arrived.
      if (document.fonts.status === 'loaded') return
      document.fonts.ready.then(() => {
        if (!root.current) return
        const current = strip.children[Math.round(-gsap.getProperty(strip, 'yPercent') / 10)]
        gsap.set(root.current, { width: `${current.offsetWidth / parseFloat(getComputedStyle(current).fontSize)}em` })
      })
    },
    { dependencies: [digit] },
  )

  return (
    <span ref={root} className="block h-[1.2em] overflow-hidden">
      <span className="flex flex-col items-start will-change-transform">
        {DIGITS.map((n) => (
          <span key={n} className="block h-[1.2em]">
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

// An amount such as '₹5,53,237' whose digits roll to their new values. The places are counted
// from the right, so the units stay the units when the number grows longer.
export default function RollingNumber({ children }) {
  const characters = [...children]

  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="inline-flex leading-[1.2] whitespace-pre">
        {characters.map((character, i) => {
          const order = characters.length - 1 - i
          return /\d/.test(character) ? (
            <Digit key={`${order} digit`} digit={Number(character)} order={order} />
          ) : (
            <span key={`${order} ${character}`}>{character}</span>
          )
        })}
      </span>
    </>
  )
}
