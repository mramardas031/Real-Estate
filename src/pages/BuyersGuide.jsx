import { useRef } from 'react'
import ArrowLink from '../components/ArrowLink.jsx'
import GuideChapters from '../components/GuideChapters.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { Panel } from '../components/Panel.jsx'
import PaperChecklist from '../components/PaperChecklist.jsx'
import Sky from '../components/Sky.jsx'
import { useGuideMotion } from '../components/useGuideMotion.js'
import { useReveal } from '../components/useReveal.js'
import VisitBand from '../components/VisitBand.jsx'
import { guideNote } from '../data/guide.js'

export default function BuyersGuide() {
  const root = useRef(null)
  useReveal(root)
  useGuideMotion(root)

  return (
    <div ref={root} className="grid grid-cols-1 gap-2 p-2 pb-0 lg:gap-3 lg:p-3 lg:pb-0">
      <title>Buyer’s Guide | Legacy Residences</title>
      <section data-opening className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink px-5 pt-32 pb-8 text-white sm:px-8 lg:min-h-[min(46rem,88svh)] lg:px-12 lg:pb-12">
        <Sky />
        <PageTitle className="max-w-[11em]">What to check before you sign.</PageTitle>
        <div data-rise className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <p className="max-w-lg text-lg text-pretty text-mist">
            Six checks for buying a home in India, whoever you buy it from, and the question to ask at each one.
          </p>
          <ArrowLink to="#papers" variant="fade">Papers to Collect</ArrowLink>
        </div>
      </section>

      <GuideChapters />

      <PaperChecklist />

      <Panel tone="white" as="div" className="py-10! lg:py-12!">
        <p className="max-w-3xl text-dove">{guideNote}</p>
      </Panel>

      <VisitBand
        title="Ask us the same questions."
        text="Bring your list. We’ll go through the papers with you."
        to="/contact?for=question"
        action="Ask a Question"
      />
    </div>
  )
}
