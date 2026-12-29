import { useRef } from 'react'
import { carpetText, photoOf, projectsByStatus, statusText } from '../data/projects.js'
import ArrowLink from './ArrowLink.jsx'
import { usePropertyCarousel } from './usePropertyCarousel.js'
import './property-carousel.css'

// The values explain themselves, so their labels are only read out.
function Fact({ label, children }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function Card({ project, open, onShow }) {
  const { slug, name, line, location, configurations, homes, handover, price, rera } = project
  const { image, alt } = photoOf(project)

  return (
    <li data-card className="property-card">
      {/* The neck that joins a card to the one before it. */}
      <svg data-link aria-hidden="true" viewBox="0 0 14 26" preserveAspectRatio="none" className="property-link">
        <path d="M0 0C2.5 8.5 11.5 8.5 14 0V26C11.5 17.5 2.5 17.5 0 26Z" />
      </svg>
      <article aria-label={name} inert={!open} className="property-face">
        <div className="property-inner">
          <div data-words className="property-words">
            <div>
              <h3 className="text-[2rem] leading-[1.1] font-normal tracking-tight text-ink xl:text-[2.75rem]">{name}</h3>
              <p className="mt-2 text-lg leading-snug text-balance text-dove lg:mt-3 xl:text-xl">{line}</p>
            </div>
            <div>
              {homes ? (
                <ul className="grid grid-cols-3 gap-3">
                  {homes.map((home) => (
                    <li key={home.size}>
                      <span className="block text-sm text-dove">{home.size}</span>
                      <span className="text-base font-medium whitespace-nowrap text-ink tabular-nums xl:text-lg">
                        {home.price}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  <span className="block text-sm text-dove">{configurations}</span>
                  <span className="text-base font-medium text-ink tabular-nums xl:text-lg">{price}</span>
                </p>
              )}
              <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-0.5 text-[0.9375rem] text-dove lg:mt-4">
                <Fact label="Location">{location}</Fact>
                <Fact label="Size">{carpetText(project)}</Fact>
                <Fact label="Handover">{handover}</Fact>
                <Fact label="Registration">RERA number {rera || 'to be added'}</Fact>
              </dl>
              <ArrowLink to={`/projects/${slug}`} variant="dark" draggable={false} className="mt-4 lg:mt-6">
                View Project
              </ArrowLink>
            </div>
          </div>
          <div data-side className="property-side">
            <img src={image} alt={alt} draggable={false} loading="lazy" decoding="async" />
            <p className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-sm leading-snug text-white">
              {statusText(project)}
            </p>
          </div>
        </div>
      </article>
      <div data-full aria-hidden="true" className="property-full">
        <img src={image} alt="" draggable={false} loading="lazy" decoding="async" />
      </div>
      {/* For the mouse and touch. The keyboard uses the arrow keys. */}
      {!open && <div aria-hidden="true" onClick={onShow} className="absolute inset-0 cursor-pointer" />}
    </li>
  )
}

// One property is open in the middle and the next ones wait beside it as narrow photos.
// Every few seconds the row moves on by one, from left to right. It stops while
// the mouse is on it.
export default function PropertyCarousel({ children }) {
  const root = useRef(null)
  const { active, show, stageProps } = usePropertyCarousel(root)

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="Our properties">
      <ul
        data-stage
        aria-keyshortcuts="ArrowLeft ArrowRight"
        className="property-stage -mx-5 sm:-mx-8 lg:-mx-12"
        {...stageProps}
      >
        {projectsByStatus.map((project, i) => (
          <Card key={project.slug} project={project} open={i === active} onShow={() => show(i)} />
        ))}
      </ul>

      <div className="mt-10 flex justify-center lg:justify-end">{children}</div>
    </div>
  )
}
