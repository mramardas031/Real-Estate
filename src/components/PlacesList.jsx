import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { filterOptions, projectsByStatus } from '../data/projects.js'
import { ArrowIcon } from './icons.jsx'
import { Heading, Panel } from './Panel.jsx'
import PlaceCard from './PlaceCard.jsx'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger)

const EVERYWHERE = 'Everywhere'
const inPlace = (place) => projectsByStatus.filter(({ location }) => place === EVERYWHERE || location === place)

// The arrow crosses from left to right and its circle turns see-through, as on the buttons.
function AllCard() {
  const root = useRef(null)
  const slide = useRef(null)

  useGSAP(
    (_, contextSafe) => {
      const card = root.current
      const [circle] = gsap.utils.toArray('.place-go')
      slide.current = contextSafe((on) =>
        gsap.to(circle, {
          x: on ? card.clientWidth - 2 * circle.offsetLeft - circle.offsetWidth : 0,
          backgroundColor: on ? 'rgba(255, 255, 255, 0)' : 'rgba(255, 255, 255, 1)',
          color: on ? '#ffffff' : '#161616',
          duration: prefersCalm() ? 0 : 0.6,
          ease: 'power3.inOut',
          overwrite: true,
        }),
      )
    },
    { scope: root },
  )

  return (
    <Link
      ref={root}
      to="/projects"
      onPointerEnter={(event) => event.pointerType === 'mouse' && slide.current(true)}
      onPointerLeave={() => slide.current(false)}
      onFocus={(event) => event.currentTarget.matches(':focus-visible') && slide.current(true)}
      onBlur={() => slide.current(false)}
      className="place-card place-all"
    >
      <span className="place-name">All projects</span>
      <span className="place-go">
        <ArrowIcon className="size-4" />
      </span>
    </Link>
  )
}

// Every project as a small building. Choosing a place leaves only the buildings that stand
// there, and they grow to fill the same space. On narrow screens the cards are a strip to
// swipe through.
export default function PlacesList() {
  const root = useRef(null)
  const before = useRef(null)
  const letters = useRef(0)
  const placed = useRef(false)
  const [place, setPlace] = useState(EVERYWHERE)
  const everywhere = place === EVERYWHERE
  const here = inPlace(place)

  const choose = (option) => {
    if (option === place) return
    // Where the cards are now, also halfway through the last change, which then ends.
    const cells = root.current.querySelectorAll('[data-cell]')
    before.current = Flip.getState(cells)
    letters.current = parseFloat(getComputedStyle(root.current.querySelector('.place-name')).fontSize)
    Flip.killFlipsOf(cells, false)
    gsap.killTweensOf(cells)
    gsap.set(cells, { clearProps: 'all' })
    setPlace(option)
  }

  // The buildings come up from the ground when the section is reached.
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-stand]', {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.06,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.places-street', start: 'top 72%', once: true },
        })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const chosen = root.current.querySelector('[aria-pressed=true]')
      const street = root.current.querySelector('.places-street')
      const underline = (duration) =>
        gsap.to('.places-line', {
          x: chosen.offsetLeft,
          y: chosen.offsetTop + chosen.offsetHeight - 2,
          width: chosen.offsetWidth,
          duration,
          ease: 'expo.out',
          overwrite: true,
        })
      const lively = placed.current && !prefersCalm()
      placed.current = true
      underline(lively ? 0.8 : 0)

      if (before.current) {
        street.scrollLeft = 0
        if (!lively) {
          // Nothing moves.
        } else if (window.matchMedia('(width >= 64rem)').matches) {
          // The names change size with the cards. Scaling them is smoother than new type sizes.
          const names = street.querySelectorAll('.place-name')
          const size = parseFloat(getComputedStyle(names[0]).fontSize)
          if (size !== letters.current) {
            gsap.fromTo(
              names,
              { scale: letters.current / size, transformOrigin: '0% 0%' },
              { scale: 1, duration: 0.8, ease: 'expo.inOut', overwrite: true, clearProps: 'transform' },
            )
          }
          Flip.from(before.current, {
            duration: 0.8,
            ease: 'expo.inOut',
            absolute: true,
            onEnter: (cells) =>
              gsap.fromTo(
                cells,
                { opacity: 0, scale: 0.85 },
                { opacity: 1, scale: 1, duration: 0.5, delay: 0.35, stagger: 0.03, ease: 'power3.out', clearProps: 'opacity,transform' },
              ),
            onLeave: (cells) => gsap.to(cells, { opacity: 0, scale: 0.85, duration: 0.3, ease: 'power2.in' }),
          })
        } else {
          gsap.from(street.querySelectorAll('[data-cell]:not([hidden])'), {
            x: 60,
            opacity: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          })
        }
      }
      before.current = null

      let first = true
      const observer = new ResizeObserver(() => {
        if (!first) underline(0)
        first = false
      })
      // The place too: it changes width when the font arrives.
      observer.observe(chosen.parentElement)
      observer.observe(chosen)
      return () => observer.disconnect()
    },
    { scope: root, dependencies: [place] },
  )

  return (
    <div ref={root}>
      <Panel tone="white" aria-labelledby="where" className="overflow-hidden">
        <div className="flex flex-col gap-x-12 gap-y-6 lg:flex-row lg:items-end lg:justify-between">
          <Heading id="where" data-title>
            Where we build
          </Heading>
          <div data-rise role="group" aria-label="Show the projects in" className="places-choices">
            <span aria-hidden="true" className="places-line" />
            {[EVERYWHERE, ...filterOptions.location].map((option) => (
              <button key={option} type="button" aria-pressed={option === place} onClick={() => choose(option)}>
                {option} <span className="text-sm tabular-nums">{inPlace(option).length}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {here.length} projects, {place}
        </p>

        <ul
          className="places-street"
          data-few={!everywhere || undefined}
          style={{ '--columns': everywhere ? Math.ceil((here.length + 1) / 2) : here.length }}
        >
          {projectsByStatus.map((project) => (
            <li key={project.slug} data-cell hidden={!here.includes(project)}>
              <PlaceCard project={project} />
            </li>
          ))}
          <li data-cell hidden={!everywhere}>
            <AllCard />
          </li>
        </ul>
        <p data-rise className="mt-5 text-sm text-dove">
          Dotted lines show what is still to be built.
        </p>
      </Panel>
    </div>
  )
}
