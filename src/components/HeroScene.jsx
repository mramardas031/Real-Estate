import { useScrolled } from '../hooks.js'

const WIDTH = 2688
const HEIGHT = 1512
const SKY = 300 // extra sky above the picture, made by mirroring its top edge
const SEAM = 6 // mirror slightly inside the picture so no edge line shows

// Outline of the villa in image pixels. The name is drawn between the full
// picture and this cut-out, so it appears to stand behind the house.
const VILLA = '502,486 921,312 1565,475 1633,462 1971,557 1971,722 2214,767 2214,1100 502,1100'

function Scene({ children, ...props }) {
  return (
    <svg
      viewBox={`0 ${-SKY} ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMin slice"
      className="absolute inset-0 size-full"
      {...props}
    >
      {children}
    </svg>
  )
}

function Villa(props) {
  return <image href="/images/villa.webp" width={WIDTH} height={HEIGHT} {...props} />
}

// Rises from behind the villa on load, sinks once the page scrolls down, and
// rises again at the top.
function Name() {
  const sunk = useScrolled(120)
  return (
    <div aria-hidden="true" className={`hero-name ${sunk ? 'is-sunk' : ''}`}>
      ALOFT
    </div>
  )
}

export default function HeroScene() {
  return (
    <div className="hero-scene absolute inset-0">
      <Scene role="img" aria-label="Modern two-storey villa with glowing windows and a pool under a sunset sky">
        <defs>
          <clipPath id="sky-only">
            <rect y={SEAM} width={WIDTH} height={SKY + SEAM} />
          </clipPath>
          <linearGradient id="sky-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#151413" stopOpacity="0.72" />
            <stop offset="1" stopColor="#151413" stopOpacity="0" />
          </linearGradient>
        </defs>
        <Villa />
        <Villa clipPath="url(#sky-only)" transform={`translate(0 ${2 * SEAM}) scale(1 -1)`} />
        <rect y={-SKY} width={WIDTH} height="760" fill="url(#sky-shade)" />
      </Scene>
      <Name />
      <Scene aria-hidden="true">
        <defs>
          <clipPath id="villa-outline">
            <polygon points={VILLA} />
          </clipPath>
        </defs>
        <Villa clipPath="url(#villa-outline)" />
      </Scene>
    </div>
  )
}
