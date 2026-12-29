import { useId } from 'react'

const GROUND = 280
const range = (count) => Array.from({ length: count }, (_, i) => i)

// A tall sail: a straight mast on the left and floors that shorten along a curve.
function Sail() {
  const floors = 24
  const edge = (t) => 152 - 104 * t ** 2.1
  const level = (i) => GROUND - (i / floors) * 262
  const curve = range(floors + 1).map((i) => `${edge(i / floors).toFixed(1)} ${level(i).toFixed(1)}`)
  return (
    <>
      <path d={`M36 ${GROUND}V${level(floors) - 8}L${curve.toReversed().join('L')}`} />
      {range(floors).map((i) => (
        <path key={i} d={`M36 ${level(i)}H${edge(i / floors)}`} />
      ))}
      <path d={`M58 ${GROUND}V24M80 ${GROUND}V62`} />
      {range(floors - 5).map((i) => {
        const [x, width] = [60 + ((i * 7) % 4) * 22, i % 3 ? 18 : 10]
        // Only windows that fit inside the curve.
        return x + width < edge((i + 1) / floors) - 2 && <rect key={i} data-lit x={x} y={level(i + 1) + 2.5} width={width} height="6" />
      })}
    </>
  )
}

// Rounded floors, each pushed a little to one side, with glass between them.
function Lantern() {
  const floors = 11
  return range(floors).map((i) => {
    const x = 218 + Math.sin(i * 0.9) * 5
    const y = GROUND - 20 - i * 20
    return (
      <g key={i}>
        <rect x={x} y={y} width="118" height="6" rx="3" />
        <path d={`M${x + 16} ${y + 6}v14M${x + 46} ${y + 6}v14M${x + 74} ${y + 6}v14M${x + 102} ${y + 6}v14`} />
        <rect data-lit x={x + (i % 3 === 1 ? 47 : 17)} y={y + 8} width={i % 3 === 1 ? 26 : 28} height="10" />
      </g>
    )
  })
}

// A villa of two storeys: a glazed box on the left, slanted stone and a tall window.
function Villa() {
  return (
    <>
      <path d={`M396 ${GROUND}V236H386V186L436 168L478 184V236H396`} />
      <path d="M398 226V194L434 181L468 193V226ZM434 181V226" />
      <path d={`M478 184L540 160V148L574 160V${GROUND}M478 184L496 236M540 160V216L574 224M548 212V164L568 171V216`} />
      <path d={`M574 160L606 150V${GROUND}M590 155V${GROUND}`} />
      <path d={`M408 ${GROUND}V246H436V${GROUND}M462 ${GROUND}V236M496 236V${GROUND}M536 ${GROUND}V236H478M484 274H548M490 268H542`} />
    </>
  )
}

// Drawn after the photos of these homes. A home without a drawing is left out.
const drawings = { 'the-sail': Sail, 'lantern-tower': Lantern, 'travertine-house': Villa }
const heights = { 'the-sail': 270, 'lantern-tower': 230, 'travertine-house': 132 }

// The homes side by side: faint as they will stand, and bright as far as each one is built.
// useBuildMotion raises the bright part from the ground when the page opens.
export default function SiteDrawing({ homes, className = '' }) {
  const id = useId()

  return (
    <svg viewBox="0 0 620 284" aria-hidden="true" fill="none" strokeLinejoin="round" className={`site-drawing ${className}`}>
      <path d={`M0 ${GROUND + 0.5}H620`} opacity="0.5" />
      {homes
        .filter(({ slug }) => slug in drawings)
        .map(({ slug, progress }) => {
          const Drawing = drawings[slug]
          const built = (heights[slug] * progress) / 100
          return (
            <g key={slug}>
              <g opacity="0.2" className="site-drawing-plan">
                <Drawing />
              </g>
              <clipPath id={`${id}-${slug}`}>
                <rect data-grow data-ground={GROUND + 1} x="0" y={GROUND - built} width="620" height={built + 1} />
              </clipPath>
              <g clipPath={`url(#${id}-${slug})`}>
                <Drawing />
              </g>
            </g>
          )
        })}
    </svg>
  )
}
