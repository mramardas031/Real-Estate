import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const HIDDEN = 'inset(100% 0% 0% 0% round 1.5rem)'
const SHOWN = 'inset(0% 0% 0% 0% round 1.5rem)'

// Things go up the way a building does. Inside `root`, each data-bar fills and each data-grow rises when the page opens,
// each data-build frame is uncovered from the ground up while the data-settle photo in it comes
// to rest, and each data-step ticks its data-mark, then draws its data-line on to the next step.
// Without motion everything is simply there.
export function useBuildMotion(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const all = (name) => gsap.utils.toArray(`[data-${name}]`)

        gsap.from(all('bar'), { scaleX: 0, duration: 1.4, stagger: 0.12, delay: 0.3, ease: 'power3.out' })

        gsap.from(all('grow'), {
          attr: { y: (_, part) => part.dataset.ground, height: 0 },
          duration: 2,
          stagger: 0.15,
          delay: 0.3,
          ease: 'power3.out',
        })

        const frames = all('build')
        gsap.set(frames, { clipPath: HIDDEN })
        ScrollTrigger.batch(frames, {
          start: 'top 82%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { clipPath: SHOWN, duration: 0.9, stagger: 0.12, ease: 'power3.out', clearProps: 'clipPath' }),
        })

        all('settle').forEach((photo) =>
          gsap.from(photo, {
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: photo.closest('[data-build]'), start: 'top bottom', end: 'top 15%', scrub: 0.6 },
          }),
        )

        const steps = all('step')
        const partsOf = (step) => {
          const [mark, line] = ['mark', 'line'].map((name) => step.querySelector(`[data-${name}]`))
          return { mark, line, words: [...step.children].filter((part) => part !== mark && part !== line) }
        }
        steps.map(partsOf).forEach(({ mark, line, words }) => {
          gsap.set(mark, { scale: 0 })
          gsap.set(line, { scaleY: 0, transformOrigin: 'top' })
          gsap.set(words, { x: 16, opacity: 0 })
        })
        ScrollTrigger.batch(steps, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            batch.map(partsOf).forEach(({ mark, line, words }, i) =>
              gsap
                .timeline({ delay: i * 0.14, defaults: { ease: 'power3.out' } })
                .to(mark, { scale: 1, duration: 0.45, clearProps: 'transform' })
                .to(words, { x: 0, opacity: 1, duration: 0.6, clearProps: 'transform,opacity' }, 0.08)
                .to(line, { scaleY: 1, duration: 0.5, ease: 'power2.inOut' }, 0.12),
            ),
        })
      })
    },
    { scope: root },
  )
}
