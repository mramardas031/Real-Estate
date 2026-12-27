import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import { updates } from '../data/updates.js'
import ArrowLink from './ArrowLink.jsx'
import { Heading, Panel } from './Panel.jsx'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const formatDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const buildings = projects.filter(({ name }) => updates.some(({ project }) => project === name))

// How far down the photo the building work has reached, in percent.
const level = ({ top, ground }, progress) => ground - ((ground - top) * progress) / 100

// The photo is drained of light, and comes alive up to the height that is built.
function Building({ building, shown, progress }) {
  return (
    <div
      data-building={building.name}
      style={{ '--level': level(building.stands, progress) }}
      className={`absolute inset-0 transition-opacity duration-700 ease-out-soft ${shown ? '' : 'opacity-0'}`}
      aria-hidden={!shown}
    >
      <img
        src={building.image}
        alt={shown ? `${building.name} as it will look when finished` : ''}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover brightness-[0.34] grayscale"
      />
      <img src={building.image} alt="" loading="lazy" decoding="async" className="built absolute inset-0 size-full object-cover" />
      <div className="build-line absolute inset-x-0 h-px bg-white/80" />
    </div>
  )
}

export default function SiteProgress() {
  const [selected, setSelected] = useState(updates[0])
  const root = useRef(null)
  const previous = useRef(null) // the update shown before this one, once the section has been seen

  useGSAP(
    () => {
      const show = () => {
        const building = buildings.find(({ name }) => name === selected.project)
        const layer = root.current.querySelector(`[data-building="${building.name}"]`)
        const number = root.current.querySelector('[data-number]')
        const from = previous.current?.project === building.name ? previous.current.progress : 0
        const built = { progress: from }
        const draw = () => {
          layer.style.setProperty('--level', level(building.stands, built.progress))
          number.style.setProperty('--level', level(building.stands, built.progress))
          number.firstChild.textContent = `${Math.round(built.progress)}%`
        }
        draw()
        gsap.to(built, {
          progress: selected.progress,
          duration: prefersCalm() ? 0 : from ? 1 : 2.4,
          ease: 'power3.inOut',
          onUpdate: draw,
          onComplete: draw,
        })
        previous.current = selected
      }

      if (previous.current) show()
      else ScrollTrigger.create({ trigger: '[data-picture]', start: 'top 60%', once: true, onEnter: show })
    },
    { scope: root, dependencies: [selected] },
  )

  return (
    <div ref={root}>
      <Panel tone="coal" className="grid items-stretch gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-12">
        <figure>
          <div data-picture className="relative isolate aspect-[1.04] overflow-hidden rounded-2xl bg-ink">
            {buildings.map((building) => (
              <Building
                key={building.name}
                building={building}
                shown={building.name === selected.project}
                progress={updates.find(({ project }) => project === building.name).progress}
              />
            ))}
            <p
              data-number
              aria-hidden="true"
              style={{
                '--level': level(buildings.find(({ name }) => name === selected.project).stands, selected.progress),
              }}
              className="build-number absolute left-5 text-5xl leading-none font-light tracking-tight text-white tabular-nums lg:left-7 lg:text-7xl"
            >
              {`${updates[0].progress}%`}
            </p>
          </div>
          <figcaption className="mt-3 text-sm text-casper">
            Finished design. Colour shows what is built.
          </figcaption>
        </figure>

        <div className="flex flex-col lg:py-6">
          <Heading>Progress you can see.</Heading>
          <p className="mt-4 max-w-md text-lg text-mist">
            Dated photos and a completion figure for every home under construction.
          </p>
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15 lg:mt-auto">
            {updates.map((update) => {
              const active = update === selected
              return (
                <li key={update.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected(update)}
                    className={`flex w-full cursor-pointer items-baseline justify-between gap-6 py-5 text-left transition-colors duration-500 ease-out-soft hover:text-white ${
                      active ? 'text-white' : 'text-casper/80'
                    }`}
                  >
                    <span>
                      <span className="block text-xl leading-snug lg:text-2xl">{update.title}</span>
                      <span className="mt-1.5 block text-[0.9375rem]">
                        {update.project}, <time dateTime={update.date}>{formatDate.format(new Date(update.date))}</time>
                      </span>
                    </span>
                    <span className="text-xl font-light tabular-nums lg:text-2xl">
                      {update.progress}%<span className="sr-only"> complete</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <ArrowLink to="/construction-updates" className="mt-8 self-start lg:mt-auto">
            All Updates
          </ArrowLink>
        </div>
      </Panel>
    </div>
  )
}
