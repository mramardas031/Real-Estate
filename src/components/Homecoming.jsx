import { useRef } from 'react'
import { homecomingLines } from '../data/homecoming.js'
import { projects } from '../data/projects.js'
import ArrowLink from './ArrowLink.jsx'
import { useHomecomingMotion } from './useHomecomingMotion.js'
import './homecoming.css'

const homes = homecomingLines.map(({ project, ...words }) => ({
  ...projects.find(({ name }) => name === project),
  ...words,
}))

function Home({ name, line, image, alt, configurations, location, handover, price, zoom, origin }) {
  return (
    <figure
      data-home
      className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-2xl pinned:min-h-0 pinned:will-change-transform"
    >
      <div data-photo className="absolute inset-0 -z-10 pinned:will-change-transform">
        <img
          src={image}
          alt={alt}
          width="1398"
          height="1344"
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          style={{ scale: zoom, transformOrigin: origin }}
        />
      </div>
      <div data-shade className="homecoming-shade absolute inset-0 -z-10" />
      <div className="px-5 pb-5 sm:px-8 sm:pb-8 lg:px-12 lg:pb-12">
        <p
          data-line
          className="max-w-[18ch] origin-bottom-left text-[1.625rem] leading-[1.18] font-light tracking-tight text-balance md:text-4xl md:leading-[1.16] xl:text-5xl xl:leading-[1.12] 2xl:text-[3.5rem]"
        >
          “{line}”
        </p>
        <figcaption
          data-detail
          className="mt-4 flex items-end justify-between gap-3 text-[0.9375rem] whitespace-nowrap text-mist sm:text-base lg:mt-8"
        >
          <span>
            <span className="block font-medium text-white lg:text-xl">{name}</span>
            {location}
          </span>
          <span className="text-right">
            <span className="block font-medium text-white lg:text-xl">{price}</span>
            {configurations}
            <span className="max-[22.5rem]:hidden">, {handover.toLowerCase()}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

// Three screens in one place while the page scrolls. First only the promise. Then two
// finished homes, one from above and one from below, that meet and fill the screen. Then
// they leave, and only the Buyer's Guide is left.
//
// Without motion, or on very short screens, the three follow each other down the page.
export default function Homecoming() {
  const root = useRef(null)
  const showGuide = useHomecomingMotion(root)

  return (
    <section ref={root} aria-labelledby="promise" className="pinned:h-[420svh]">
      <div className="relative isolate overflow-clip rounded-3xl bg-ink text-center text-white pinned:sticky pinned:top-2 pinned:h-[calc(100svh-1rem)] lg:pinned:top-3 lg:pinned:h-[calc(100svh-1.5rem)]">
        {/* The hero's clouds, drifting the same way. A little taller than the panel, so the
            edges stay hidden while it also moves with the scroll. */}
        <div data-sky aria-hidden="true" className="homecoming-sky absolute inset-x-0 -top-[8%] -z-20 h-[116%]">
          <div data-clouds className="homecoming-clouds" />
        </div>
        <div className="homecoming-dusk absolute inset-0 -z-10" />

        <div data-promise className="homecoming-screen">
          <h2 id="promise" data-title className="homecoming-title font-normal tracking-tight">
            Read the approvals, the title and the payment schedule before you book.
          </h2>
          <p data-after className="max-w-md text-lg text-balance text-mist lg:max-w-xl lg:text-xl">
            The people who show you the site also hand you the keys.
          </p>
        </div>

        <div className="homecoming-homes grid gap-2 text-left lg:gap-3">
          <div data-seam aria-hidden="true" className="homecoming-seam" />
          {homes.map((home) => (
            <Home key={home.slug} {...home} />
          ))}
        </div>

        <div data-guide className="homecoming-screen">
          <h2 data-guide-title className="homecoming-title font-normal tracking-tight">
            Buyer’s Guide
          </h2>
          <p data-guide-after className="max-w-md text-lg text-balance text-mist lg:max-w-xl lg:text-xl">
            What to check before you sign.
          </p>
          <div data-guide-after>
            <ArrowLink to="/buyers-guide" onFocusCapture={showGuide}>
              Read the Guide
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
