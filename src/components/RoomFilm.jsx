import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import './room-film.css'

gsap.registerPlugin(useGSAP)

const COPIES = [0, 1, 2]

// Every photo of a project in an endless strip that drifts from left to right. Two copies
// always fill the strip while the third comes in. It slows to a stop while `held`, which is
// under the mouse or while the keyboard is in it, and then gathers speed again.
export default function RoomFilm({ photos, active, held, onShow, onHold, className = '' }) {
  const strip = useRef(null)
  const drift = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // From one copy to the next, which looks the same.
        drift.current = gsap.fromTo(
          '.room-film-track',
          { xPercent: -100 / COPIES.length },
          { xPercent: 0, duration: 45, ease: 'none', repeat: -1 },
        )
        return () => {
          drift.current = null
        }
      })
    },
    { scope: strip },
  )

  useEffect(() => {
    if (drift.current) gsap.to(drift.current, { timeScale: held ? 0 : 1, duration: held ? 0.5 : 1.2, ease: 'power2.out', overwrite: true })
  }, [held])

  return (
    <div
      ref={strip}
      role="group"
      aria-label="Rooms"
      data-rise
      onPointerLeave={() => onHold(false)}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        onHold(false)
        // The browser may have scrolled a focused photo into view.
        strip.current.scrollLeft = 0
      }}
      className={`room-film ${className}`}
    >
      <div className="room-film-track">
        {COPIES.map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="room-film-set">
            {photos.map(({ label, image }, i) => (
              <button
                key={image}
                type="button"
                tabIndex={copy > 0 ? -1 : undefined}
                aria-pressed={i === active}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'mouse') return
                  onHold(true)
                  onShow(i)
                }}
                onFocus={(event) => {
                  if (!event.currentTarget.matches(':focus-visible')) return
                  onHold(true)
                  onShow(i)
                }}
                onClick={() => onShow(i)}
                className="room-film-photo"
              >
                <img src={image} alt="" draggable={false} decoding="async" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
