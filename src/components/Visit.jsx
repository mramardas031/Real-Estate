import { useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import { visitDays } from '../data/visit.js'
import ArrowLink from './ArrowLink.jsx'
import { useChoiceMotion, useVisitMotion } from './useVisitMotion.js'
import './visit.css'

// One choice out of a few. The options are all the same size, so a single pill can slide
// from one to the next.
function Choice({ legend, name, options, value, onChange, className, optionClassName, children }) {
  const root = useRef(null)
  useChoiceMotion(root, value)

  return (
    <fieldset data-rise className="flex min-w-0 flex-col">
      <legend className="mb-3 text-base text-mist">{legend}</legend>
      <div ref={root} className={`relative isolate grid flex-1 ${className}`}>
        <span data-pill aria-hidden="true" className="absolute top-0 left-0 -z-10 rounded-2xl bg-casper" />
        {options.map((option) => (
          <label key={option.value} className={`visit-option ${optionClassName}`}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              aria-label={option.label}
              className="sr-only"
            />
            {children(option)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const homes = projects.map(({ slug, name, location }) => ({
  value: slug,
  name,
  location,
  label: `${name}, ${location}`,
}))

// The villa from the top of the page, in the same frame. It arrives in the hero's sunset
// and is in full night by the time the panel fills the screen. The visit is planned on
// its dark lawn, and the choices go along to the contact page.
export default function Visit() {
  const root = useRef(null)
  const [days] = useState(() => visitDays())
  const [home, setHome] = useState(homes[0].value)
  const [day, setDay] = useState(() => (days.find(({ saturday }) => saturday) ?? days[0]).value)
  useVisitMotion(root, { home, day })

  const chosenHome = homes.find(({ value }) => value === home)
  const chosenDay = days.find(({ value }) => value === day)

  return (
    <section
      ref={root}
      aria-labelledby="visit"
      className="visit relative isolate flex flex-col overflow-clip rounded-3xl px-5 pt-24 pb-6 text-white sm:px-8 sm:pb-8 lg:px-12 lg:pb-10"
    >
      <h2 id="visit" data-title className="visit-title font-normal tracking-tight">
        Visit a project in person.
      </h2>
      <p data-after className="visit-text mt-5 text-lg text-pretty text-mist">
        Choose a project and a day. We’ll walk you through the site and answer your questions.
      </p>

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

      <div className="visit-plan mt-auto grid gap-x-10 gap-y-7">
        <Choice
          legend="Project"
          name="visit-project"
          options={homes}
          value={home}
          onChange={setHome}
          className="grid-cols-2 gap-1 sm:grid-cols-3"
          optionClassName="px-3.5 py-2.5"
        >
          {({ name, location }) => (
            <>
              <span className="block text-base leading-snug font-medium min-[22.5rem]:whitespace-nowrap">{name}</span>
              <span className="visit-quiet block text-sm leading-snug">{location}</span>
            </>
          )}
        </Choice>

        <Choice
          legend="Day"
          name="visit-day"
          options={days}
          value={day}
          onChange={setDay}
          className="grid-cols-7 gap-1"
          optionClassName="flex flex-col justify-center py-3 text-center"
        >
          {({ weekday, day: number, month }) => (
            <>
              <span className="visit-quiet block text-sm leading-tight">{weekday}</span>
              <span className="my-1 block text-2xl leading-none font-medium tabular-nums xl:text-[1.75rem]">{number}</span>
              <span className="visit-quiet block text-sm leading-tight">{month}</span>
            </>
          )}
        </Choice>

        <div data-rise className="visit-book flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
          <p aria-live="polite" className="text-lg leading-snug">
            <span className="block overflow-hidden font-medium">
              <span key={home} data-chosen="home" className="block">
                {chosenHome.name}
              </span>
            </span>
            <span className="block overflow-hidden text-mist">
              <span key={day} data-chosen="day" className="block whitespace-nowrap">
                {chosenDay.label}
              </span>
            </span>
          </p>
          <ArrowLink to={`/contact?${new URLSearchParams({ project: home, day })}`}>Book a Site Visit</ArrowLink>
        </div>
      </div>
    </section>
  )
}
