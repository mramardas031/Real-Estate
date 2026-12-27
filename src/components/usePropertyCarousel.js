import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger, Observer)

const SPEED = 2.5 // times the pace of the reference recording
const HOLD = 4 / SPEED // seconds a property stays in the middle
const TURN = { duration: 1.05 / SPEED, ease: 'power3.inOut' }
const RESUME = 0.4 // seconds until it runs again after the mouse has left
const SETTLE = { duration: 0.6, ease: 'power3.out' } // after a drag

const { clamp, interpolate, wrap } = gsap.utils
const unit = clamp(0, 1)

// The sizes of the cards by their distance from the middle: the open card, a pill, a
// smaller pill, and nothing. In between, a card is in between.
function measure(stage) {
  const view = stage.clientWidth
  const tall = stage.clientHeight
  const stacked = window.matchMedia('(width < 64rem)').matches
  if (stacked && view < 640) {
    const pill = 26
    return { view, tall, stacked, gap: 8, widths: [view - 2 * (pill + 8), pill, 0, 0], heights: [1, 0.62, 0.4, 0.4] }
  }
  const gap = 14
  const open = Math.min((view - 4 * gap) / 1.48, stacked ? 480 : tall * 1.72)
  return { view, tall, stacked, gap, widths: [open, open * 0.14, open * 0.1, 0], heights: [1, 0.68, 0.42, 0.3] }
}

const between = (stops, distance) => {
  const i = Math.min(Math.floor(distance), 2)
  return interpolate(stops[i], stops[i + 1], Math.min(distance - i, 1))
}

// Everything is drawn from one number, `position`: which property is in the middle. So a
// turn can be dragged, interrupted or reversed at any point and never falls out of step.
// The next property waits on the left, so the row travels from left to right.
function createStage(stage) {
  const cards = gsap.utils.toArray('[data-card]', stage).map((element) => ({
    element,
    link: element.querySelector('[data-link]'),
    full: element.querySelector('[data-full]'),
    side: element.querySelector('[data-side]'),
    words: element.querySelector('[data-words]'),
  }))
  const state = { position: 0, forward: true }
  let size

  function draw() {
    const { view, tall, stacked, gap, widths, heights } = size
    const row = cards
      .map((card, i) => {
        const place = wrap(-cards.length / 2, cards.length / 2, state.position - i)
        const width = between(widths, Math.abs(place))
        return { ...card, place, width, there: Math.min(1, width / (widths[2] || widths[1])) }
      })
      .sort((a, b) => a.place - b.place)

    const gapBefore = (i) => (i ? gap * Math.min(row[i - 1].there, row[i].there) : 0)
    const total = row.reduce((sum, { width }, i) => sum + width + gapBefore(i), 0)
    let x = (view - total) / 2

    row.forEach(({ element, link, full, side, words, place, width, there }, i) => {
      const visible = width > 0.5
      element.style.visibility = visible ? 'visible' : 'hidden'
      x += gapBefore(i)
      if (visible) {
        const height = tall * between(heights, Math.abs(place))
        element.style.width = `${width}px`
        element.style.height = `${height}px`
        element.style.transform = `translate3d(${x}px, ${(tall - height) / 2}px, 0)`
        element.style.opacity = there
        link.style.width = `${gapBefore(i) + 1}px`
        link.style.opacity = gapBefore(i) / gap

        // On its way out, the photo spreads over the words and the card then closes to a
        // pill. On its way in, the pill goes blank and opens over its words and photo.
        const away = Math.abs(place)
        const entering = place < 0 === state.forward
        const covered = unit(away / 0.2)
        full.style.opacity = entering ? unit((away - 0.68) / 0.32) : covered
        words.style.opacity = entering ? unit(1 - away / 0.35) : 1 - covered
        words.style.transform = `translate3d(${entering ? place * 72 : 0}px, 0, 0)`
        side.style.opacity = entering ? (stacked ? unit(1 - away / 0.5) : 1) : unit((0.3 - away) / 0.1)
      }
      x += width
    })
  }

  function resize() {
    size = measure(stage)
    stage.style.setProperty('--open', `${size.widths[0]}px`)
    draw()
  }

  return { state, draw, resize, count: cards.length, reach: () => size.widths[0] * 0.6 }
}

