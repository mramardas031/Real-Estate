import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import ArrowLink from '../components/ArrowLink.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { Heading, Panel } from '../components/Panel.jsx'
import RollingNumber from '../components/RollingNumber.jsx'
import SiteDrawing from '../components/SiteDrawing.jsx'
import { useBuildMotion } from '../components/useBuildMotion.js'
import { useReveal } from '../components/useReveal.js'
import VisitBand from '../components/VisitBand.jsx'
import { photoOf, projects } from '../data/projects.js'
import { formatDate, history, stages, updates } from '../data/updates.js'

const homes = updates.map((update) => {
  const project = projects.find(({ name }) => name === update.project)
  const { text, earlier } = history[update.project]
  // What has been done, oldest first, then the stages of the build that are still open.
  const finished = [{ date: update.date, title: update.title, text }, ...earlier].reverse()
  const open = stages.filter(({ until }) => until > update.progress)
  const checkpoints = [
    ...finished.map((entry) => ({ ...entry, done: true })),
    ...open.map(({ name }, i) => ({ title: name, status: i ? 'Not complete' : 'In progress', done: false })),
  ]
  return { ...update, slug: project.slug, handover: project.handover, photo: photoOf(project), checkpoints }
})

const notStarted = projects.filter(
  ({ name, status }) => status !== 'Completed' && !updates.some(({ project }) => project === name),
)

const linkClass = 'underline decoration-dove underline-offset-4 hover:decoration-current'

// A link down to the home's diary. Pointing at it rolls the figure up like a meter. Touch
// screens, which cannot point, do it once on opening. Resting the pointer on the name goes to
// the diary without a click. The short rest, in milliseconds, lets a pointer pass over it.
const REST = 90
const QUICK = { quick: true }

function ProgressRow({ home }) {
  const { slug, project, progress } = home
  const [reading, setReading] = useState(false)
  const digits = String(progress)
  const navigate = useNavigate()
  const visit = useRef(null)

  const cancelVisit = () => {
    clearTimeout(visit.current)
    visit.current = null
  }
  // Only a pointer that really moves counts, so scrolling back up under a still pointer does
  // not send the visitor down again.
  const planVisit = (event) => {
    if (event.pointerType !== 'mouse' || visit.current || !(event.movementX || event.movementY)) return
    visit.current = setTimeout(() => navigate(`#${slug}`, { replace: true, state: QUICK }), REST)
  }
  useEffect(() => cancelVisit, [])

  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return
    const start = setTimeout(() => setReading(true), 500)
    return () => clearTimeout(start)
  }, [])

  return (
    <li data-rise>
      <Link
        to={`#${slug}`}
        state={QUICK}
        aria-label={`${project}, ${progress}% complete. See its updates`}
        className="group block py-2"
        onClick={cancelVisit}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setReading(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setReading(false)}
        onFocus={(event) => event.target.matches(':focus-visible') && setReading(true)}
        onBlur={(event) => event.target.matches(':focus-visible') && setReading(false)}
      >
        <span className="flex items-end justify-between gap-4">
          <span
            className="py-1 text-lg font-bold decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline"
            onPointerMove={planVisit}
            onPointerLeave={cancelVisit}
          >
            {project}
          </span>
          <span className={`text-3xl font-light tabular-nums transition-opacity duration-300 ${reading ? '' : 'opacity-0'}`}>
            <RollingNumber>{`${reading ? digits : '0'.repeat(digits.length)}%`}</RollingNumber>
          </span>
        </span>
        <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-white/20">
          <span data-bar className="block h-full origin-left rounded-full bg-casper" style={{ width: `${progress}%` }} />
        </span>
      </Link>
    </li>
  )
}

// A percentage that rolls up from zero like a meter each time it comes into view, whether the
// page has just opened or is scrolled up or down.
function Meter({ value }) {
  const root = useRef(null)
  const [inView, setInView] = useState(false)
  const digits = String(value)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={root} className="inline-block">
      <span className="sr-only">{value}% complete</span>
      <span aria-hidden="true">
        <RollingNumber>{`${inView ? digits : '0'.repeat(digits.length)}%`}</RollingNumber>
      </span>
    </span>
  )
}

