import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

const NECK = 28 // thickness of the joint between two segments
const OVERLAP = 16 // how far a joint reaches into each segment

const isMouse = (event) => event.pointerType === 'mouse'

// Where every black shape belongs once the bar is open. Wide screens lay the
// segments out in a row, narrow ones in a column; a joint links each neighbour.
function openShapes(root, layer) {
  const origin = layer.getBoundingClientRect()
  const [button, ...segments] = [...root.querySelectorAll('[data-segment]')].map((element) => {
    const { left, top, width, height } = element.getBoundingClientRect()
    return { left: left - origin.left, top: top - origin.top, width, height }
  })
  const row = segments[0].top === button.top
  const inOrder = [button, ...segments].sort((a, b) => (row ? a.left - b.left : a.top - b.top))
  const necks = inOrder.slice(1).map((b, i) => {
    const a = inOrder[i]
    return row
      ? {
          left: a.left + a.width - OVERLAP,
          width: b.left - a.left - a.width + 2 * OVERLAP,
          top: button.top + (button.height - NECK) / 2,
          height: NECK,
        }
      : {
          left: button.left + (button.width - NECK) / 2,
          width: NECK,
          top: a.top + a.height - OVERLAP,
          height: b.top - a.top - a.height + 2 * OVERLAP,
        }
  })
  return { button, targets: [...segments, ...necks] }
}

function scaleTo(scale, duration, ease) {
  return (event) => {
    if (!prefersCalm()) gsap.to(event.currentTarget, { scale, duration, ease, overwrite: true })
  }
}

const pop = scaleTo(1.08, 0.45, 'back.out(3)')
const settle = scaleTo(1, 0.35, 'power3.out')

// Makes one item inside an open bar pop up under the pointer or keyboard focus,
// and sink while it is pressed.
export const popHandlers = {
  onPointerEnter: pop,
  onFocus: pop,
  onPointerDown: scaleTo(0.95, 0.15, 'power2.out'),
  onPointerUp: pop,
  onPointerLeave: settle,
  onBlur: settle,
}

// A round button that a whole bar pops out of. It opens on hover with a mouse,
// and on tap or Enter without one. The markup marks its parts with data-segment
// (the button first), data-icon, data-panel, data-ring and data-item.
export function usePopOut() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const layer = useRef(null)
  const wasOpen = useRef(false)

  const { contextSafe } = useGSAP(
    () => {
      if (open === wasOpen.current) return
      wasOpen.current = open

      const calm = prefersCalm()
      const time = (seconds) => (calm ? 0 : seconds)
      const shapes = gsap.utils.toArray('[data-shape]')
      const { button: home, targets } = openShapes(root.current, layer.current)

      if (open) {
        gsap.set('[data-panel]', { visibility: 'visible' })
        gsap.set(shapes, { ...home, visibility: 'visible' })
        shapes.forEach((shape, i) => {
          gsap.to(shape, { ...targets[i], duration: time(0.75), ease: 'back.out(1.25)', overwrite: true })
        })
        gsap.fromTo('[data-home]', { scale: calm ? 1 : 0.82 }, { scale: 1, duration: time(0.9), ease: 'elastic.out(1, 0.45)', overwrite: true })
        gsap.fromTo('[data-icon]', { rotation: calm ? 0 : -50 }, { rotation: 0, duration: time(1), ease: 'elastic.out(1, 0.5)' })
        gsap.to('[data-ring]', { opacity: 1, duration: time(0.4), delay: time(0.3), overwrite: true })
        gsap.fromTo(
          '[data-item]',
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: time(0.5), delay: time(0.18), stagger: time(0.05), ease: 'back.out(2)', overwrite: true },
        )
      } else {
        gsap.to('[data-item], [data-ring]', { opacity: 0, duration: time(0.14), overwrite: true })
        gsap.to(shapes, {
          ...home,
          duration: time(0.42),
          delay: time(0.06),
          ease: 'power3.inOut',
          overwrite: true,
          onComplete: () => gsap.set([...shapes, '[data-panel]'], { visibility: 'hidden' }),
        })
      }
    },
    { scope: root, dependencies: [open] },
  )

  // Only the icon sinks: the button's own box is what the open bar is measured from.
  const press = contextSafe((down) => {
    if (prefersCalm()) return
    gsap.to('[data-icon]', {
      scale: down ? 0.75 : 1,
      duration: down ? 0.15 : 0.7,
      ease: down ? 'power2.out' : 'elastic.out(1, 0.4)',
    })
  })

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (root.current.contains(document.activeElement)) button.current.focus()
      close()
    }
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return {
    open,
    setOpen,
    layer,
    rootProps: {
      ref: root,
      onPointerEnter: (event) => isMouse(event) && setOpen(true),
      onPointerLeave: (event) => {
        // A select's list of options lies outside the bar, so choosing from it
        // must not close the bar.
        if (isMouse(event) && !root.current.querySelector('select:focus')) setOpen(false)
      },
      onBlur: (event) => {
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false)
      },
    },
    buttonProps: {
      ref: button,
      type: 'button',
      'aria-expanded': open,
      onPointerDown: () => press(true),
      onPointerUp: () => press(false),
      onPointerLeave: () => press(false),
      onClick: (event) => setOpen(isMouse(event.nativeEvent) || !open),
    },
  }
}
