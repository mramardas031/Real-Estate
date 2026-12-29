import { useRef } from 'react'
import { eveningLines } from '../data/evening.js'
import { nightTime, useEveningMotion } from './useEveningMotion.js'

// One layer of the scene. Upright screens get a crop that keeps the whole house.
function Layer({ name, alt = '', ...props }) {
  return (
    <picture {...props}>
      <source media="(orientation: portrait)" srcSet={`/images/evening/travertine-phone-${name}.webp`} />
      <img
        src={`/images/evening/travertine-${name}.webp`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-right-bottom"
      />
    </picture>
  )
}

// The panel holds still while the page scrolls past it. Night falls over the house, its
// lights come on from the ground floor up, and the quote changes with them. Without
// motion it is simply night, with the last quote.
export default function Evening() {
  const root = useRef(null)
  useEveningMotion(root)

  return (
    <section ref={root} aria-labelledby="evening" className="h-[340svh] motion-reduce:h-auto">
      <div className="sticky top-2 isolate h-[calc(100svh-1rem)] min-h-[34rem] overflow-clip rounded-3xl bg-ink text-white lg:top-3 lg:h-[calc(100svh-1.5rem)]">
        <div data-scene className="absolute inset-0 -z-10 origin-bottom-right">
          <Layer name="base" alt="Travertine House, a three-storey stone villa, as its lights come on after sunset" />
          <Layer name="night" data-night className="will-change-[opacity]" />
          <Layer name="light-1" data-light="1" className="will-change-[opacity]" />
          <Layer name="light-2" data-light="2" className="will-change-[opacity]" />
          <Layer name="light-3" data-light="3" className="will-change-[opacity]" />
        </div>
        <div data-shade className="evening-shade absolute inset-0 -z-10 motion-reduce:opacity-35" />
        <div className="evening-foot absolute inset-x-0 bottom-0 -z-10 landscape:hidden" />

        <div className="flex h-full flex-col px-5 pt-24 pb-7 sm:px-8 lg:px-12 lg:pb-12 landscape:pt-32">
          <h2 id="evening" className="text-xl text-mist">
            Planned around light.
          </h2>
          {/* The quotes share one grid cell, so the tallest sets the height and nothing jumps. */}
          <div className="mt-3 grid text-[1.75rem] text-pretty leading-[1.15] font-normal tracking-tight md:text-5xl md:leading-[1.12] xl:text-6xl xl:leading-[1.1] landscape:mt-6 landscape:max-w-[44%]">
            {eveningLines.map((line, i) => (
              <p
                key={line}
                data-quote
                className={`col-start-1 row-start-1 ${i < eveningLines.length - 1 ? 'opacity-0' : ''}`}
              >
                “{line}”
              </p>
            ))}
          </div>

          <div className="mt-auto">
            <p data-time aria-hidden="true" className="text-3xl font-light tracking-tight lg:text-4xl">
              {nightTime}
            </p>
            <p className="mt-3 max-w-sm text-lg text-mist">
              Rooms are placed for sun, shade and views before the outside is drawn.
            </p>
            <p className="mt-2 text-sm text-mist">Travertine House, artist’s impression</p>
          </div>
        </div>
      </div>
    </section>
  )
}
