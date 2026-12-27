import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// The same condition as the `pinned` variant in index.css.
const PINNED = '(prefers-reduced-motion: no-preference) and (height >= 35rem)'

// The scene, in timeline units: [start, duration], or the moment something plays.
const LENGTH = 12
const PROMISE_LEAVES = [1, 1.5]
const HOMES_ARRIVE = [2, 3]
const LINES = [4.3, 4.5] // each home's words, as the two photos meet
const SEAM = [4.8, 7.15, 0.25] // the gap turns white, turns back, and how long each takes
const HOMES_LEAVE = [7.4, 2.8]
const GUIDE = 9.5

const AWAY = 104 // percent of its own height that puts a photo just off the screen
const DRAG = 0.55 // how much of that way the picture inside lags behind its frame

// Seconds for the clouds to pass by one whole picture: twice the speed of the hero's sky,
// which is drawn smaller, and so moves slower, on phones.
const SKY_LOOP = { wide: 79, narrow: 98 }

const words = { type: 'words', mask: 'words', wordsClass: 'intro-word', autoSplit: true }

// The photos follow the scroll. The words do not: each group plays through once it starts,
// so stopping halfway never leaves half a line on screen.
//
// Returns a function that scrolls to the guide, for when its button takes the keyboard
// focus before the guide is on screen.
export function useHomecomingMotion(root) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      // The clouds never stop, whatever the scroll position. They only rest while the
      // section is out of sight.
      media.add({ moves: '(prefers-reduced-motion: no-preference)', wide: '(width >= 48rem)' }, ({ conditions }) => {
        if (!conditions.moves) return
        const [clouds] = gsap.utils.toArray('[data-clouds]')
        const drift = gsap.to(clouds, {
          x: () => clouds.parentElement.offsetWidth - clouds.offsetWidth, // one picture to the left
          duration: conditions.wide ? SKY_LOOP.wide : SKY_LOOP.narrow,
          ease: 'none',
          repeat: -1,
          paused: true,
        })
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => drift.paused(!isActive),
          onRefresh: ({ isActive }) => {
            // The picture's width follows the height of the screen. Keep the place in the loop.
            const time = drift.totalTime()
            drift.invalidate().totalTime(0).totalTime(time)
            drift.paused(!isActive)
          },
        })
      })

      media.add({ pinned: PINNED, wide: '(width >= 64rem)' }, ({ conditions }) => {
        if (!conditions.pinned) return

        // Plays when the scene reaches `moment`, and hides again on the way back.
        const playAt = (moment) =>
          gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: () => `top+=${((root.current.offsetHeight - window.innerHeight) * moment) / LENGTH} top`,
              invalidateOnRefresh: true,
              toggleActions: 'none none none none', // the callbacks also set the speed
              onEnter: ({ animation }) => animation.timeScale(1).play(),
              onLeaveBack: ({ animation }) => animation.timeScale(2.5).reverse(),
            },
          })

        // The promise comes up the way the projects heading does.
        const arrival = { trigger: root.current, start: 'top 55%', once: true }
        SplitText.create('[data-title]', {
          ...words,
          onSplit: (split) =>
            gsap.from(split.words, {
              yPercent: 120,
              duration: 1.5,
              stagger: 0.06,
              ease: 'expo.out',
              scrollTrigger: arrival,
              onComplete: () => split.revert(),
            }),
        })
        gsap.from('[data-after]', {
          y: 24,
          opacity: 0,
          duration: 1.4,
          delay: 0.45,
          ease: 'power3.out',
          scrollTrigger: arrival,
        })

        gsap.fromTo(
          '[data-sky]',
          { yPercent: -5, scale: 1.14 },
          {
            yPercent: 5,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 1.2 },
          },
        )

        const scene = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
        })
        scene.to(
          '[data-promise]',
          { yPercent: -8, opacity: 0, duration: PROMISE_LEAVES[1], ease: 'sine.inOut' },
          PROMISE_LEAVES[0],
        )

        gsap.utils.toArray('[data-home]').forEach((home, i) => {
          const photo = home.querySelector('[data-photo]')
          const line = home.querySelector('[data-line]')
          const detail = home.querySelector('[data-detail]')
          const from = i === 0 ? -AWAY : AWAY // the first from above, the second from below
          // Side by side, each keeps going the way it came. One above the other, they would
          // cross, so each goes back.
          const to = conditions.wide ? -from : from
          const [arrive, arriving] = HOMES_ARRIVE
          const [leave, leaving] = HOMES_LEAVE

          scene
            .fromTo(home, { yPercent: from }, { yPercent: 0, duration: arriving }, arrive)
            .fromTo(photo, { yPercent: -from * DRAG, scale: 1.2 }, { yPercent: 0, scale: 1, duration: arriving }, arrive)
            // Bright on the way in, dimmed in time for the words.
            .fromTo(
              home.querySelector('[data-shade]'),
              { opacity: 0.15 },
              { opacity: 1, duration: arriving / 2, ease: 'sine.inOut' },
              arrive + arriving / 2,
            )
            .to(home, { yPercent: to, duration: leaving }, leave)
            .to(photo, { yPercent: -to * DRAG, duration: leaving }, leave)

          SplitText.create(line, {
            ...words,
            onSplit: (split) => {
              // Hidden from the start: in a waiting timeline, later words would still show.
              gsap.set(split.words, { yPercent: 120 })
              gsap.set(line, { scale: 0.86 })
              gsap.set(detail, { opacity: 0, y: 20 })
              return playAt(LINES[i])
                .to(split.words, { yPercent: 0, duration: 1, stagger: 0.05, ease: 'expo.out' }, 0)
                .to(line, { scale: 1, duration: 1.1, ease: 'back.out(1.7)' }, 0)
                .to(detail, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.4)
            },
          })
        })

        SplitText.create('[data-guide-title]', {
          ...words,
          onSplit: (split) => {
            gsap.set(split.words, { yPercent: 120 })
            gsap.set('[data-guide-after]', { opacity: 0, y: 24 })
            gsap.set('[data-guide]', { pointerEvents: 'none' })
            return playAt(GUIDE)
              .set('[data-guide]', { pointerEvents: 'auto' }, 0.01)
              .to(split.words, { yPercent: 0, duration: 1.4, stagger: 0.1, ease: 'expo.out' }, 0)
              .to('[data-guide-after]', { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' }, 0.3)
          },
        })

        // White between the homes only while both are fully in place, never while they move.
        const [whiten, clear, turning] = SEAM
        scene
          .fromTo('[data-seam]', { opacity: 0 }, { opacity: 1, duration: turning, ease: 'sine.inOut' }, whiten)
          .to('[data-seam]', { opacity: 0, duration: turning, ease: 'sine.inOut' }, clear)

        scene.set({}, {}, LENGTH) // the guide holds still until the end
      })
    },
    { scope: root },
  )

  return (event) => {
    if (!event.target.matches(':focus-visible') || !window.matchMedia(PINNED).matches) return
    const below = root.current.getBoundingClientRect().bottom - window.innerHeight
    if (below > 0) window.scrollBy({ top: below })
  }
}
