import { useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import { levelOf, updates } from '../data/updates.js'
import ArrowLink from './ArrowLink.jsx'
import { Heading, Panel } from './Panel.jsx'
import { useProgressMotion } from './useProgressMotion.js'

const formatDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const rows = updates.map((update) => ({ ...update, building: projects.find(({ name }) => name === update.project) }))

// What is built is in colour, up to the line. What is still to come is black and white.
function Photo({ row, shown, first }) {
  const picture = {
    src: row.image ?? row.building.image,
    loading: 'lazy',
    decoding: 'async',
    style: { objectPosition: row.focus },
  }
  return (
    <div data-photo aria-hidden={!shown} className="progress-photo absolute inset-0" style={{ '--level': levelOf(row), opacity: first ? 1 : 0 }}>
      <div className="absolute inset-0">
        <img
          {...picture}
          alt={`${row.project} as it will look when finished. ${row.building.alt}`}
          className="absolute inset-0 size-full object-cover brightness-[0.62] contrast-110 grayscale"
        />
        <img {...picture} alt="" className="built absolute inset-0 size-full object-cover" />
      </div>
    </div>
  )
}

// Pointing at a home, tabbing to it or tapping it shows its photo and percentage.
// The photo stays when the pointer leaves, and the list goes back to plain text.
export default function SiteProgress() {
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  const [boxed, setBoxed] = useState(false)
  useProgressMotion(root, { index, boxed })

  const show = (i) => {
    setIndex(i)
    setBoxed(true)
  }

  return (
    <div ref={root}>
      <Panel
        tone="coal"
        aria-labelledby="progress"
        className="progress-panel relative isolate grid gap-y-8 overflow-clip lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-9 lg:py-12! xl:gap-x-16"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* A little taller than the panel, so its edges stay hidden while it drifts. */}
          <img
            data-backdrop
            src="/images/properties/cedar-house.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="progress-backdrop absolute -top-[6%] right-0 h-[112%] w-full object-cover lg:w-[70%]"
          />
          {/* The clouds of the hero's sunset, laid over the villa's plain sky. */}
          <img
            src="/images/villa.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="progress-clouds absolute inset-x-0 top-0 h-[75%] w-full object-cover object-top-left"
          />
          <div className="progress-tint absolute inset-0" />
        </div>

        <div className="lg:col-start-2">
          <Heading id="progress" className="font-bold! sm:text-5xl! xl:text-6xl! xl:leading-[1.08]!">
            Progress you can see.
          </Heading>
          <p className="mt-4 max-w-lg text-lg text-balance text-white">
            Colour shows what is built. Black and white is still to come.
          </p>
        </div>

        <div
          data-frame
          className="relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-ink lg:col-start-1 lg:row-span-2 lg:row-start-1"
        >
          <div className="absolute inset-0">
            {rows.map((row, i) => (
              <Photo key={row.id} row={row} shown={i === index} first={i === 0} />
            ))}
          </div>
          <div data-marker aria-hidden="true" className="build-marker absolute inset-0" style={{ '--level': levelOf(updates[0]) }}>
            <div className="build-line absolute inset-x-0 h-0.5 bg-casper" />
            <p
              data-number
              className="build-number absolute left-5 text-6xl leading-none font-semibold tracking-tight text-white tabular-nums lg:left-7 xl:text-8xl"
            >
              {`${updates[0].progress}%`}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-7 lg:col-start-2">
          <div className="progress-glass rounded-[1.75rem] p-2 lg:max-h-[32rem] lg:flex-1">
            <div
              className="relative h-full"
              onPointerLeave={(event) => event.pointerType === 'mouse' && setBoxed(false)}
              onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setBoxed(false)}
            >
              <div data-box className="absolute inset-x-0 top-0 overflow-hidden rounded-[1.25rem] bg-white/10 opacity-0">
                <div data-fill-level className="size-full bg-dove" />
              </div>
              <ul className="relative grid h-full gap-1 lg:auto-rows-fr">
                {rows.map((row, i) => (
                  <li key={row.id} data-row>
                    <button
                      type="button"
                      aria-pressed={i === index}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && show(i)}
                      onFocus={() => show(i)}
                      onClick={() => show(i)}
                      className="grid size-full cursor-pointer touch-manipulation grid-cols-[1fr_auto] items-center gap-x-4 rounded-[1.25rem] px-4 py-4 text-left sm:px-6 lg:py-5"
                    >
                      <span>
                        <span className="block text-xl leading-snug font-semibold text-white lg:text-2xl">{row.project}</span>
                        <span
                          className={`mt-1 block text-[0.9375rem] leading-normal transition-colors duration-300 ${
                            i === index ? 'text-white' : 'text-casper'
                          }`}
                        >
                          <span className="block">{row.title}</span>
                          <time dateTime={row.date} className="block">
                            {formatDate.format(new Date(row.date))}
                          </time>
                        </span>
                      </span>
                      {/* When it is ready gives way to how far it has come. */}
                      <span className="grid items-center justify-items-end">
                        <span data-ready className="col-start-1 row-start-1 text-[0.9375rem] text-mist max-sm:hidden">
                          {row.building.handover}
                        </span>
                        <span
                          data-percent
                          className="col-start-1 row-start-1 text-3xl font-semibold text-white tabular-nums opacity-0 lg:text-5xl"
                        >
                          {row.progress}%<span className="sr-only"> complete</span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ArrowLink to="/construction-updates" className="self-start lg:mt-auto">
            All Updates
          </ArrowLink>
        </div>
      </Panel>
    </div>
  )
}
