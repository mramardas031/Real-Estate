import { useRef } from 'react'
import { Link } from 'react-router'
import { steps } from '../data/about.js'
import { Heading } from './Panel.jsx'
import StepDrawing from './StepDrawing.jsx'
import { useBuildLine } from './useBuildLine.js'

// One line runs past every step as the page scrolls and ends by drawing a house, whose
// windows then light up. See useBuildLine.js.
export default function BuildLine() {
  const root = useRef(null)
  useBuildLine(root)

  return (
    <section aria-labelledby="how" className="overflow-hidden rounded-3xl bg-ink px-5 pt-16 pb-14 text-white sm:px-8 lg:px-12 lg:pt-28 lg:pb-20">
      <Heading id="how" data-title className="lg:text-center">
        How a home gets made
      </Heading>
      <div ref={root} className="build-line">
        <svg aria-hidden="true" className="build-line-path">
          <path data-track />
          <path data-live />
        </svg>
        <span data-start className="build-start" />
        <ol>
          {steps.map(({ title, text, link, drawing }, i) => (
            <li key={title} data-step className="build-step">
              <span data-node className="build-node" />
              <div className="build-words">
                <h3 className="text-2xl leading-tight font-medium tracking-tight lg:text-[2rem]">
                  <span aria-hidden="true" className="mr-3 font-light text-lamp">
                    {i + 1}
                  </span>
                  {title}
                </h3>
                <p className="mt-3 text-lg text-pretty text-mist">{text}</p>
                {link && (
                  <Link to={link.to} className="mt-3 inline-block py-1.5 font-medium underline decoration-lamp decoration-1 underline-offset-[6px] hover:decoration-2">
                    {link.label}
                  </Link>
                )}
              </div>
              {drawing && <StepDrawing name={drawing} />}
            </li>
          ))}
        </ol>
        <svg data-house aria-hidden="true" viewBox="0 0 400 200" className="build-house">
          <rect x="136" y="34" width="52" height="52" />
          <rect x="194" y="34" width="52" height="52" />
          <rect x="268" y="34" width="46" height="52" />
          <rect x="56" y="118" width="44" height="82" />
          <rect x="118" y="118" width="76" height="66" />
          <rect x="200" y="118" width="76" height="66" />
        </svg>
      </div>
    </section>
  )
}
