import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP)

export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isMouse = (event) => event.pointerType === 'mouse'

// The arrow starts on the left of a button and slides across to the right,
// while the label moves over into the space it leaves. An optional data-fill
// spreads its colour behind them. `root` holds the button, which must be the
// positioned parent of its data-slide="icon" and data-slide="label" parts.
export function useArrowSlide(root) {
  const slide = useRef(null)

  useGSAP(
    () => {
      const [icon] = gsap.utils.toArray('[data-slide=icon]')
      const [label] = gsap.utils.toArray('[data-slide=label]')
      const [fill] = gsap.utils.toArray('[data-fill]')
      const button = icon.offsetParent

      const iconTravel = () => button.clientWidth - 2 * icon.offsetLeft - icon.offsetWidth
      const labelTravel = () => parseFloat(getComputedStyle(button).paddingRight) - label.offsetLeft

      const timeline = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.inOut', duration: 0.6 } })
        .fromTo(icon, { x: 0 }, { x: iconTravel }, 0)
        .fromTo(label, { x: 0 }, { x: labelTravel }, 0.04)

      if (fill) {
        const glass = 'glass' in button.dataset
        const ink = getComputedStyle(document.documentElement).getPropertyValue('--color-ink').trim()
        timeline
          .fromTo(fill, { scale: 0 }, { scale: () => (2.4 * button.offsetWidth) / fill.offsetWidth }, 0)
          .to(label, { color: glass ? '#fff' : ink, duration: 0.3, ease: 'none' }, 0.12)
        // The button's own white has to clear for the blue to be see-through.
        if (glass) timeline.to(button, { backgroundColor: 'rgb(255 255 255 / 0)', duration: 0.3, ease: 'none' }, 0.05)
      }

      slide.current = (on) => {
        // Measure again each time, because fonts and screen size change the width.
        if (on && timeline.progress() === 0) timeline.invalidate()
        if (prefersCalm()) timeline.pause().progress(on ? 1 : 0)
        else if (on) timeline.timeScale(1).play()
        else timeline.timeScale(1.3).reverse()
      }
    },
    { scope: root },
  )

  return {
    onPointerEnter: (event) => isMouse(event) && slide.current(true),
    onPointerLeave: () => slide.current(false),
    onFocus: (event) => event.currentTarget.matches(':focus-visible') && slide.current(true),
    onBlur: () => slide.current(false),
  }
}

// Motion for the large arrow buttons: the arrow slide, plus a button that leans
// towards the pointer and sinks when pressed.
//
// The link itself never moves, so its clickable area stays still and the hero's
// entrance animation can move the link without the two getting in each other's way.
export function useButtonMotion() {
  const root = useRef(null)
  const motion = useRef(null)
  const slide = useArrowSlide(root)

  useGSAP(
    (_, contextSafe) => {
      const [pill] = gsap.utils.toArray('[data-pill]')
      const glass = 'glass' in pill.dataset
      let hovered = false
      motion.current = {
        leanX: gsap.quickTo(pill, 'x', { duration: 0.5, ease: 'power3.out' }),
        leanY: gsap.quickTo(pill, 'y', { duration: 0.5, ease: 'power3.out' }),
        hover: (on) => {
          hovered = on
          motion.current.press(false)
        },
        press: contextSafe((down) => {
          if (prefersCalm()) return
          const rest = hovered && glass ? 0.95 : 1
          gsap.to(pill, {
            scale: down ? rest - 0.06 : rest,
            duration: down ? 0.15 : 0.7,
            ease: down ? 'power2.out' : 'elastic.out(1, 0.45)',
            overwrite: 'auto',
          })
        }),
      }
    },
    { scope: root },
  )

  return {
    ...slide,
    ref: root,
    onPointerEnter: (event) => {
      if (!isMouse(event)) return
      slide.onPointerEnter(event)
      motion.current.hover(true)
    },
    onPointerMove: (event) => {
      if (!isMouse(event) || prefersCalm()) return
      const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
      motion.current.leanX((event.clientX - left - width / 2) * 0.1)
      motion.current.leanY((event.clientY - top - height / 2) * 0.25)
    },
    onPointerLeave: () => {
      slide.onPointerLeave()
      motion.current.hover(false)
      motion.current.leanX(0)
      motion.current.leanY(0)
    },
    onPointerDown: () => motion.current.press(true),
    onPointerUp: () => motion.current.press(false),
  }
}
