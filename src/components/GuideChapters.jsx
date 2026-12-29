import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router'
import { chapters } from '../data/guide.js'
import { Panel } from './Panel.jsx'
import { useChapterMotion } from './useGuideMotion.js'
import { useChoiceMotion } from './useVisitMotion.js'

const WIDE = '(width >= 64rem)' // the lg breakpoint

function subscribe(callback) {
  const query = window.matchMedia(WIDE)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

// Each area contains the one inside it. The boxes show the order, not real proportions.
// The colours are layers of their own, so they can grow while the words stay still.
function AreaDiagram() {
  return (
    <div data-piece data-area="super" className="relative isolate rounded-3xl p-4">
      <div data-layer className="absolute inset-0 -z-10 rounded-3xl bg-white" />
      <div data-words>
        <p className="font-semibold">Super built-up area</p>
        <p className="text-sm">Adds a share of lobbies, stairs and lifts</p>
      </div>
      <div data-area="built" className="relative isolate mt-3 rounded-2xl p-4">
        <div data-layer className="absolute inset-0 -z-10 rounded-2xl bg-mist" />
        <div data-words>
          <p className="font-semibold">Built-up area</p>
          <p className="text-sm">Adds the outer walls and balconies</p>
        </div>
        <div data-area="carpet" className="mt-3 rounded-xl bg-casper px-4 pt-8 pb-4 lg:pt-4 xl:pt-8">
          <p className="text-2xl font-semibold tracking-tight">Carpet area</p>
          <p className="text-sm">The floor inside your own walls</p>
        </div>
      </div>
    </div>
  )
}

// The six checks in one screen. On wide screens the subjects stand on the left, and pointing at
// one pops its information out on the right, where all six share one grid cell, so the card is
// as tall as the longest and never changes size. On narrow screens a tap opens it underneath.
export default function GuideChapters() {
  const { hash } = useLocation()
  const [chosen, setChosen] = useState(() => chapters.find(({ id }) => `#${id}` === hash)?.id ?? chapters[0].id)
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches)
  const root = useRef(null)
  useChoiceMotion(root, chosen)
  useChapterMotion(root, chosen, wide)

  // A short rest, so crossing the subjects on the way to the card changes nothing.
  const resting = useRef(0)
  useEffect(() => () => clearTimeout(resting.current), [])

  function choose(id) {
    clearTimeout(resting.current)
    setChosen(id)
  }

  function point(event, id) {
    if (!wide || event.pointerType !== 'mouse') return
    clearTimeout(resting.current)
    resting.current = setTimeout(() => setChosen(id), 90)
  }

  return (
    <Panel tone="white" aria-labelledby="checks">
      <h2 id="checks" className="sr-only">
        The six checks
      </h2>
      <ul
        ref={root}
        data-rise
        className="relative isolate grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:grid-rows-6 lg:gap-x-8 xl:gap-x-12 lg:gap-y-0"
      >
        <li aria-hidden="true" data-pill className="absolute top-0 left-0 -z-10 rounded-3xl bg-ink max-lg:hidden" />
        <li aria-hidden="true" data-card className="col-start-2 row-span-full -z-10 rounded-3xl bg-mist max-lg:hidden" />
        {chapters.map(({ id, title, paragraphs, ask, diagram }, i) => (
          <li key={id} className="lg:contents">
            <h3 className="lg:col-start-1 lg:self-center" style={{ gridRowStart: i + 1 }}>
              <button
                type="button"
                data-lit={chosen === id || undefined}
                aria-expanded={chosen === id}
                aria-controls={id}
                onClick={() => choose(id)}
                onFocus={(event) => wide && event.currentTarget.matches(':focus-visible') && choose(id)}
                onPointerEnter={(event) => point(event, id)}
                onPointerLeave={() => clearTimeout(resting.current)}
                className="min-h-14 w-full cursor-pointer touch-manipulation rounded-3xl px-5 py-3 text-left text-lg leading-snug font-semibold text-dove transition-colors duration-300 hover:text-ink data-lit:text-white max-lg:bg-mist max-lg:text-ink max-lg:data-lit:bg-ink lg:w-fit xl:text-xl"
              >
                {title}
              </button>
            </h3>
            <div id={id} data-panel className="overflow-hidden lg:col-start-2 lg:row-span-full">
              <div className="flex h-full flex-col gap-7 rounded-3xl bg-mist p-5 max-lg:mt-2 sm:p-8 lg:gap-5 lg:bg-transparent xl:gap-7 xl:p-10">
                <p data-piece aria-hidden="true" className="text-4xl leading-[1.15] font-bold tracking-tight text-balance max-lg:hidden xl:text-[2.75rem]">
                  {title}
                </p>
                <div className={`grid items-start gap-7 lg:gap-5 xl:gap-7 ${diagram ? 'xl:grid-cols-2' : ''}`}>
                  <div className={`grid max-w-[38rem] gap-4 leading-relaxed text-pretty ${diagram ? '' : 'xl:text-lg xl:leading-relaxed'}`}>
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph} data-piece>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {diagram && <AreaDiagram />}
                </div>
                <div data-piece className="mt-auto border-t border-ink/15 pt-5">
                  <p className="font-medium">Ask the seller</p>
                  <p className="mt-1 text-xl leading-snug font-semibold tracking-tight text-pretty xl:text-2xl">“{ask}”</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
