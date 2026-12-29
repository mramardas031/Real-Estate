import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP)

// Lit windows of each building: x, y, width, height.
const windows = [
  [22, 66, 12, 10], [40, 66, 12, 10], [58, 66, 12, 10], [22, 82, 12, 14], [58, 82, 12, 10],
  [104, 32, 8, 8], [118, 32, 8, 8], [104, 47, 8, 8], [118, 47, 8, 8], [104, 62, 8, 8], [118, 62, 8, 8], [104, 77, 8, 8], [118, 77, 8, 8],
  [160, 58, 24, 12], [192, 58, 12, 12], [152, 80, 14, 12], [174, 80, 36, 12],
  [242, 72, 10, 10], [260, 72, 10, 10],
] // prettier-ignore

// A small street beside the name. The homes rise, then days pass over them: the sun crosses,
// the windows light up one by one, the moon follows. It rests while it is off the screen, and
// without motion it is a still picture of the evening.
export default function AboutScene() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const lights = gsap.utils.toArray('[data-window]')
        gsap.set('[data-moon]', { x: -205, y: 100 })
        gsap.set(lights, { opacity: 0 })

        // Up from behind the street on one side, over the roofs and down on the other.
        const cross = (body, from, to, duration) =>
          gsap
            .timeline()
            .fromTo(body, { x: from }, { x: to, duration, ease: 'none' }, 0)
            .fromTo(body, { y: 100 }, { y: 0, duration: duration / 2, ease: 'sine.out' }, 0)
            .to(body, { y: 100, duration: duration / 2, ease: 'sine.in' }, duration / 2)

        const day = gsap
          .timeline({ repeat: -1, paused: true })
          .add(cross('[data-sun]', 0, 260, 5), 0)
          .to(lights, { opacity: 1, duration: 0.25, stagger: { each: 0.07, from: 'random' } }, 3.9)
          .add(cross('[data-moon]', -205, 65, 5), 4.8)
          .to(lights, { opacity: 0, duration: 0.4, stagger: { each: 0.05, from: 'random' } }, 8.6)

        const rise = gsap
          .timeline({ delay: 0.9, onComplete: () => day.play() })
          .from('[data-ground]', { scaleX: 0, transformOrigin: '0% 50%', duration: 1, ease: 'expo.inOut' })
          .from('[data-home]', { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'back.out(1.2)' }, 0.5)
          .from('[data-tree]', { scale: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.12, ease: 'back.out(2)' }, 1.1)

        const watcher = new IntersectionObserver(([{ isIntersecting }]) => {
          if (rise.progress() === 1) day.paused(!isIntersecting)
        })
        watcher.observe(root.current)
        return () => watcher.disconnect()
      })
    },
    { scope: root },
  )

  return (
    <svg ref={root} aria-hidden="true" viewBox="0 0 289 100" className="about-scene">
      <circle data-sun cx="14" cy="16" r="11" className="fill-lamp" transform="translate(0 100)" />
      <path data-moon d="M219 6a11 11 0 1 0 11 14 9 9 0 0 1-11-14z" className="fill-mist" />
      <g data-home>
        <path d="M14 98V60h62v38z" className="fill-casper" />
        <path d="M10 55h70v6H10z" className="fill-mist" />
      </g>
      <g data-home>
        <path d="M96 98V24h38v74z" className="fill-dusk" />
        <path d="M100 19h30v5h-30z" className="fill-casper" />
      </g>
      <g data-home>
        <path d="M152 74V52h62v22z" className="fill-casper" />
        <path d="M144 98V74h74v24z" className="fill-mist" />
        <path d="M148 48h70v5h-70z" className="fill-mist" />
      </g>
      <g data-home>
        <path d="M234 98V66h44v32z" className="fill-dusk" />
        <path d="M228 67l28-19 28 19z" className="fill-casper" />
      </g>
      <g data-home>
        {windows.map(([x, y, width, height]) => (
          <rect key={`${x} ${y}`} x={x} y={y} width={width} height={height} className="fill-ink/70" />
        ))}
        {windows.map(([x, y, width, height]) => (
          <rect key={`${x} ${y} lit`} data-window x={x} y={y} width={width} height={height} className="fill-lamp" />
        ))}
      </g>
      {[86, 224].map((x) => (
        <g key={x} data-tree>
          <path d={`M${x - 1} 98V84h2v14z`} className="fill-casper" />
          <circle cx={x} cy="82" r="7" className="fill-dove" />
        </g>
      ))}
      <path data-ground d="M0 97h289v3H0z" className="fill-casper" />
    </svg>
  )
}
