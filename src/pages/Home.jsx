import ArrowLink from '../components/ArrowLink.jsx'
import HeroScene from '../components/HeroScene.jsx'
import { CameraIcon, DeedIcon, KeyIcon, PlanIcon } from '../components/icons.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { keyNumbers } from '../data/company.js'
import { projects } from '../data/projects.js'
import { testimonials } from '../data/testimonials.js'
import { updates } from '../data/updates.js'

const reasons = [
  { Icon: PlanIcon, title: 'Planned around light', text: 'Rooms are placed for sun, shade and views before the outside is drawn.' },
  { Icon: CameraIcon, title: 'Progress you can see', text: 'Dated photos and a completion figure for every home under construction.' },
  { Icon: DeedIcon, title: 'Papers up front', text: 'Approvals, title and payment schedule are shared before you book.' },
  { Icon: KeyIcon, title: 'One team to handover', text: 'The people who show you the site are the people who give you the keys.' },
]

const formatDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function Section({ className = '', children }) {
  return <section className={`mx-auto max-w-[90rem] px-6 py-14 lg:px-12 lg:py-18 ${className}`}>{children}</section>
}

function Heading({ children }) {
  return <h2 className="max-w-xl font-display text-4xl leading-[1.12] text-white lg:text-5xl">{children}</h2>
}

function Hero() {
  return (
    <section className="p-2 lg:p-3">
      <div className="relative isolate flex h-[calc(100svh-1rem)] min-h-[40rem] flex-col justify-end overflow-hidden rounded-3xl border border-stone/50 lg:h-[calc(100svh-1.5rem)]">
        <HeroScene />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/95 via-ink/55 to-transparent lg:h-2/5 lg:from-ink/90 lg:via-ink/45" />
        <div className="relative flex flex-col gap-6 p-6 lg:flex-row lg:items-end lg:justify-between lg:p-10">
          <div>
            <h1 className="text-3xl leading-tight font-medium tracking-tight text-white lg:text-4xl xl:text-[2.75rem]">Homes raised with care.</h1>
            <p className="mt-3 max-w-md text-lg text-stone">Modern villas and apartments, designed and built by one team.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0 lg:flex-nowrap">
            <ArrowLink to="/projects">View Projects</ArrowLink>
            <ArrowLink to="/contact" variant="outline">
              Book a Site Visit
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>Aloft Residence | Modern villas and apartments</title>
      <SearchBar />
      <Hero />

      <section aria-label="Key numbers" className="mx-auto max-w-[90rem] px-6 pt-10 lg:px-12 lg:pt-14">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {keyNumbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-l border-lamp/60 pl-5">
              <dt className="mt-1 text-muted">{label}</dt>
              <dd className="text-3xl font-medium text-white lg:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading>Homes ready now, and homes on the way.</Heading>
          <ArrowLink to="/projects" variant="outline" className="self-start md:self-auto">
            All Projects
          </ArrowLink>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <img
          src="/images/villa-terrace.webp"
          alt="Covered terrace with outdoor sofas and warm wall lights"
          loading="lazy"
          className="aspect-4/3 w-full rounded-3xl object-cover lg:aspect-square"
        />
        <div>
          <Heading>What you can expect from us.</Heading>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {reasons.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon className="size-8 text-lamp" />
                <h3 className="mt-4 font-display text-xl text-white">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <Heading>Latest from the sites.</Heading>
          <ArrowLink to="/construction-updates" variant="outline" className="mt-8">
            All Updates
          </ArrowLink>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {updates.map((update) => (
            <li key={update.id} className="grid gap-4 py-7 sm:grid-cols-[1fr_10rem] sm:items-center sm:gap-8">
              <div>
                <p className="text-sm text-muted">
                  <time dateTime={update.date}>{formatDate.format(new Date(update.date))}</time>, {update.project}
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-white">{update.title}</h3>
              </div>
              <div>
                <p className="text-sm text-stone">{update.progress}% complete</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                  <div className="h-full bg-lamp" style={{ width: `${update.progress}%` }} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading>From the people who live there.</Heading>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map(({ id, quote, name, project }) => (
            <figure key={id} className="flex flex-col justify-between gap-8 rounded-3xl bg-panel p-8 lg:p-10">
              <blockquote className="font-display text-2xl leading-snug text-white">“{quote}”</blockquote>
              <figcaption className="text-muted">
                {name}, {project}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <section className="px-2 lg:px-3">
        <div className="relative isolate overflow-hidden rounded-3xl px-6 py-24 lg:px-12 lg:py-36">
          <img src="/images/villa-pool.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-ink/20" />
          <Heading>Come and stand in one.</Heading>
          <p className="mt-5 max-w-md text-lg">Choose a project and a day. We’ll walk you through the site and answer your questions.</p>
          <ArrowLink to="/contact" className="mt-9">
            Book a Site Visit
          </ArrowLink>
        </div>
      </section>
    </>
  )
}
