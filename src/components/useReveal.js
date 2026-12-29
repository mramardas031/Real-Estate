import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// The home page's entrances, for every other page. Inside `root`, a data-title comes up
// word by word and each data-rise follows as it scrolls into view. Text in a data-title
// must not change while the page is open. Without motion everything is simply there.
export function useReveal(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-title]').forEach((title) =>
          SplitText.create(title, {
            type: 'words',
            mask: 'words',
            wordsClass: 'intro-word',
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.words, {
                yPercent: 120,
                duration: 1.3,
                stagger: 0.05,
                ease: 'expo.out',
                scrollTrigger: { trigger: title, start: 'top 88%', once: true },
                onComplete: () => split.revert(),
              }),
          }),
        )

        const rising = gsap.utils.toArray('[data-rise]')
        gsap.set(rising, { y: 28, opacity: 0 })
        ScrollTrigger.batch(rising, {
          start: 'top 94%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }),
        })
      })
    },
    { scope: root },
  )
}
