import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { prefersCalm } from './useButtonMotion.js'

gsap.registerPlugin(useGSAP)

// Words that pop up in the place of the last ones. Give it a new `key` for new words.
export default function Pop({ children, className = '' }) {
  const root = useRef(null)

  useGSAP(() => {
    if (prefersCalm()) return
    gsap.from(root.current, {
      y: 28,
      scale: 0.92,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      transformOrigin: 'left bottom',
      clearProps: 'all',
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