// One step of the build. Finished steps are ticked, the others are empty circles. The line
// runs on to the next step, darker as far as the work has come.
function Checkpoint({ done, date, status, title, text }) {
  return (
    <li data-step className="group/step relative grid grid-cols-[1.5rem_1fr] gap-x-5 pb-9 last:pb-0 sm:grid-cols-[1.5rem_7rem_1fr] sm:gap-x-6">
      <span
        data-line
        aria-hidden="true"
        className={`absolute top-7 bottom-1 left-3 w-px -translate-x-1/2 group-last/step:hidden ${done ? 'bg-ink' : 'bg-casper'}`}
      />
      <span
        data-mark
        className={`row-span-2 grid size-6 place-items-center rounded-full sm:row-span-1 ${done ? 'bg-ink text-white' : 'border-[1.5px] border-casper'}`}
      >
        {done && (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5.5 12.5 4.5 4.5 8.5-9.5" />
          </svg>
        )}
        {done && <span className="sr-only">Complete</span>}
      </span>
      {date ? (
        <time dateTime={date} className="text-dove">
          {formatDate(date)}
        </time>
      ) : (
        <span className="text-dove">{status}</span>
      )}
      <div className="col-start-2 sm:col-start-3">
        <h3 className={done ? 'font-medium' : 'text-dove'}>{title}</h3>
        {text && <p className="mt-1 max-w-[30em] leading-relaxed text-pretty text-dove">{text}</p>}
      </div>
    </li>
  )
}

// The name and the figure come first, then the checkpoints. Every second home has its photo on the right. On phones the photo stands between the
// figure and the updates.
function Diary({ home, mirrored }) {
  const { slug, project, progress, handover, photo, focus, shape } = home
  const words = mirrored ? 'lg:col-start-1' : 'lg:col-start-2'

  return (
    <Panel
      tone="white"
      id={slug}
      aria-labelledby={`${slug}-name`}
      className={`grid gap-x-16 gap-y-8 px-3! lg:grid-rows-[auto_1fr] lg:gap-y-20 lg:px-9! lg:py-24! xl:gap-x-24 ${
        mirrored ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'
      }`}
    >
      <header className={`lg:row-start-1 ${words}`}>
        <div className="flex items-baseline justify-between gap-6">
          <Heading id={`${slug}-name`} data-title className="font-bold! lg:text-[2.75rem]! xl:text-6xl!">
            {project}
          </Heading>
          <p className="text-3xl leading-[1.2] font-light tracking-tight tabular-nums lg:text-5xl xl:text-6xl">
            <Meter value={progress} />
          </p>
        </div>
        <p data-rise className="mt-2 flex justify-between gap-6 text-dove lg:mt-3 lg:text-lg">
          {handover}
          <span aria-hidden="true">complete</span>
        </p>
      </header>

      <div className={`lg:row-span-2 lg:row-start-1 ${mirrored ? 'lg:col-start-2' : 'lg:col-start-1'}`}>
        <figure className="lg:sticky lg:top-24">
          <div data-build className="overflow-hidden rounded-3xl">
            <img
              data-settle
              src={photo.image}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="max-h-[70svh] w-full object-cover lg:max-h-[calc(100svh-10rem)]"
              style={{ aspectRatio: shape, objectPosition: focus }}
            />
          </div>
          {progress < 100 && <figcaption className="mt-3 text-sm text-dove">Artist’s impression of the finished home</figcaption>}
        </figure>
      </div>

      <div className={`mt-4 lg:row-start-2 lg:mt-0 ${words}`}>
        <ol>
          {home.checkpoints.map((checkpoint) => (
            <Checkpoint key={checkpoint.date ?? checkpoint.title} {...checkpoint} />
          ))}
        </ol>
        <p data-rise className="mt-8 lg:mt-10">
          <Link to={`/projects/${slug}`} aria-label={`See the project, ${project}`} className={`inline-block py-2 ${linkClass}`}>
            See the project
          </Link>
        </p>
      </div>
    </Panel>
  )
}

