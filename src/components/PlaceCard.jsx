import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { Link } from 'react-router'
import BuildingDrawing from './BuildingDrawing.jsx'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

// How much of the drawing is still only an outline, from the top.
const unbuilt = { Completed: 0, Ongoing: 45, Upcoming: 100 }

// Night spreads over a card from where the pointer comes in: the moon rises, the windows
// light up, and a home that is not finished yet is shown finished. It draws back to where
// the pointer leaves. Without a mouse, the card in the middle of the strip does the same.
export default function PlaceCard({ project }) {
  const root = useRef(null)
  const night = useRef(null)
  const open = `inset(${unbuilt[project.status] ?? 0}% 0% 0% 0%)`

  useGSAP(
    (_, contextSafe) => {
      const card = root.current
      const dark = card.querySelector('[data-night]')
      const lights = gsap.utils.shuffle(gsap.utils.toArray('[data-light]'))
      const scene = gsap
        .timeline({ paused: true })
        .to(card, { color: '#ffffff', duration: 0.3, ease: 'none' }, 0)
        .fromTo('[data-solid]', { clipPath: open }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut' }, 0)
        .to('[data-building]', { scale: 1.06, transformOrigin: '50% 100%', duration: 0.7, ease: 'power3.out' }, 0)
        .fromTo('[data-moon]', { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.05)
        .to(lights, { opacity: 1, duration: 0.18, stagger: { amount: 0.45 } }, 0.2)

      const outline = card.querySelector('[data-outline]')
      if (outline) scene.to(outline, { opacity: 0, duration: 0.3 }, 0.5)

      let isOn = false
      night.current = contextSafe((on, event) => {
        if (on === isOn) return
        isOn = on
        const { left, top, width, height } = card.getBoundingClientRect()
        const [x, y] = event ? [event.clientX - left, event.clientY - top] : [width / 2, height]
        const at = `${Math.round(x)}px ${Math.round(y)}px`
        const calm = prefersCalm()
        if (on && !gsap.isTweening(dark)) gsap.set(dark, { clipPath: `circle(0px at ${at})` })
        gsap.to(dark, {
          clipPath: `circle(${on ? Math.ceil(Math.hypot(width, height)) : 0}px at ${at})`,
          duration: calm ? 0 : on ? 0.9 : 0.6,
          ease: on ? 'power3.out' : 'power3.inOut',
          overwrite: true,
        })
        if (calm) scene.progress(on ? 1 : 0).pause()
        else if (on) scene.timeScale(1).play()
        else scene.timeScale(1.6).reverse()
      })

      gsap.matchMedia().add('(hover: none)', () => {
        const watcher = new IntersectionObserver(([{ isIntersecting }]) => night.current(isIntersecting), {
          root: card.closest('ul'),
          rootMargin: '0px -49.9% 0px -49.9%',
        })
        watcher.observe(card)
        return () => watcher.disconnect()
      })
    },
    { scope: root },
  )

  const isMouse = (event) => event.pointerType === 'mouse'

  return (
    <Link
      ref={root}
      to={`/projects/${project.slug}`}
      onPointerEnter={(event) => isMouse(event) && night.current(true, event)}
      onPointerLeave={(event) => isMouse(event) && night.current(false, event)}
      onFocus={(event) => event.currentTarget.matches(':focus-visible') && night.current(true)}
      onBlur={() => night.current(false)}
      className="place-card"
    >
      <span data-night className="place-night" />
      <svg data-moon viewBox="0 0 24 24" aria-hidden="true" className="place-moon">
        <path d="M12 1a11 11 0 1 0 11 14A9 9 0 0 1 12 1z" />
      </svg>
      <span className="place-name">{project.name}</span>
      <span className="place-facts">
        {project.location}
        <span className="block">{project.handover}</span>
      </span>
      <span data-stand className="place-stand">
        <span data-building className="place-building" style={{ '--open': open }}>
          <BuildingDrawing slug={project.slug} type={project.type} outline={project.status !== 'Completed'} />
        </span>
      </span>
    </Link>
  )
}
