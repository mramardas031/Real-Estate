import { useRef, useState } from 'react'
import { company } from '../data/company.js'
import { details } from '../data/details.js'
import { carpetText, homesOf } from '../data/projects.js'
import { formatDate, stageOf, updates } from '../data/updates.js'
import { Heading, Panel } from './Panel.jsx'
import { useFactMotion } from './useFactMotion.js'
import { useChoiceMotion } from './useVisitMotion.js'

const and = new Intl.ListFormat('en-GB')

const typesText = ({ homes, configurations }) =>
  homes ? `${and.format(homes.map(({ size }) => size.replace(' BHK', '')))} BHK` : configurations

// What each word of the menu shows. Rows without a value are left out.
function factsOf(project) {
  const { slug, name, units, floors, landArea, parking, handover, rera, homes, amenities } = project
  const more = details[slug] ?? {}
  const update = updates.find((entry) => entry.project === name)

  return [
    {
      label: 'Homes',
      value: units === 1 ? 'One home' : `${units} homes`,
      text: 'Spacious homes planned for comfort and privacy.',
      rows: [
        ['Types', typesText(project)],
        ['Sizes', carpetText(project)],
        [homes ? 'Starting price' : 'Price', homesOf(project)[0].price],
      ],
    },
    {
      label: 'Floors',
      value: floors,
      text: 'Fewer neighbours, more light and open views.',
      rows: [
        ['Homes per floor', more.homesPerFloor],
        ['Lifts', more.lifts],
        ['Ceiling height', more.ceilingHeight],
      ],
    },
    {
      label: 'Land',
      value: landArea,
      text: 'A planned layout with room to breathe.',
      rows: [
        ['Open space', more.openSpace],
        ['Towers', more.towers],
        ['Amenities', amenities.join(', ')],
      ],
    },
    {
      label: 'Parking',
      value: parking,
      text: 'Covered space for your family’s vehicles.',
      rows: [
        ['Type', more.parkingType],
        ['EV charging', more.evCharging],
        ['Visitor parking', more.visitorParking],
      ],
    },
    {
      label: 'Handover',
      value: handover.replace(/^Ready (?=.*\d)/, ''), // 'Ready Dec 2027' is 'Dec 2027' here
      text: 'Track progress from foundation to keys.',
      rows: [
        ['Current stage', update && stageOf(update.progress)],
        ['Possession as per RERA', more.possession],
        ['Last updated', update && formatDate(update.date)],
      ],
    },
    {
      label: 'RERA number',
      value: rera || 'To be added',
      text: 'Check the project details on the official RERA website.',
      rows: [
        ['State', more.reraState],
        ['Registered on', more.reraDate],
        [
          'Verify',
          <a
            key="verify"
            href={company.reraWebsite}
            target="_blank"
            rel="noreferrer"
            aria-label="Official RERA website, opens in a new tab"
            className="underline decoration-1 underline-offset-6 hover:decoration-2"
          >
            Official RERA website
          </a>,
        ],
      ],
    },
  ].map((fact) => ({ ...fact, rows: fact.rows.filter(([, value]) => value) }))
}

// One fact at a time in large type, with its details beside it. Choosing a word slides the
// black shape to it and brings in what it knows. The mouse only has to point, touch taps.
export default function ProjectFacts({ project }) {
  const facts = factsOf(project)
  const [chosen, setChosen] = useState(0)
  const buttons = useRef(null)
  const stage = useRef(null)
  useChoiceMotion(buttons, chosen)
  const { label, value, text, rows } = facts[useFactMotion(stage, chosen)]

  return (
    <Panel tone="white" aria-labelledby="facts" className="flex flex-col overflow-x-clip lg:min-h-[38rem]">
      <Heading id="facts" data-title className="font-bold!">
        {project.type === 'Tower' ? 'The building' : 'The house'}
      </Heading>
      <div data-rise aria-live="polite" className="flex min-h-[28rem] flex-1 flex-col py-10 lg:min-h-0 lg:justify-center">
        <div ref={stage} className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
          <div className={rows.length ? '' : 'lg:col-span-2'}>
            <p data-piece className="text-lg font-light lg:text-xl">{label}</p>
            <p data-piece className="mt-1 text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[1.05] font-bold tracking-tight text-balance">
              {value}
            </p>
            <p data-piece className="mt-4 text-lg font-light text-pretty lg:text-xl">{text}</p>
          </div>
          {rows.length > 0 && (
            <dl>
              {rows.map(([name, detail]) => (
                <div
                  key={name}
                  data-piece
                  className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4 first:border-t"
                >
                  <dt className="shrink-0 font-light">{name}</dt>
                  <dd className="text-right font-semibold text-balance">{detail}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      <fieldset data-rise>
        <legend className="sr-only">Show</legend>
        <div ref={buttons} className="relative isolate flex flex-wrap gap-1 lg:justify-between">
          <span data-pill aria-hidden="true" className="absolute top-0 left-0 -z-10 rounded-full bg-ink" />
          {facts.map((fact, i) => (
            <label
              key={fact.label}
              data-lit={i === chosen || undefined}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setChosen(i)}
              className="flex min-h-12 cursor-pointer touch-manipulation items-center rounded-full px-5 font-semibold transition-colors duration-300 data-lit:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink lg:min-h-16 lg:px-8 lg:text-xl"
            >
              <input type="radio" name="fact" checked={i === chosen} onChange={() => setChosen(i)} className="sr-only" />
              {fact.label}
            </label>
          ))}
        </div>
      </fieldset>
    </Panel>
  )
}
