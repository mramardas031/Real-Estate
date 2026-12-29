import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import ArrowLink from './ArrowLink.jsx'
import './visit-band.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// How every page but the home and contact pages ends: the way to a visit on plain black, and
// the see-through name coming up from the lower edge. The footer follows, so contact details
// and links are left to it.
export default function VisitBand({ title, text, to = '/contact', action = 'Book a Site Visit', size = 'large' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.visit-band-name',
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 1 },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      aria-labelledby="visit"
      className="visit-band relative isolate flex flex-col overflow-hidden rounded-3xl text-center text-white"
    >
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-20 sm:px-8 lg:py-24">
        <h2
          id="visit"
          data-title
          className="max-w-[14em] text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        <p data-rise className="mt-5 max-w-md text-lg font-light text-pretty text-mist">
          {text}
        </p>
        <div data-rise className="mt-9">
          <ArrowLink to={to} variant="clear" size={size}>
            {action}
          </ArrowLink>
        </div>
      </div>

      <p aria-hidden="true" className="visit-band-name">
        LEGACY
      </p>
    </section>
  )
}
