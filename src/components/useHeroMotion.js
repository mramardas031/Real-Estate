import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// The name rises from this far down, in image pixels: fully behind the villa.
const RISE = 500

function riseDistance() {
  const { width, height } = document.querySelector('.hero-scene').parentElement.getBoundingClientRect()
  return Math.max(width / 2688, height / 1512) * RISE
}

// The sky strip is the villa's width plus one sky picture (see .hero-sky). Moving
// it by one picture brings it back to where it started.
const SKY_LOOP = (-100 * 2088) / (2688 + 2088)

// Counts the number inside a label such as "1,200+" or "3M sq ft" up from zero.
function countUp(element) {
  const text = element.dataset.value
  const [digits] = text.match(/[\d,]+/) ?? []
  if (!digits) return null
  const target = Number(digits.replaceAll(',', ''))
  const counter = { n: 0 }
  const show = () => {
    element.firstChild.nodeValue = text.replace(digits, Math.round(counter.n).toLocaleString('en-US'))
  }
  return gsap.to(counter, { n: target, duration: 1.6, ease: 'power2.out', onStart: show, onUpdate: show })
}

// All hero motion. Visitors who ask for reduced motion get the finished page.
export function useHeroMotion(root) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const numbers = gsap.utils.toArray('[data-hero=number]')

        const rise = gsap.from('.hero-name', {
          y: riseDistance,
          opacity: 0,
          duration: 2.4,
          ease: 'power3.out',
        })

        gsap
          .timeline({ defaults: { ease: 'power3.out', duration: 1.1 } })
          .from('.hero-scene', { scale: 1.08, duration: 2.6, ease: 'power2.out' }, 0)
          .from('[data-hero=search]', { y: -24, opacity: 0, duration: 0.9 }, 0.3)
          .from('[data-hero=text]', { y: 28, opacity: 0 }, 0.95)
          .from('[data-hero=actions] > *', { y: 24, opacity: 0, stagger: 0.1 }, 1.1)
          .from('[data-hero=stat]', { y: 36, opacity: 0, stagger: 0.09 }, 1.1)
          .add(numbers.map(countUp).filter(Boolean), 1.2)

        // The clouds never stop drifting, whatever the scroll position. They only
        // rest while the hero is out of sight.
        const drift = gsap.to('.hero-sky', { xPercent: SKY_LOOP, duration: 55.5, ease: 'none', repeat: -1 })
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => drift.paused(!isActive),
        })

        // The headline comes up line by line, then returns to plain text so it
        // can wrap freely again.
        SplitText.create('[data-hero=title]', {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 1.2,
              delay: 0.7,
              stagger: 0.12,
              ease: 'power4.out',
              onComplete: () => split.revert(),
            }),
        })

        // The name sinks behind the villa on the way down and rises again at the top.
        ScrollTrigger.create({
          start: 120,
          end: 'max',
          onEnter: () => rise.timeScale(3).reverse(),
          onLeaveBack: () => rise.timeScale(1.3).play(),
        })

        // While the hero scrolls away, the villa and the text drift at different speeds.
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.8 },
          })
          .to('.hero-scene', { yPercent: 10 }, 0)
          .to('[data-hero=content]', { y: -48 }, 0)

        return () => {
          for (const element of numbers) element.firstChild.nodeValue = element.dataset.value
        }
      })
    },
    { scope: root },
  )
}
