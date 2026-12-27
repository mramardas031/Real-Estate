import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { Heading } from './Panel.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const DUSK = 18 * 60 + 40 // minutes after midnight
const NIGHT = 20 * 60 + 50

const clock = (minutes) => `${Math.floor(minutes / 60) - 12}:${String(minutes % 60).padStart(2, '0')} pm`

// One layer of the scene. Upright screens get a crop that keeps the whole house.
function Layer({ name, alt = '', ...props }) {
  return (
    <picture {...props}>
      <source media="(orientation: portrait)" srcSet={`/images/evening/travertine-phone-${name}.webp`} />
      <img
        src={`/images/evening/travertine-${name}.webp`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-right-bottom"
      />
    </picture>
  )
}

// The panel holds still while the page scrolls past it. Night falls over the house,
// then its lights come on from the ground floor up. Without motion it is simply night.
export default function Evening() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const time = root.current.querySelector('[data-time]')
        const now = { minutes: DUSK }
        time.textContent = clock(DUSK)

        gsap
          .timeline({
            defaults: { ease: 'sine.inOut' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1 },
          })
          .fromTo('[data-night]', { opacity: 0 }, { opacity: 1, duration: 5 }, 0)
          .fromTo('[data-shade]', { opacity: 1 }, { opacity: 0.35, duration: 5 }, 0)
          .fromTo('[data-scene]', { scale: 1.07 }, { scale: 1, duration: 9, ease: 'none' }, 0)
          .fromTo('[data-light="1"]', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 3.4)
          .fromTo('[data-light="2"]', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 4.9)
          .fromTo('[data-light="3"]', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 6.4)
          .to(
            now,
            {
              minutes: NIGHT,
              duration: 9,
              ease: 'none',
              snap: { minutes: 5 },
              onUpdate: () => {
                time.textContent = clock(now.minutes)
              },
            },
            0,
          )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="h-[260svh] motion-reduce:h-auto">
      <div className="sticky top-2 isolate h-[calc(100svh-1rem)] min-h-[34rem] overflow-clip rounded-3xl bg-ink text-white lg:top-3 lg:h-[calc(100svh-1.5rem)]">
        <div data-scene className="absolute inset-0 -z-10 origin-bottom-right">
          <Layer name="base" alt="Travertine House, a three-storey stone villa, as its lights come on after sunset" />
          <Layer name="night" data-night />
          <Layer name="light-1" data-light="1" />
          <Layer name="light-2" data-light="2" />
          <Layer name="light-3" data-light="3" />
        </div>
        <div data-shade className="evening-shade absolute inset-0 -z-10 motion-reduce:opacity-35" />

        <div className="flex h-full flex-col px-5 pt-28 pb-7 sm:px-8 lg:px-12 lg:pb-12 landscape:justify-end">
          <Heading>Planned around light.</Heading>
          <p className="mt-4 max-w-sm text-lg text-mist">
            Rooms are placed for sun, shade and views before the outside is drawn.
          </p>
          <p data-time aria-hidden="true" className="mt-auto text-lg text-white tabular-nums landscape:mt-10">
            {clock(NIGHT)}
          </p>
        </div>
      </div>
    </section>
  )
}
