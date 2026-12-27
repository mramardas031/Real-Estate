import { useRef } from 'react'
import { keyNumbers } from '../data/company.js'
import ArrowLink from './ArrowLink.jsx'
import HeroScene from './HeroScene.jsx'
import SearchBar from './SearchBar.jsx'
import { useHeroMotion } from './useHeroMotion.js'

export default function Hero() {
  const root = useRef(null)
  useHeroMotion(root)

  return (
    <div ref={root}>
      <SearchBar />
      <section className="p-2 lg:p-3">
        <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-ink md:h-[calc(100svh-1rem)] md:min-h-[42rem] lg:h-[calc(100svh-1.5rem)]">
          <HeroScene />
          <div
            data-hero="content"
            className="relative flex flex-col gap-8 p-5 pt-[20rem] md:p-6 lg:flex-row lg:items-end lg:justify-between lg:p-10"
          >
            <div className="max-w-lg lg:mb-10">
              <h1
                data-hero="title"
                className="text-3xl leading-[1.2] font-normal tracking-tight text-white lg:text-4xl xl:text-[2.75rem]"
              >
                Homes designed and built by one team.
              </h1>
              <p data-hero="text" className="mt-4 max-w-md text-lg text-balance text-mist">
                Modern villas and apartments, from first plan to handover.
              </p>
              <div data-hero="actions" className="mt-7 flex flex-wrap gap-3">
                <ArrowLink to="/projects" glass>
                  View Projects
                </ArrowLink>
                <ArrowLink to="/contact" variant="outline" glass>
                  Book a Site Visit
                </ArrowLink>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-4 lg:w-[22rem] lg:shrink-0 lg:grid-cols-2">
              {keyNumbers.map(({ value, label }) => (
                <div
                  key={label}
                  data-hero="stat"
                  className="glass flex flex-col-reverse justify-end rounded-2xl px-3.5 py-3.5 lg:px-5 lg:py-4"
                >
                  <dt className="mt-1 text-sm tracking-tight text-mist sm:tracking-normal">{label}</dt>
                  <dd
                    data-hero="number"
                    data-value={value}
                    className="text-2xl leading-tight font-light text-white tabular-nums lg:text-[1.75rem]"
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