// A home whose building has not begun. The date is in the palette's pale blue.
function NextHome({ project }) {
  const { slug, name, line, location, handover } = project
  const { image, alt } = photoOf(project)

  return (
    <li>
      <Link to={`/projects/${slug}`} className="group block rounded-3xl">
        <div data-build className="h-[24rem] overflow-hidden rounded-3xl lg:h-[min(36rem,70svh)]">
          <div className="size-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.04] group-focus-visible:scale-[1.04]">
            <img data-settle src={image} alt={alt} loading="lazy" decoding="async" className="size-full object-cover object-[50%_25%]" />
          </div>
        </div>
        <div data-rise className="mt-5 flex items-baseline justify-between gap-6">
          <h3 className="text-2xl font-bold tracking-tight decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline lg:text-3xl">
            {name}
          </h3>
          <p className="shrink-0 font-medium text-casper lg:text-lg">{handover}</p>
        </div>
        <p data-rise className="mt-1 text-mist">
          {location}. {line}
        </p>
      </Link>
    </li>
  )
}

export default function ConstructionUpdates() {
  const root = useRef(null)
  useReveal(root)
  useBuildMotion(root)

  return (
    <div ref={root} className="grid grid-cols-1 gap-2 p-2 pb-0 lg:gap-3 lg:p-3 lg:pb-0">
      <title>Construction updates | Legacy Residences</title>
      <section className="site-sky rounded-3xl bg-ink px-5 pt-28 pb-8 text-white sm:px-8 lg:px-12 lg:pt-32 lg:pb-10">
        <div className="relative">
          <PageTitle className="text-[clamp(2rem,8vw,2.75rem)]! lg:text-[3.25rem]!">Watch your home go up.</PageTitle>
          <p data-rise className="mt-3 max-w-xl text-lg text-pretty text-mist">
            What was finished on each site, and when. Choose a home to see its updates.
          </p>
          <SiteDrawing homes={homes} className="absolute right-0 bottom-0 hidden w-[min(32rem,calc(100%-41rem))] lg:block" />
        </div>
        <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-3 lg:mt-10">
          {homes.map((home) => (
            <ProgressRow key={home.id} home={home} />
          ))}
        </ul>
      </section>

      {homes.map((home, i) => (
        <Diary key={home.id} home={home} mirrored={i % 2 === 1} />
      ))}

      {notStarted.length > 0 && (
        <Panel tone="glass" aria-labelledby="next" className="relative isolate overflow-hidden lg:py-24!">
          {/* The first home, out of focus, for the black to be see-through over. */}
          <img
            src={photoOf(notStarted[0]).image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 size-full scale-125 object-cover blur-3xl"
          />
          <div className="absolute inset-0 -z-10 bg-ink/80" />
          <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
            <Heading id="next" data-title className="text-4xl! font-bold! lg:text-5xl! xl:text-6xl!">
              Work starts next
            </Heading>
            <p data-rise className="max-w-md text-lg text-pretty text-mist lg:justify-self-end">
              Building has not begun on these homes. Their updates will appear here once it does.
            </p>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-16 lg:gap-x-8">
            {notStarted.map((project) => (
              <NextHome key={project.slug} project={project} />
            ))}
          </ul>
          <div data-rise className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-6 lg:mt-16">
            <ArrowLink to="/projects?status=upcoming" variant="fade">Upcoming Projects</ArrowLink>
            <p className="text-sm text-mist">Artist’s impressions of the finished homes</p>
          </div>
        </Panel>
      )}

      <VisitBand title="Stand on the site yourself." text="Visit a home while it is being built, and ask the people building it." />
    </div>
  )
}
