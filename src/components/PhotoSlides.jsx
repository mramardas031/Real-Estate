import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

// Photos that follow each other through a frame, from left to right. The new one slides in
// over the last, which drifts the same way more slowly. Only the photos in view and the
// next one are loaded, or all of them with `eager`. The frame needs `overflow-hidden`.
export default function PhotoSlides({ photos, slides, eager = false, decorative = false }) {
  const { index, previous, started } = slides
  const root = useRef(null)
  const level = useRef(1)
  const next = (index + 1) % photos.length

  useGSAP(
    () => {
      const all = gsap.utils.toArray(root.current.children)
      const [entering, leaving] = [all[index], all[previous]]
      gsap.set(entering, { zIndex: level.current++, autoAlpha: 1 })
      const rest = () => gsap.set(all.filter((slide) => slide !== entering), { autoAlpha: 0 })
      if (!leaving || prefersCalm()) {
        gsap.set(entering, { xPercent: 0 })
        rest()
        return
      }
      const glide = { duration: 1.4, ease: 'power3.inOut', overwrite: true }
      gsap.fromTo(entering, { xPercent: -100 }, { xPercent: 0, ...glide, onComplete: rest })
      gsap.to(leaving, { xPercent: 30, ...glide })
      gsap.fromTo(entering.firstChild, { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power3.out', overwrite: true })
    },
    { dependencies: [index] },
  )

  return (
    <div ref={root} className="absolute inset-0 isolate">
      {photos.map(({ image, alt }, i) => {
        const loaded = i === index || i === previous || (started && (eager || i === next))
        return (
          <div key={image} aria-hidden={i !== index} className="absolute inset-0 overflow-hidden will-change-transform">
            <div className="size-full">
              {loaded && (
                <img
                  src={image}
                  alt={decorative && i > 0 ? '' : alt}
                  loading={i === 0 && !eager ? 'lazy' : undefined}
                  fetchPriority={i === 0 && eager ? 'high' : undefined}
                  decoding="async"
                  className="size-full object-cover"
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
