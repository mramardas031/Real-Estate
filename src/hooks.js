import { useSyncExternalStore } from 'react'

function subscribe(callback) {
  window.addEventListener('scroll', callback, { passive: true })
  return () => window.removeEventListener('scroll', callback)
}

export function useScrolled(offset = 24) {
  return useSyncExternalStore(subscribe, () => window.scrollY > offset)
}
