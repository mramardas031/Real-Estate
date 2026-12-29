import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef, useState } from 'react'
import { story } from '../data/about.js'
import { keyNumbers } from '../data/company.js'
import RollingNumber from './RollingNumber.jsx'
import { prefersCalm } from './useButtonMotion.js'
import { useEdgeFill } from './useEdgeFill.js'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// Level lines of a building plot, behind the empty places of the staircase.
const contours = Array.from({ length: 14 }, (_, i) => {
  const y = 90 + i * 13
  const swell = 150 - i * 9
  return `M-40 ${y} C 220 ${y + swell} 380 ${y + swell * 1.5} 620 ${y + swell * 0.5} S 1010 ${y - swell} 1260 ${y + swell * 0.2}`
})

// Pointing at a tile fills it with black. Without a mouse, scrolling past does the same.
function Tile({ label, value, counted }) {
  const root = useRef(null)
  const { fill, props } = useEdgeFill(root)

  useGSAP(() => {
    gsap.matchMedia().add('(hover: none)', () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 62%',
        end: 'bottom 62%',
        onToggle: ({ isActive, direction }) => fill(isActive, { xPercent: 0, yPercent: (isActive ? 101 : -101) * direction }),
      })
    })
  })

  return (
    <div ref={root} data-tile {...props} className="about-tile">
      <dt>
        <span data-edge className="edge-fill" />
        {label}
      </dt>
      <dd>
        <span className="sr-only">{value}</span>
        <span aria-hidden="true">
          <RollingNumber>{counted ? value : value.replace(/\d/g, '0')}</RollingNumber>
        </span>
      </dd>
    </div>
  )
}

// The story darkens word by word as it is read, beside a staircase of numbers.
export default function AboutNumbers() {
  const root = useRef(null)
  const [counted, setCounted] = useState(prefersCalm)

  useGSAP(
    () => {
      // The digits measure themselves, so they wait for the font.
      const count = () => document.fonts.ready.then(() => setCounted(true))
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('.about-story', {
          type: 'words',
          aria: 'none',
          autoSplit: true,
          onSplit: (split) =>
            gsap.fromTo(
              split.words,
              { opacity: 0.2 },
              {
                opacity: 1,
                stagger: 0.1,
                ease: 'none',
                scrollTrigger: { trigger: '.about-story', start: 'top 85%', end: 'bottom 55%', scrub: 0.6 },
              },
            ),
        })
        gsap.fromTo(
          '.about-contours',
          { yPercent: 12, xPercent: -3 },
          { yPercent: -12, xPercent: 3, ease: 'none', scrollTrigger: { trigger: root.current, scrub: 1 } },
        )
        gsap.from('[data-tile]', {
          y: 48,
          opacity: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-stairs', start: 'top 78%', once: true },
        })
        ScrollTrigger.create({ trigger: '.about-stairs', start: 'top 70%', once: true, onEnter: count })
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      aria-label="Who we are"
      className="relative isolate on-light overflow-hidden rounded-3xl bg-white px-5 py-16 text-ink sm:px-8 lg:px-12 lg:py-28"
    >
      <svg aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="none" className="about-contours">
        {contours.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <div className="about-stairs">
        <p className="about-story">
          {story.split('*').map((part, i) =>
            i % 2 ? (
              <em key={part} className="font-semibold not-italic">
                {part}
              </em>
            ) : (
              part
            ),
          )}
        </p>
        <dl className="contents">
          {keyNumbers.map((number) => (
            <Tile key={number.label} {...number} counted={counted} />
          ))}
        </dl>
      </div>
    </section>
  )
}
