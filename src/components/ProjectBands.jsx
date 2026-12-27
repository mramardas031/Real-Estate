import { useRef, useState } from 'react'
import { bandShape, projects } from '../data/projects.js'
import ArrowLink from './ArrowLink.jsx'
import { PlusIcon } from './icons.jsx'
import { useBandMotion } from './useBandMotion.js'

const statusOrder = ['Completed', 'Ongoing', 'Upcoming']
const ordered = projects.toSorted((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status))

const nothing = { slug: null, info: false }

const shape = {
  '--band-height': bandShape.height,
  '--photo-ratio': bandShape.photoRatio,
  '--card-ratio': bandShape.cardRatio,
}

// The values explain themselves, so their labels are only read out.
function Fact({ label, children }) {
  return (
    <div data-reveal>
      <dt className="sr-only">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function Band({ project, open, dimmed, info, onOpen, onPress }) {
  const detailsId = `${project.slug}-details`

  return (
    <li
      data-band={project.slug}
      // Move, not enter: a band sliding under a resting mouse must not open itself.
      onPointerMove={(event) => event.pointerType === 'mouse' && onOpen()}
      onFocus={(event) => event.target.matches(':focus-visible') && onOpen()}
      className={`band relative w-[78vw] max-w-88 shrink-0 snap-start lg:w-auto lg:max-w-none xl:min-w-0 xl:shrink xl:grow xl:basis-0 ${
        open ? 'z-10' : ''
      }`}
    >
      {/* The frame tilts while the list item stays still, so the pointer never slips off. */}
      <div data-frame className="absolute inset-0 isolate overflow-hidden rounded-2xl bg-ink text-white">
        {/* Pressing the photo does the same as pressing the name, which is the real button. */}
        <div onClick={onPress} className="absolute inset-0 -z-10 cursor-pointer">
          <div data-type={project.type} className="band-photo absolute inset-y-0 left-1/2 -translate-x-1/2">
            <img
              data-photo
              src={project.image}
              alt={project.alt}
              loading="lazy"
              decoding="async"
              className={`size-full object-cover transition-[filter] duration-[1150ms] ease-out-soft ${
                open ? '' : 'xl:blur-[2px] xl:brightness-90'
              }`}
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 via-45% to-transparent to-75%" />
          <div
            className={`absolute inset-0 bg-ink transition-opacity duration-[1150ms] ease-out-soft ${
              dimmed ? 'opacity-0 xl:opacity-45' : 'opacity-0'
            }`}
          />
        </div>

        <p className="glass pointer-events-none absolute top-3 left-3 rounded-full px-3 py-1 text-sm leading-snug">
          {project.status}
        </p>

        <h3 data-name className="absolute bottom-4 left-4 z-10 origin-bottom-left">
          <button
            type="button"
            aria-expanded={info}
            aria-controls={detailsId}
            onClick={onPress}
            className="flex h-9 cursor-pointer items-center gap-3 rounded-md text-2xl leading-9 font-normal tracking-tight whitespace-nowrap transition-colors duration-300 hover:text-casper xl:h-11 xl:text-3xl xl:leading-11"
          >
            {project.name}
            <PlusIcon
              className={`size-5 transition-[rotate,opacity] duration-500 ease-out-soft ${info ? 'rotate-45' : ''} ${
                open ? '' : 'xl:opacity-0'
              }`}
            />
          </button>
        </h3>

        <p
          data-line
          className="band-line pointer-events-none absolute bottom-4 left-4 text-sm leading-snug text-mist xl:text-lg"
        >
          {project.line}
        </p>

        <div
          id={detailsId}
          data-details
          inert={!info}
          className="band-details glass invisible absolute origin-bottom-left bottom-3 left-3 rounded-xl p-4 sm:p-5"
        >
          {/* The name comes to rest in this space. */}
          <div data-slot className="h-9 xl:h-11" />
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[0.9375rem] leading-snug text-mist">
            {project.configurations && <Fact label="Homes">{project.configurations}</Fact>}
            <Fact label="Location">{project.location}</Fact>
            {!project.homes && <Fact label="Built-up area">{project.area}</Fact>}
            <Fact label="Handover">{project.handover}</Fact>
          </dl>
          {project.homes && (
            <ul data-reveal className="mt-4 grid grid-cols-3 divide-x divide-white/20 border-y border-white/20 py-2.5">
              {project.homes.map(({ size, price }) => (
                <li key={size} className="px-3 first:pl-0 last:pr-0 sm:px-4">
                  <span className="block text-sm leading-snug text-casper">{size}</span>
                  <span className="text-base whitespace-nowrap tabular-nums xl:text-xl">{price}</span>
                </li>
              ))}
            </ul>
          )}
          <div data-reveal className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            {project.homes ? (
              <p className="text-[0.9375rem] whitespace-nowrap text-mist">{project.area}</p>
            ) : (
              <p className="text-2xl whitespace-nowrap tabular-nums">{project.price}</p>
            )}
            <ArrowLink to={`/projects/${project.slug}`}>View Project</ArrowLink>
          </div>
        </div>
      </div>
    </li>
  )
}

// Six properties side by side. Pointing at one opens its band: it widens, and the
// name turns from vertical to horizontal. Pressing the name pops up the details.
// Phones and tablets swipe through cards; small laptops get two rows of three.
export default function ProjectBands() {
  const [{ slug, info }, setShown] = useState(nothing)
  const root = useRef(null)
  useBandMotion(root, slug, info)

  const open = (next) => setShown((shown) => (shown.slug === next ? shown : { slug: next, info: false }))
  const press = (next) => setShown((shown) => ({ slug: next, info: shown.slug !== next || !shown.info }))
  // Details that were asked for stay up until another property is opened.
  const leave = () => setShown((shown) => (shown.info ? shown : nothing))

  return (
    <ul
      ref={root}
      style={shape}
      onPointerLeave={(event) => event.pointerType === 'mouse' && leave()}
      onBlur={(event) => event.currentTarget.contains(event.relatedTarget) || leave()}
      className="bands -mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 xl:flex"
    >
      {ordered.map((project) => (
        <Band
          key={project.slug}
          project={project}
          open={project.slug === slug}
          dimmed={slug !== null && project.slug !== slug}
          info={project.slug === slug && info}
          onOpen={() => open(project.slug)}
          onPress={() => press(project.slug)}
        />
      ))}
    </ul>
  )
}
