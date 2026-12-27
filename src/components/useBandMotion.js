import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { bandShape } from '../data/projects.js'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const isRow = () => window.matchMedia('(width >= 80rem)').matches

// Where the name belongs: standing up the left edge of a closed band, lying at
// the foot of an open band or a card just above its line of text, or in its space at the top of the details.
function namePose(name, line, details, open, info) {
  if (isRow() && !open) return { x: name.offsetHeight, y: 0, rotation: -90 }
  if (!info) return { x: 0, y: -line.offsetHeight - 2, rotation: 0 }
  const slot = details.querySelector('[data-slot]')
  return {
    x: details.offsetLeft + details.clientLeft + slot.offsetLeft - name.offsetLeft,
    y: details.offsetTop + details.clientTop + slot.offsetTop - name.offsetTop,
    rotation: 0,
  }
}

// How many times wider than a closed band the open one must be for its shape to
// match the photo's.
function openGrow(bands) {
  const row = bands[0].parentElement
  const open = row.clientHeight * bandShape.photoRatio
  const gaps = parseFloat(getComputedStyle(row).columnGap) * (bands.length - 1)
  return (open * (bands.length - 1)) / (row.clientWidth - gaps - open)
}

// The photo's frame leans as the pointer arrives, then comes to rest level.
function tiltAndLevel(frame) {
  if (prefersCalm() || !window.matchMedia('(hover: hover)').matches) return
  gsap.killTweensOf(frame)
  gsap
    .timeline()
    .to(frame, { rotation: -2, rotationY: 9, transformPerspective: 1100, duration: 0.4, ease: 'sine.out' })
    .to(frame, { rotation: 0, rotationY: 0, duration: 0.9, ease: 'sine.inOut' })
}

// Moves every band to its state. A new hover or press redirects whatever is still
// moving, so sweeping the pointer across the row stays smooth.
function arrange(bands, slug, info, { animate = false, tilt = false } = {}) {
  const time = (seconds) => (animate && !prefersCalm() ? seconds : 0)
  const move = { duration: time(1.15), ease: 'power3.out', overwrite: 'auto' }
  const grow = isRow() ? openGrow(bands) : 1

  for (const band of bands) {
    const open = band.dataset.band === slug
    const showInfo = open && info
    const name = band.querySelector('[data-name]')
    const line = band.querySelector('[data-line]')
    const details = band.querySelector('[data-details]')
    const showLine = !showInfo && (open || !isRow())

    if (isRow()) gsap.to(band, { flexGrow: open ? grow : 1, ...move })
    else gsap.set(band, { clearProps: 'flexGrow' })

    if (open && tilt) tiltAndLevel(band.querySelector('[data-frame]'))

    gsap.to(name, { ...namePose(name, line, details, open, showInfo), ...move })
    gsap.to(line, {
      autoAlpha: showLine ? 1 : 0,
      y: showLine || prefersCalm() ? 0 : 12,
      duration: time(showLine ? 0.7 : 0.2),
      delay: time(showLine ? 0.3 : 0),
      ease: 'power3.out',
      overwrite: true,
    })
    gsap.to(details, {
      autoAlpha: showInfo ? 1 : 0,
      scale: showInfo || prefersCalm() ? 1 : 0.9,
      duration: time(showInfo ? 0.5 : 0.2),
      ease: showInfo ? 'back.out(1.2)' : 'power2.out',
      overwrite: 'auto',
    })
    if (showInfo && animate) {
      gsap.fromTo(
        details.querySelectorAll('[data-reveal]'),
        { y: prefersCalm() ? 0 : 18, opacity: 0 },
        { y: 0, opacity: 1, duration: time(0.5), delay: time(0.12), stagger: time(0.05), ease: 'power3.out', overwrite: true },
      )
    }
  }
}

// How far a group must move to start outside the screen, when it covers the given
// share of the row.
const offScreen = (row, share) => row.clientWidth * share + row.getBoundingClientRect().left

// Follows the scroll in both directions, easing after it so wheel steps never show.
const scrollEntrance = (trigger, start, end) =>
  gsap.timeline({
    scrollTrigger: { trigger, start, end, scrub: 1.4, invalidateOnRefresh: true },
  })

// The first band in the list leads and the others follow it in. The wait is part of
// each band's easing rather than a stagger, because a tween that starts later is not
// put in its starting place when the page loads.
function slideIn(timeline, bands, x) {
  const settle = gsap.parseEase('sine.inOut')
  const wait = 0.2 // of one band's own movement
  const length = 1 + wait * (bands.length - 1)

  bands.forEach((band, i) => {
    const ease = (progress) => settle(gsap.utils.clamp(0, 1, progress * length - wait * i))
    timeline
      .fromTo(band, { x }, { x: 0, duration: 1, ease }, 0)
      .fromTo(band.querySelector('[data-photo]'), { scale: 1.15 }, { scale: 1, duration: 1, ease }, 0)
  })
}

export function useBandMotion(root, slug, info) {
  const previous = useRef(undefined) // the open property at the last change, null for none

  useGSAP(
    () => {
      const bands = gsap.utils.toArray('[data-band]')
      const [first, second, third, ...rest] = bands
      const row = root.current
      const section = row.closest('section')
      const motionOk = '(prefers-reduced-motion: no-preference)'
      const media = gsap.matchMedia()

      // One row of six: three from each side. They set off when the section appears and
      // meet in the middle as it fills the screen.
      media.add(`${motionOk} and (width >= 80rem)`, () => {
        const timeline = scrollEntrance(section, 'top bottom', 'top top+=12')
        slideIn(timeline, [third, second, first], () => -offScreen(row, 0.5))
        slideIn(timeline, rest, () => offScreen(row, 0.5))
      })
      // Two rows of three: the upper from the left, the lower from the right.
      media.add(`${motionOk} and (64rem <= width < 80rem)`, () => {
        slideIn(scrollEntrance(section, 'top bottom', 'top top+=12'), [third, second, first], () => -offScreen(row, 1))
        slideIn(scrollEntrance(rest[0], 'top bottom', 'top 40%'), rest, () => offScreen(row, 1))
      })
      // The swipe row shows three cards at most, so only those move.
      media.add(`${motionOk} and (width < 64rem)`, () => {
        const timeline = scrollEntrance(section, 'top bottom', 'top top+=12')
        slideIn(timeline, [first], () => -offScreen(row, 1))
        slideIn(timeline, [second, third], () => offScreen(row, 1))
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const bands = gsap.utils.toArray('[data-band]')
      arrange(bands, slug, info, { animate: previous.current !== undefined, tilt: slug !== previous.current })
      previous.current = slug

      // Positions are measured, so measure again when the screen or the font changes.
      const measure = () => arrange(bands, slug, info)
      window.addEventListener('resize', measure)
      document.fonts.addEventListener('loadingdone', measure)
      return () => {
        window.removeEventListener('resize', measure)
        document.fonts.removeEventListener('loadingdone', measure)
      }
    },
    { scope: root, dependencies: [slug, info] },
  )
}
