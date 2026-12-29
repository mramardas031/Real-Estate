import { useRef, useState } from 'react'
import { papers } from '../data/guide.js'
import { Heading, Panel } from './Panel.jsx'
import RollingNumber from './RollingNumber.jsx'
import { useTickMotion } from './useGuideMotion.js'

const STORE = 'buyers-guide-papers'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE))
    return Array.isArray(saved) ? papers.map(({ id }) => id).filter((id) => saved.includes(id)) : []
  } catch {
    return []
  }
}

// A plain see-through card. The grey of the panel shows through it, less so once it is ticked,
// and ticking fills the ring.
function PaperCard({ name, text, ticked, onToggle }) {
  const root = useRef(null)
  const press = useTickMotion(root, ticked)

  return (
    <li data-rise>
      <div ref={root} className="h-full">
        <label
          {...press}
          className="relative isolate flex h-full min-h-36 cursor-pointer touch-manipulation items-start justify-between gap-4 overflow-hidden rounded-[2.25rem] border border-white/30 bg-ink/60 p-6 text-white transition-colors duration-300 hover:bg-ink/70 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
        >
          <input type="checkbox" checked={ticked} onChange={onToggle} className="sr-only" />
          <span data-shade aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60 opacity-0" />
          <span>
            <span className="block text-lg leading-snug font-semibold xl:text-xl">{name}</span>
            <span className="mt-1 block text-[0.9375rem] leading-snug text-pretty">{text}</span>
          </span>
          <svg viewBox="0 0 44 44" aria-hidden="true" className="size-9 shrink-0">
            <circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.6" />
            <circle data-dot cx="22" cy="22" r="20.5" fill="currentColor" />
          </svg>
        </label>
      </div>
    </li>
  )
}

// The ticks stay in the visitor's own browser, so the list can be finished over many visits.
export default function PaperChecklist() {
  const [ticked, setTicked] = useState(load)

  function toggle(id) {
    const next = ticked.includes(id) ? ticked.filter((other) => other !== id) : [...ticked, id]
    setTicked(next)
    try {
      localStorage.setItem(STORE, JSON.stringify(next))
    } catch {
      // Storage is blocked. The list still works until the page is closed.
    }
  }

  return (
    <Panel tone="cool" id="papers" aria-labelledby="papers-title" className="grid gap-x-16 gap-y-10 lg:grid-cols-[2fr_3fr]">
      <div>
        <div className="lg:sticky lg:top-28">
          <Heading id="papers-title" data-title className="font-bold!">
            Papers to collect
          </Heading>
          <p data-rise className="mt-4 max-w-sm text-lg">
            Tick each one as you get it. Your list is saved on this device.
          </p>
          <p data-rise aria-live="polite" className="mt-10 text-6xl leading-none font-bold tracking-tight tabular-nums lg:text-8xl">
            <RollingNumber>{String(ticked.length)}</RollingNumber>
            <span className="text-2xl font-medium lg:text-4xl"> of {papers.length}</span>
          </p>
        </div>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {papers.map(({ id, name, text }) => (
          <PaperCard
            key={id}
            name={name}
            text={text}
            ticked={ticked.includes(id)}
            onToggle={() => toggle(id)}
          />
        ))}
      </ul>
    </Panel>
  )
}
