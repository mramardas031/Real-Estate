import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import ArrowLink from '../components/ArrowLink.jsx'
import HomePrices from '../components/HomePrices.jsx'
import { Heading, Panel } from '../components/Panel.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectFacts from '../components/ProjectFacts.jsx'
import ProjectOpening from '../components/ProjectOpening.jsx'
import { useReveal } from '../components/useReveal.js'
import VisitBand from '../components/VisitBand.jsx'
import WorkDone from '../components/WorkDone.jsx'
import { projects } from '../data/projects.js'
import { formatDate, updates } from '../data/updates.js'
import NotFound from './NotFound.jsx'

// The same kind of home first, then the same part of the city.
function similarTo(project) {
  const score = ({ type, location }) => 2 * (type === project.type) + (location === project.location)
  return projects
    .filter((other) => other !== project)
    .toSorted((a, b) => score(b) - score(a))
    .slice(0, 3)
}

function Progress({ name, update }) {
  return (
    <Panel tone="casper" aria-labelledby="progress" className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-2">
      <div>
        <Heading id="progress" data-title className="font-bold!">
          How far it has come
        </Heading>
        <p data-rise className="mt-4 text-lg font-light">
          {update.title}, <time dateTime={update.date}>{formatDate(update.date)}</time>
        </p>
        <ArrowLink to="/construction-updates" variant="clearInk" className="mt-8">
          Construction Updates
        </ArrowLink>
      </div>
      <div data-rise>
        <WorkDone name={name} progress={update.progress} />
      </div>
    </Panel>
  )
}

function ProjectPage({ project }) {
  const root = useRef(null)
  useReveal(root)
  const update = updates.find((entry) => entry.project === project.name && entry.progress < 100)

  return (
    <div ref={root} className="grid grid-cols-1 gap-2 p-2 pb-0 lg:gap-3 lg:p-3 lg:pb-0">
      <title>{`${project.name} | Legacy Residences`}</title>
      <ProjectOpening project={project} />
      <ProjectFacts project={project} />
      <HomePrices project={project} />
      {update && <Progress name={project.name} update={update} />}
      <Panel tone="white" aria-labelledby="similar" className="px-3! sm:px-5! lg:px-9!">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <Heading id="similar" data-title className="font-bold!">
            You may also like
          </Heading>
          <Link to="/projects" className="font-medium underline decoration-dove underline-offset-4 hover:decoration-ink">
            See all projects
          </Link>
        </div>
        <ul className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:gap-x-4 xl:grid-cols-3">
          {similarTo(project).map((other, i) => (
            <li key={other.slug} data-rise className="sm:max-xl:last:hidden">
              <ProjectCard project={other} headingLevel="h3" delay={i * 500} />
            </li>
          ))}
        </ul>
      </Panel>
      <VisitBand
        title={`See ${project.name} in person.`}
        text="Choose a day. We’ll walk you through the site and answer your questions."
        to={`/contact?project=${project.slug}`}
      />
    </div>
  )
}

export default function Project() {
  const { slug } = useParams()
  const project = projects.find((entry) => entry.slug === slug)
  // The key starts a fresh page, with its own choices and entrances, for every project.
  return project ? <ProjectPage key={slug} project={project} /> : <NotFound />
}
