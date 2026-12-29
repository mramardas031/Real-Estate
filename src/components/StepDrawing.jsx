import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Flat drawings beside the steps, in the site's own colours. Each is drawn as it looks when
// its small scene is over, and `play` tells the way there. A step chooses one by name with
// `drawing` in data/about.js.
const drawings = {
  // The sun climbs and its light reaches across the room.
  light: {
    art: (
      <>
        <circle data-sun cx="52" cy="52" r="24" className="fill-lamp" />
        <rect x="112" y="78" width="180" height="122" className="fill-dusk" />
        <polygon data-beam points="112,96 112,176 250,200 164,200" className="fill-lamp" opacity="0.75" />
        <path d="M206 200v-26a8 8 0 0 1 8-8h50a8 8 0 0 1 8 8v26z" className="fill-casper" />
        <rect x="200" y="180" width="78" height="20" rx="7" className="fill-mist" />
        <path d="M232 78v28" fill="none" strokeWidth="2" className="stroke-mist" />
        <path d="M218 118a14 14 0 0 1 28 0z" className="fill-mist" />
        <rect x="92" y="66" width="214" height="12" className="fill-mist" />
        <rect x="104" y="176" width="8" height="24" className="fill-mist" />
        <rect x="104" y="78" width="8" height="18" className="fill-mist" />
        <rect x="292" y="78" width="8" height="122" className="fill-mist" />
        <rect x="8" y="200" width="304" height="8" className="fill-casper" />
      </>
    ),
    play: (timeline) =>
      timeline
        .from('[data-sun]', { attr: { cy: 178 }, duration: 1.8 }, 0)
        .from('[data-beam]', { attr: { points: '112,96 112,176 112,176 112,96' }, opacity: 0, duration: 1.6 }, 0.3),
  },
  // A crane sets the top floor on the others.
  build: {
    art: (
      <>
        <path d="M262 200V34M274 200V34M262 60l12-14M262 88l12-14M262 116l12-14M262 144l12-14M262 172l12-14M262 200l12-14" fill="none" strokeWidth="3" className="stroke-casper" />
        <path d="M60 40h246M268 14 96 40M268 14l36 26" fill="none" strokeWidth="3" className="stroke-casper" />
        <rect x="288" y="40" width="22" height="20" className="fill-casper" />
        <rect x="259" y="32" width="18" height="16" className="fill-lamp" />
        {[158, 116].map((y) => (
          <g key={y} data-floor>
            <rect x="62" y={y} width="134" height="42" className="fill-mist" />
            {[74, 114, 154].map((x) => (
              <rect key={x} x={x} y={y + 10} width="30" height="24" className="fill-dusk" />
            ))}
          </g>
        ))}
        <g data-load>
          <path data-cable d="M129 40V60L94 74M129 60l35 14" fill="none" strokeWidth="2" className="stroke-mist" />
          <rect x="82" y="74" width="94" height="42" className="fill-lamp" />
          <rect x="96" y="84" width="28" height="22" className="fill-dusk" />
          <rect x="134" y="84" width="28" height="22" className="fill-dusk" />
        </g>
        <rect x="8" y="200" width="304" height="8" className="fill-casper" />
      </>
    ),
    play: (timeline) =>
      timeline
        .from('[data-floor]', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.25 }, 0)
        .from('[data-load]', { x: 66, duration: 1.3 }, 0.5)
        .fromTo('[data-load]', { rotation: 5, svgOrigin: '129 40' }, { rotation: 0, duration: 1.8, ease: 'elastic.out(1, 0.35)' }, 1.3)
        .from('[data-load]', { opacity: 0, duration: 0.3 }, 0.5),
  },
  // The door opens on a lit room and the key swings on its ring.
  keys: {
    art: (
      <>
        <rect x="52" y="34" width="106" height="166" className="fill-mist" />
        <rect x="62" y="44" width="86" height="156" className="fill-lamp" />
        <polygon data-spill points="62,208 148,208 206,232 82,232" className="fill-lamp" opacity="0.45" />
        <g data-door>
          <polygon points="62,44 96,56 96,212 62,200" className="fill-dusk" />
          <circle cx="88" cy="132" r="3.5" className="fill-mist" />
        </g>
        <rect x="8" y="200" width="54" height="8" className="fill-casper" />
        <rect x="148" y="200" width="164" height="8" className="fill-casper" />
        <g data-key>
          <circle cx="246" cy="52" r="15" fill="none" strokeWidth="4" className="stroke-casper" />
          <path d="M246 62a22 22 0 0 1 5 43.400V166h-10v-60.600a22 22 0 0 1 5-43.400zm0 13a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" fillRule="evenodd" className="fill-lamp" />
          <path d="M251 136h13v9h-13zM251 151h17v10h-17z" className="fill-lamp" />
        </g>
      </>
    ),
    play: (timeline) =>
      timeline
        .from('[data-door]', { scaleX: 2.5, scaleY: 0.96, svgOrigin: '62 44', duration: 1.4 }, 0)
        .from('[data-spill]', { opacity: 0, duration: 1 }, 0.4)
        .fromTo('[data-key]', { rotation: 24, svgOrigin: '246 38' }, { rotation: 0, duration: 2.6, ease: 'elastic.out(1.1, 0.22)' }, 0.2),
  },
}

export default function StepDrawing({ name }) {
  const root = useRef(null)
  const { art, play } = drawings[name]

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        play(
          gsap.timeline({
            defaults: { ease: 'power3.inOut' },
            scrollTrigger: { trigger: root.current, start: 'top 72%', toggleActions: 'play none none reverse' },
          }),
        )
        gsap.fromTo(
          root.current,
          { y: 36 },
          { y: -36, ease: 'none', scrollTrigger: { trigger: root.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } },
        )
      })
    },
    { scope: root },
  )

  return (
    <svg ref={root} aria-hidden="true" viewBox="0 0 320 240" className="step-drawing">
      {art}
    </svg>
  )
}
