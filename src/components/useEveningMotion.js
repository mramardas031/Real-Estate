import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

const DUSK = 18 * 60 + 40 // minutes after midnight
const NIGHT = 20 * 60 + 50

const clock = (minutes) => `${Math.floor(minutes / 60) - 12}:${String(minutes % 60).padStart(2, '0')} pm`

export const nightTime = clock(NIGHT)

const LENGTH = 10 // of the whole evening, in timeline units
const CHANGES = [3.2, 6.4] // when the second and third quotes take over

const DRIFT = 45 // percent of a word's height that it travels while it fades

// Quotes already read rest faded out just above their place, those to come just below.
const pose = (index, current) => ({
  yPercent: Math.sign(index - current) * DRIFT,
  opacity: index === current ? 1 : 0,
})

// The light follows the scroll. The quotes do not: each change plays through once it
// starts, so stopping halfway never leaves half a line on screen.
export function useEveningMotion(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
        const time = root.current.querySelector('[data-time]')
        const quotes = gsap.utils.toArray('[data-quote]')
        const now = { minutes: DUSK }
        let current = -1 // no quote until the section comes into view

        const splits = quotes.map((quote, i) =>
          SplitText.create(quote, {
            type: 'words',
            wordsClass: 'evening-word',
            aria: 'none', // whole words read correctly without a label
            onSplit: ({ words }) => {
              gsap.set(words, pose(i, current))
            },
          }),
        )
        gsap.set(quotes, { opacity: 1 })

        context.add('show', (next) => {
          if (next === current) return
          splits.forEach(({ words }, i) => {
            if (i === next) {
              // The old quote has faded by the time the first word appears.
              gsap.to(words, {
                ...pose(i, next),
                duration: 1.4,
                delay: current < 0 ? 0 : 0.6,
                stagger: 0.055,
                ease: 'power2.out',
                overwrite: true,
              })
            } else if (i === current) {
              gsap.to(words, { ...pose(i, next), duration: 0.6, stagger: 0.01, ease: 'sine.inOut', overwrite: true })
            } else if (Math.sign(i - next) !== Math.sign(i - current)) {
              gsap.set(words, { ...pose(i, next), overwrite: true }) // skipped by a fast scroll
            }
          })
          current = next
        })

        ScrollTrigger.create({
          trigger: root.current,
          start: 'top 45%',
          once: true,
          onEnter: () => current < 0 && context.show(0),
        })

        time.textContent = clock(DUSK)

        // Each floor starts to glow before the last has finished, and the first before
        // the sky is dark, so the house is never left black.
        const evening = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
          onUpdate: () => context.show(CHANGES.filter((change) => evening.time() >= change).length),
        })
        evening
          .fromTo('[data-night]', { opacity: 0 }, { opacity: 1, duration: 5.6 }, 0.4)
          .fromTo('[data-shade]', { opacity: 1 }, { opacity: 0.35, duration: 5.6 }, 0.4)
          .fromTo('[data-scene]', { scale: 1.08 }, { scale: 1, duration: LENGTH, ease: 'none' }, 0)
          .fromTo('[data-light="1"]', { opacity: 0 }, { opacity: 1, duration: 2.6 }, 2)
          .fromTo('[data-light="2"]', { opacity: 0 }, { opacity: 1, duration: 2.6 }, 4)
          .fromTo('[data-light="3"]', { opacity: 0 }, { opacity: 1, duration: 2.6 }, 5.8)
          .to(
            now,
            {
              minutes: NIGHT,
              duration: 8.4, // stops with the last light
              ease: 'none',
              snap: { minutes: 1 },
              onUpdate: () => {
                time.textContent = clock(now.minutes)
              },
            },
            0,
          )

        return () => {
          time.textContent = nightTime
        }
      })
    },
    { scope: root },
  )
}
