import { useRef, useState } from 'react'
import { carpetText, homesOf, photosOf, statusText } from '../data/projects.js'
import ArrowLink from './ArrowLink.jsx'
import PageTitle from './PageTitle.jsx'
import PhotoSlides from './PhotoSlides.jsx'
import Pop from './Pop.jsx'
import RoomFilm from './RoomFilm.jsx'
import { useSlides } from './useSlides.js'

// The first screen of a project: its words on the left with a film of its rooms, and one
// room at a time in the large frame. Both move from left to right. Pointing at a room in
// the film stops it and shows that room large; pointing at the large photo holds it.
export default function ProjectOpening({ project }) {
  const { slug, name, line, location, type, handover, homes } = project
  const photos = photosOf(project)
  const frame = useRef(null)
  const [held, setHeld] = useState(false)
  const slides = useSlides(frame, photos.length, { paused: held })
  const current = photos[slides.index]

  return (
    <section className="relative isolate flex flex-col-reverse overflow-hidden rounded-3xl bg-ink text-white lg:min-h-[max(40rem,calc(100svh-1.5rem))] lg:flex-row">
      {/* The photo's own colours, out of focus, behind the words. */}
      <img src={photos[0].image} alt="" className="absolute inset-0 -z-20 size-full scale-125 object-cover blur-3xl" />
      <div className="absolute inset-0 -z-10 bg-ink/80" />

      <div className="flex min-w-0 flex-1 flex-col justify-end px-5 pt-2 pb-8 sm:px-8 lg:px-12 lg:pt-28 lg:pb-8">
        <PageTitle className="font-bold!">{name}</PageTitle>
        <p data-rise className="mt-3 text-xl font-light text-balance text-mist lg:text-2xl">
          {line}
        </p>
        <dl data-rise className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4">
          {[
            [homes ? 'Prices from' : 'Price', homesOf(project)[0].price],
            ['Handover', handover],
            ['Location', location],
            [type, carpetText(project).replace(' carpet area', '')],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="text-[0.9375rem] font-light text-casper">{term}</dt>
              <dd className="text-lg font-semibold lg:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
        <div data-rise className="mt-8 flex flex-wrap gap-3">
          <ArrowLink to={`/contact?project=${slug}`} variant="clear">
            Book a Site Visit
          </ArrowLink>
          <ArrowLink to="/projects" variant="clear">
            All Projects
          </ArrowLink>
        </div>
        <RoomFilm
          photos={photos}
          active={slides.index}
          held={held}
          onShow={slides.show}
          onHold={setHeld}
          className="-mx-5 max-lg:order-first max-lg:mb-10 sm:-mx-8 lg:-mr-9 lg:-ml-12 lg:mt-10"
        />
      </div>

      <div className="relative p-2 lg:w-[52%] lg:p-3 lg:pl-0">
        <div
          ref={frame}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          className="relative h-[62svh] min-h-80 overflow-hidden rounded-[1.25rem] bg-coal lg:h-full lg:rounded-[1.75rem]"
        >
          <PhotoSlides photos={photos} slides={slides} eager />
          {/* Keeps the logo readable where it lies over the photo, and the name of the room. */}
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/70 to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-ink/85 to-transparent" />
          <div className="pointer-events-none absolute inset-x-5 bottom-5 lg:inset-x-7 lg:bottom-6">
            <p className="text-sm font-light text-mist">{statusText(project)}</p>
            <Pop key={current.label} className="text-3xl leading-tight font-bold tracking-tight lg:text-4xl">
              {current.label}
            </Pop>
          </div>
        </div>
      </div>
    </section>
  )
}
