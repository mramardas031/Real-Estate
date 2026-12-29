import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'
import { priceNote, startingPrice } from '../data/projects.js'
import ArrowLink from './ArrowLink.jsx'
import { Heading, Panel } from './Panel.jsx'
import PropertyCarousel from './PropertyCarousel.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// The heading comes up word by word, followed by the sentence.
function useIntroMotion(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: root.current, start: 'top 70%', once: true }

        SplitText.create('[data-intro=title]', {
          type: 'words',
          mask: 'words',
          wordsClass: 'intro-word',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              yPercent: 120,
              duration: 1.5,
              stagger: 0.07,
              ease: 'expo.out',
              scrollTrigger,
              onComplete: () => split.revert(),
            }),
        })
        gsap.from('[data-intro=after]', {
          y: 24,
          opacity: 0,
          duration: 1.4,
          delay: 0.35,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger,
        })
      })
    },
    { scope: root },
  )
}

export default function Projects() {
  const root = useRef(null)
  useIntroMotion(root)

  return (
    <div ref={root}>
      {/* White like the page around it, so the hero's picture stands in the same sheet as this. */}
      <Panel tone="white" className="pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="mb-10 text-center">
          <Heading data-intro="title" className="text-balance">
            “Come home to the last light of the day.”
          </Heading>
          <p data-intro="after" className="mt-4 text-lg text-balance text-dove">
            Villas and towers made for long evenings, from {startingPrice}.
          </p>
          <p data-intro="after" className="mt-1 text-[0.9375rem] text-balance text-dove">
            {priceNote}
          </p>
        </div>
        <PropertyCarousel>
          <ArrowLink to="/projects" variant="dark">
            All Projects
          </ArrowLink>
        </PropertyCarousel>
      </Panel>
    </div>
  )
}
