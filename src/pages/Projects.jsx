import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useSearchParams } from 'react-router'
import ArrowLink from '../components/ArrowLink.jsx'
import Choice from '../components/Choice.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { Panel } from '../components/Panel.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Sky from '../components/Sky.jsx'
import { prefersCalm } from '../components/useButtonMotion.js'
import { useReveal } from '../components/useReveal.js'
import VisitBand from '../components/VisitBand.jsx'
import { filterOptions, priceNote, projectsByStatus, startingPrice } from '../data/projects.js'

const legends = { location: 'Location', type: 'Type', status: 'Status' }

const filters = Object.entries(filterOptions).map(([name, options]) => ({
  name,
  options: [{ value: '', label: 'Any' }, ...options.map((label) => ({ value: label.toLowerCase(), label }))],
}))

// The home page's search bar writes the same address, such as /projects?type=villa. A value
// no project has counts as "Any".
function readFilters(params) {
  return Object.fromEntries(
    filters.map(({ name, options }) => {
      const value = (params.get(name) ?? '').toLowerCase()
      return [name, options.some((option) => option.value === value) ? value : '']
    }),
  )
}

export default function Projects() {
  const root = useRef(null)
  const list = useRef(null)
  const [params, setParams] = useSearchParams()
  useReveal(root)

  const chosen = readFilters(params)
  const found = projectsByStatus.filter((project) =>
    filters.every(({ name }) => !chosen[name] || project[name].toLowerCase() === chosen[name]),
  )
  const filtered = Object.values(chosen).some(Boolean)

  const choose = (name, value) =>
    setParams(Object.entries({ ...chosen, [name]: value }).filter(([, choice]) => choice), { replace: true })

  // New results rise into place. The first ones are simply there.
  const results = found.map(({ slug }) => slug).join()
  const shown = useRef(results)
  useGSAP(
    () => {
      if (shown.current === results) return
      shown.current = results
      if (prefersCalm()) return
      gsap.fromTo(
        list.current.children,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' },
      )
    },
    { dependencies: [results] },
  )

  return (
    <div ref={root} className="grid grid-cols-1 gap-2 p-2 pb-0 lg:gap-3 lg:p-3 lg:pb-0">
      <title>Projects | Legacy Residences</title>
      {/* On wide screens it is a little narrower than the page. The logo and menu move in with it. */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-ink px-5 pt-28 pb-6 text-white sm:px-8 lg:px-12 lg:pt-32 lg:pb-9 xl:mx-10">
        <Sky />
        <PageTitle className="font-bold!">Find your way home.</PageTitle>
        <p data-rise className="mt-4 max-w-lg text-lg text-pretty text-white">
          Villas and towers in {filterOptions.location.length} parts of the city, from {startingPrice}.
        </p>
        <form
          aria-label="Filter projects"
          onSubmit={(event) => event.preventDefault()}
          className="mt-10 grid gap-x-8 gap-y-5 sm:flex sm:flex-wrap xl:justify-between xl:max-[86rem]:gap-x-4 lg:mt-12"
        >
          {filters.map(({ name, options }) => (
            <Choice
              key={name}
              legend={legends[name]}
              name={name}
              options={options}
              value={chosen[name]}
              onChange={(value) => choose(name, value)}
              hover
              outlined
              className="flex flex-wrap content-start gap-1.5"
              optionClassName="grid min-h-11 place-items-center px-4 text-[0.9375rem] xl:max-[86rem]:px-3 font-medium"
            >
              {({ label }) => label}
            </Choice>
          ))}
        </form>
      </section>

      <Panel tone="white" aria-label="Results" className="px-3! pt-10! sm:px-5! lg:px-9!">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <p aria-live="polite" className="text-2xl font-bold tracking-tight">
            {found.length} {found.length === 1 ? 'project' : 'projects'}
          </p>
          <p className="text-[0.9375rem] font-light text-coal">{priceNote}</p>
        </div>
        {found.length > 0 ? (
          <ul ref={list} className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:gap-x-4 xl:grid-cols-3">
            {found.map((project, i) => (
              <li key={project.slug}>
                <ProjectCard project={project} delay={(i % 3) * 500} />
              </li>
            ))}
          </ul>
        ) : (
          <div ref={list} className="flex flex-col items-start gap-6 py-10">
            <p className="max-w-md text-2xl leading-snug text-balance">
              No project matches all of these choices. Try changing one of them.
            </p>
          </div>
        )}
        {filtered && (
          <ArrowLink variant="clearInk" type="button" onClick={() => setParams({}, { replace: true })} className="mt-12">
            Show All Projects
          </ArrowLink>
        )}
      </Panel>

      <VisitBand
        title="Photos only say so much."
        text="Choose a project and a day, and walk through it with the people who built it."
      />
    </div>
  )
}
