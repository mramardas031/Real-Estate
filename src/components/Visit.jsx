import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import ArrowLink from './ArrowLink.jsx'
import { Heading } from './Panel.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// The villa from the top of the page, later the same evening.
export default function Visit() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-villa]',
          { scale: 1.14 },
          {
            scale: 1,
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
      className="relative isolate flex h-[44rem] max-h-[calc(100svh-1rem)] min-h-[34rem] flex-col justify-end overflow-clip rounded-3xl p-5 text-white sm:p-8 lg:h-[calc(100svh-1.5rem)] lg:max-h-none lg:p-12"
    >
      <img
        data-villa
        src="/images/evening/villa-lit.webp"
        alt="The villa at night with every window lit"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-[36%_50%] max-md:h-3/4 lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-25% via-ink/75 via-45% to-transparent to-65% lg:from-0% lg:via-ink/40 lg:via-35% lg:to-60%" />
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <Heading>Visit a project in person.</Heading>
          <p className="mt-4 max-w-md text-lg text-mist">
            Choose a project and a day. We’ll walk you through the site and answer your questions.
          </p>
        </div>
        <ArrowLink to="/contact" className="shrink-0 self-start md:self-auto">
          Book a Site Visit
        </ArrowLink>
      </div>
    </section>
  )
}
