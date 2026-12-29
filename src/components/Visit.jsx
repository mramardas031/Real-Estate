import { useRef } from 'react'
import { visitLine } from '../data/visit.js'
import ArrowLink from './ArrowLink.jsx'
import { useVisitMotion } from './useVisitMotion.js'
import './visit.css'

// The villa from the top of the page, in the same frame. It arrives in the hero's sunset
// and is in full night by the time the panel fills the screen. The project and the day are
// chosen on the contact page, after the button.
export default function Visit() {
  const root = useRef(null)
  useVisitMotion(root)

  return (
    <section
      ref={root}
      aria-labelledby="visit"
      className="visit relative isolate flex flex-col overflow-clip rounded-3xl px-5 pt-24 pb-6 text-white sm:px-8 sm:pb-8 lg:px-12 lg:pb-10"
    >
      <div className="visit-words">
        <h2 id="visit" data-title className="visit-title font-normal tracking-tight">
          Visit a project in person.
        </h2>
        <p data-after className="visit-text mt-5 text-lg text-pretty text-mist lg:mt-7">
          Choose a project and a day. We’ll walk you through the site and answer your questions.
        </p>
      </div>

      <div className="visit-view">
        <div className="visit-scene">
          <div data-scene className="visit-camera absolute inset-0">
            <img
              src="/images/evening/villa-lit.webp"
              alt="The villa at night with every window lit"
              width="2400"
              height="1350"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full"
            />
            <img
              data-sunset
              src="/images/villa.webp"
              alt=""
              width="2688"
              height="1512"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full opacity-0"
            />
          </div>
        </div>
      </div>

      <div data-end className="mt-auto flex flex-col items-center gap-6 text-center lg:gap-7">
        <p data-rise className="max-w-[24ch] text-2xl leading-snug font-light tracking-tight text-balance sm:max-w-none lg:text-3xl">
          “{visitLine}”
        </p>
        <div data-rise>
          <ArrowLink to="/contact" variant="fade" size="large">
            Book a Site Visit
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
