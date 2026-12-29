import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Motion for the contact form. The data-visit part folds away for a question and opens for a
// visit, the words that change fade in, and a new project's photo fades in over the last one.
// Call the function it returns just before `visiting` changes.
export function useContactMotion(root, { visiting, image }) {
  const shown = useRef(visiting)
  const buttonWidth = useRef(0)
  const submitPill = () => root.current.querySelector('[type=submit] [data-pill]')

  useGSAP(
    () => {
      const [part] = gsap.utils.toArray('[data-visit]')
      const changed = shown.current !== visiting
      const duration = changed && !prefersCalm() ? 0.8 : 0
      shown.current = visiting

      // The negative margin takes up the form's gap, so nothing is left where it was.
      const gap = parseFloat(getComputedStyle(part.parentElement).rowGap)
      gsap.set(part, { overflow: 'hidden' })
      gsap.to(part, {
        height: visiting ? 'auto' : 0,
        marginBottom: visiting ? 0 : -gap,
        autoAlpha: visiting ? 1 : 0,
        duration,
        ease: 'power3.inOut',
        overwrite: true,
        onComplete: () => {
          // Focus rings need the space around it.
          if (visiting) gsap.set(part, { clearProps: 'all' })
          // Everything below has moved.
          if (changed) ScrollTrigger.refresh()
        },
      })
      if (!duration) return

      gsap.fromTo(
        '[for=contact-message], [type=submit] [data-slide=label]',
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto', clearProps: 'opacity' },
      )
      const pill = submitPill()
      gsap.set(pill, { clearProps: 'width' })
      gsap.fromTo(
        pill,
        { width: buttonWidth.current },
        { width: pill.offsetWidth, duration: 0.6, ease: 'power3.inOut', overwrite: 'auto', clearProps: 'width' },
      )
    },
    { scope: root, dependencies: [visiting] },
  )

  // The frame keeps the last photo as its background while the new one fades in.
  const lastImage = useRef(image)
  useGSAP(
    (_, contextSafe) => {
      if (lastImage.current === image) return
      const photo = root.current.querySelector('[data-photo]')
      photo.parentElement.style.backgroundImage = `url("${lastImage.current}")`
      lastImage.current = image
      if (prefersCalm()) return
      gsap.set(photo, { opacity: 0, scale: 1.06 })
      const show = contextSafe(() => {
        if (photo.isConnected) gsap.to(photo, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' })
      })
      photo.decode().then(show, show)
    },
    { scope: root, dependencies: [image] },
  )

  return () => {
    buttonWidth.current = submitPill().offsetWidth
  }
}
