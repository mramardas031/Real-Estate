import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { projects } from '../data/projects.js'
import { updates } from '../data/updates.js'
import { ArrowIcon } from './icons.jsx'
import { Heading, Panel } from './Panel.jsx'
import { useProgressMotion } from './useProgressMotion.js'

const formatDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

// Each home shows the photo it has in the properties section.
const homes = updates.map((update) => {
  const building = projects.find(({ name }) => name === update.project)
  return { ...update, building, photo: building.photo ?? building }
})

const cardClass =
  'glass-card relative isolate flex min-h-40 cursor-pointer touch-manipulation overflow-hidden rounded-[2.25rem] p-5 text-left text-white sm:p-6 lg:min-h-0 lg:p-5 xl:rounded-[2.75rem] xl:p-6'

// The shade darkens a card while it is pointed at or chosen. The light follows the pointer.
const Glass = () => (
  <>
    <span data-shade className="absolute inset-0 -z-10 bg-ink/45 opacity-0" />
    <span data-light className="glass-light absolute top-0 left-0 -z-10 size-80 rounded-full opacity-0" />
  </>
)

// How far the work has come, as a ring that closes at 100%.
function Ring({ progress }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11 shrink-0 -rotate-90 lg:max-xl:size-9 xl:size-12">
      <circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <circle
        data-ring
        cx="22"
        cy="22"
        r="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100 100"
        strokeDashoffset={100 - progress}
      />
    </svg>
  )
}

function HomeCard({ home, chosen, onChoose, warm }) {
  return (
    <button
      type="button"
      data-card
      data-glass
      aria-pressed={chosen}
      onPointerEnter={(event) => event.pointerType === 'mouse' && onChoose()}
      onFocus={onChoose}
      onClick={onChoose}
      style={{ '--warm': warm }}
      className={`${cardClass} flex-col justify-between gap-5`}
    >
      <Glass />
      <span className="flex w-full items-start justify-between gap-3">
        <span>
          <span className="block text-lg leading-snug font-semibold lg:max-xl:text-base xl:text-xl">{home.project}</span>
          <span className="mt-1 block text-[0.9375rem] leading-snug">
            {home.title}
            <time dateTime={home.date} className="block">
              {formatDate.format(new Date(home.date))}
            </time>
          </span>
        </span>
        <Ring progress={home.progress} />
      </span>
      <span className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="text-4xl leading-none font-medium tracking-tight tabular-nums xl:text-[2.625rem]">
          {home.progress}%<span className="sr-only"> complete</span>
        </span>
        <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm whitespace-nowrap">
          {home.building.handover}
        </span>
      </span>
    </button>
  )
}

// Pointing at a home, tabbing to it or tapping it dissolves the photo into that home and
// moves the line below it to how far the work has come.
export default function SiteProgress() {
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  useProgressMotion(root, index)

  return (
    <div ref={root}>
      <Panel
        tone="coal"
        aria-labelledby="progress"
        className="progress-panel grid gap-y-8 bg-ink! lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:py-12! xl:gap-x-16"
      >
        <div data-intro className="lg:col-start-2">
          <Heading id="progress" className="font-bold! sm:text-5xl! lg:text-[2.75rem]! xl:text-[3.25rem]! xl:leading-[1.08]!">
            Progress you can see.
          </Heading>
          <p className="mt-4 max-w-lg text-lg text-balance text-mist">
            Choose a home to see how far it has come. Pictures show the finished homes.
          </p>
        </div>

        <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div data-frame className="relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
            {homes.map((home, i) => (
              <div
                key={home.id}
                data-photo
                aria-hidden={i !== index}
                className="progress-photo absolute inset-0"
                style={{ opacity: i ? 0 : 1 }}
              >
                <img
                  src={home.photo.image}
                  alt={`${home.project} as it will look when finished. ${home.photo.alt}`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                  style={{ objectPosition: home.focus }}
                />
              </div>
            ))}
          </div>
          {/* The cards say the same to screen readers. */}
          <div aria-hidden="true" className="mt-5 flex items-center gap-5">
            <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                data-bar
                className="size-full origin-left bg-casper"
                style={{ transform: `scaleX(${updates[0].progress / 100})` }}
              />
            </div>
            <p data-built className="w-[4ch] text-right text-xl leading-none font-medium text-white tabular-nums">
              {updates[0].progress}%
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-start-2 lg:auto-rows-fr">
          {homes.map((home, i) => (
            <HomeCard
              key={home.id}
              home={home}
              chosen={i === index}
              onChoose={() => setIndex(i)}
              warm={['100% 100%', '0% 110%', '50% 120%'][i]}
            />
          ))}
          <Link
            to="/construction-updates"
            data-link
            data-glass
            style={{ '--warm': '105% 50%' }}
            className={`${cardClass} items-center justify-between gap-4`}
          >
            <Glass />
            <span className="text-lg font-semibold xl:text-xl">All updates</span>
            <span className="glass-lamp grid size-16 shrink-0 place-items-center rounded-full text-ink xl:size-20">
              <span data-arrow>
                <ArrowIcon className="size-6" />
              </span>
            </span>
          </Link>
        </div>
      </Panel>
    </div>
  )
}