// Turns by itself. The mouse over the row, the keyboard focus in it and a finger on it all
// stop the clock, and it runs again when they leave. A turn that has already begun
// finishes, so nothing is left half open.
export function usePropertyCarousel(root) {
  const [active, setActive] = useState(0)
  const api = useRef(null)
  const dragged = useRef(false)

  useGSAP(
    () => {
      const element = root.current.querySelector('[data-stage]')
      const stage = createStage(element)
      const { state } = stage
      const holds = new Set(['away'])
      let goal = 0
      let clock = null
      let pointedAt = 0

      const run = () => clock?.paused(holds.size > 0)
      const hold = (reason, on) => {
        if (on) holds.add(reason)
        else holds.delete(reason)
        run()
      }

      function wind(seconds) {
        clock?.kill()
        clock = prefersCalm() ? null : gsap.delayedCall(seconds, () => turn(goal + 1))
        run()
      }

      // After a real stop it moves on almost at once. A mouse that only passes over the
      // row does not hurry it.
      function point(on) {
        if (on === holds.has('pointer')) return
        if (on) pointedAt = gsap.ticker.time
        else if (state.position === goal && gsap.ticker.time - pointedAt > 1) wind(RESUME)
        hold('pointer', on)
      }

      function turn(to, move = TURN) {
        if (to !== goal) state.forward = to > goal
        goal = to
        setActive(wrap(0, stage.count, goal))
        gsap.to(state, {
          position: goal,
          ...move,
          duration: prefersCalm() ? 0 : move.duration,
          overwrite: true,
          onUpdate: stage.draw,
        })
        wind(move.duration * 0.8 + HOLD)
      }

      api.current = {
        hold,
        point,
        step: (by) => turn(goal + by),
        // The short way round.
        show: (index) => turn(goal + wrap(-stage.count / 2, stage.count / 2, index - goal)),
      }

      const resizer = new ResizeObserver(stage.resize)
      stage.resize()
      resizer.observe(element)
      wind(HOLD)

      ScrollTrigger.create({
        trigger: element,
        start: 'top 75%',
        end: 'bottom 15%',
        onToggle: ({ isActive }) => hold('away', !isActive),
      })

      const observer = Observer.create({
        target: element,
        type: 'touch,pointer',
        dragMinimum: 8,
        onPress: () => {
          dragged.current = false
          hold('press', true)
        },
        onDragStart: () => {
          dragged.current = true
          gsap.killTweensOf(state)
        },
        onDrag: ({ deltaX }) => {
          state.position = clamp(goal - 1, goal + 1, state.position + deltaX / stage.reach())
          state.forward = state.position > goal
          stage.draw()
        },
        onDragEnd: ({ velocityX }) => {
          const push = state.position - goal + velocityX / 4000
          turn(goal + (Math.abs(push) > 0.18 ? Math.sign(push) : 0), SETTLE)
        },
        onRelease: () => hold('press', false),
      })

      return () => {
        resizer.disconnect()
        observer.kill()
        clock?.kill()
        gsap.killTweensOf(state)
      }
    },
    { scope: root },
  )

  return {
    active,
    show: (index) => api.current.show(index),
    stageProps: {
      onPointerEnter: ({ pointerType }) => pointerType === 'mouse' && api.current.point(true),
      onPointerLeave: () => api.current.point(false),
      // The arrow keys open the property on that side, and the focus goes with them.
      onKeyDown: (event) => {
        const by = { ArrowLeft: 1, ArrowRight: -1 }[event.key]
        if (!by) return
        event.preventDefault()
        const { currentTarget } = event
        flushSync(() => api.current.step(by))
        currentTarget.querySelector('article:not([inert]) a').focus({ preventScroll: true })
      },
      onFocus: ({ target }) => target.matches(':focus-visible') && api.current.hold('focus', true),
      onBlur: ({ currentTarget, relatedTarget }) =>
        currentTarget.contains(relatedTarget) || api.current.hold('focus', false),
      // Letting go after a drag is not a press.
      onClickCapture: (event) => {
        if (!dragged.current) return
        dragged.current = false
        event.preventDefault()
        event.stopPropagation()
      },
    },
  }
}
