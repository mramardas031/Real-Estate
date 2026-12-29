import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// How much of the building is done. The number counts up while the bar fills beside it.
export default function WorkDone({ name, progress }) {
  const root = useRef(null)
  const number = useRef(null)
  const bar = useRef(null)

  useGSAP(
    () => {
      if (prefersCalm()) return
      const count = { value: 0 }
      const write = () => {
        number.current.textContent = `${Math.round(count.value)}%`
      }
      write()
      gsap
        .timeline({
          defaults: { duration: 1.8, ease: 'power3.out' },
          scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
        })
        .to(count, { value: progress, onUpdate: write }, 0)
        .from(bar.current, { scaleX: 0 }, 0)
      return () => {
        if (number.current) number.current.textContent = `${progress}%`
      }
    },
    { dependencies: [progress] },
  )

  return (
    <div ref={root}>
      <p aria-hidden="true" className="text-7xl leading-none font-bold tracking-tight tabular-nums lg:text-9xl">
        <span ref={number}>{`${progress}%`}</span>
      </p>
      <div
        role="progressbar"
        aria-label={`${name}, work complete`}
        aria-valuenow={progress}
        className="mt-6 h-1.5 overflow-hidden rounded-full bg-ink/20"
      >
        <div ref={bar} className="h-full origin-left rounded-full bg-ink" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
