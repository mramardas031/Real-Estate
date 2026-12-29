import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { carpetText, homesOf, photosOf, statusText } from '../data/projects.js'
import PhotoSlides from './PhotoSlides.jsx'
import { useSlides } from './useSlides.js'

// A project in a list. The whole card is one link, and its text is the link's name. The
// photos of its rooms pass through the frame and stop while the mouse is on the card.
export default function ProjectCard({ project, headingLevel: Name = 'h2', delay = 0 }) {
  const { slug, name, location, handover, homes, configurations } = project
  const photos = photosOf(project)
  const frame = useRef(null)
  const [held, setHeld] = useState(false)
  const slides = useSlides(frame, photos.length, { paused: held, delay })

  return (
    <Link
      to={`/projects/${slug}`}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.currentTarget.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
      className="group block rounded-[2rem] text-ink"
    >
      <div ref={frame} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
        <PhotoSlides photos={photos} slides={slides} decorative />
        <p className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-sm leading-snug text-white">
          {statusText(project)}
        </p>
        <p
          aria-hidden="true"
          className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-sm leading-snug font-semibold"
        >
          {photos[slides.index].label}
        </p>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pt-5">
        <Name className="text-2xl leading-tight font-bold tracking-tight decoration-2 underline-offset-4 group-hover:underline">
          {name}
        </Name>
        <p className="text-right text-xl leading-tight font-bold whitespace-nowrap tabular-nums">
          {homes && <span className="text-base font-light">from </span>}
          {homesOf(project)[0].price}
        </p>
      </div>
      <p className="mt-1.5 px-1 font-medium">
        {location}, {handover.replace('Ready', 'ready')}
      </p>
      <p className="px-1 text-[0.9375rem] font-light text-coal">
        {homes ? homes.map(({ size }) => size.replace(' BHK', '')).join(', ') + ' BHK homes' : configurations},{' '}
        {carpetText(project)}
      </p>
    </Link>
  )
}
