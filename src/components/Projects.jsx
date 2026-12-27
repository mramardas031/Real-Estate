import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'
import ArrowLink from './ArrowLink.jsx'
import { Heading, Panel } from './Panel.jsx'
import ProjectBands from './ProjectBands.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// The heading comes up word by word, followed by the sentence and the button. The
// sky and villa behind settle into place, then drift slower than the page.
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
        gsap.from('[data-backdrop]', { scale: 1.08, duration: 2.6, ease: 'power2.out', scrollTrigger })
        gsap.fromTo(
          '[data-backdrop]',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          },
        )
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
      <Panel tone="coal" className="relative isolate overflow-clip lg:pb-12 xl:min-h-[calc(100svh-1.5rem)]">
        {/* A little taller than the panel, so its edges stay hidden while it drifts. */}
        <picture data-backdrop className="absolute inset-x-0 -top-[5%] -z-10 h-[110%]">
          <source media="(width < 40rem)" srcSet="/images/properties/dusk-villa-phone.webp" />
          <source media="(width < 80rem)" srcSet="/images/properties/dusk-villa-tablet.webp" />
          <img
            src="/images/properties/dusk-villa.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top"
          />
        </picture>
        <div className="mb-10">
          <Heading data-intro="title" className="md:whitespace-nowrap">
            “Come home to the last light of the day.”
          </Heading>
          <div className="mt-4 flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
            <p data-intro="after" className="text-lg text-mist">
              Villas and towers made for long evenings, from ₹7 Cr.
            </p>
            <div data-intro="after" className="shrink-0">
              <ArrowLink to="/projects">All Projects</ArrowLink>
            </div>
          </div>
        </div>
        <ProjectBands />
      </Panel>
    </div>
  )
}
