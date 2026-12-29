import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { opening } from '../data/about.js'
import AboutScene from './AboutScene.jsx'
import ArrowLink from './ArrowLink.jsx'

gsap.registerPlugin(useGSAP)

// ABOUT and US share one U. It starts as an ordinary letter and grows down to the second
// word.
export default function AboutOpening() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('[data-letter]', { yPercent: 115, duration: 1.2, stagger: 0.07 }, 0.1)
          .from('.about-u', { height: '0.707em', duration: 1.3, ease: 'expo.inOut', clearProps: 'height' }, 0.75)
          .from('.about-s', { xPercent: -100, duration: 0.9, clearProps: 'transform' }, 1.65)
          .from('[data-after]', { y: 28, opacity: 0, duration: 1, stagger: 0.1, clearProps: 'transform,opacity' }, 1.2)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="about" className="about-opening rounded-3xl bg-ink px-5 text-white sm:px-8 lg:px-12">
      <h1 id="about" className="sr-only">
        About us
      </h1>
      <div className="about-name">
        <span aria-hidden="true" className="about-abo">
          {[...'ABO'].map((letter) => (
            <span key={letter} data-letter>
              {letter}
            </span>
          ))}
        </span>
        <span aria-hidden="true" className="about-u-mask">
          <span data-letter className="about-u" />
        </span>
        <span aria-hidden="true" className="about-t">
          <span data-letter>T</span>
        </span>
        <span aria-hidden="true" className="about-s-mask">
          <span className="about-s">S</span>
        </span>

        <AboutScene />
        <div className="about-words">
          <p data-after className="max-w-[12em] text-2xl leading-[1.25] font-light tracking-tight text-balance sm:text-3xl">
            {opening}
          </p>
          <div data-after className="mt-6">
            <ArrowLink to="/projects" variant="fade" size="small">
              See our projects
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
