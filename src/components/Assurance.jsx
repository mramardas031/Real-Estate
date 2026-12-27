import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'
import ArrowLink from './ArrowLink.jsx'
import { Panel } from './Panel.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// Two promises said once, in large type. The words darken as the reader reaches them.
export default function Assurance() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('h2', {
          type: 'words',
          autoSplit: true,
          onSplit: ({ words }) =>
            gsap.fromTo(
              words,
              { opacity: 0.22 },
              {
                opacity: 1,
                stagger: 0.4,
                ease: 'none',
                scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'center 45%', scrub: 0.8 },
              },
            ),
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <Panel tone="casper" className="py-24 lg:py-40">
        <h2 className="max-w-[24ch] text-[2rem] leading-[1.2] font-normal tracking-tight text-pretty md:text-5xl md:leading-[1.18] xl:text-[4rem]">
          Read the approvals, the title and the payment schedule before you book. The people who show you the site are the
          people who give you the keys.
        </h2>
        <ArrowLink to="/buyers-guide" variant="dark" className="mt-12 lg:mt-16">
          Buyer’s Guide
        </ArrowLink>
      </Panel>
    </div>
  )
}
