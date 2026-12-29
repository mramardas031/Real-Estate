import { lazy } from 'react'

const STORE = 'reloaded-at'

// After a new version goes live, a tab that is still open asks for files that no longer
// exist. Reloading once brings in the new version. Returns false if that was just tried.
function reloadOnce() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(STORE)) < 10_000) return false
    sessionStorage.setItem(STORE, String(Date.now()))
  } catch {
    return false // Without storage there is no way to stop a loop of reloads.
  }
  window.location.reload()
  return true
}

// A page whose code is downloaded when it is first opened.
export function loadPage(load) {
  return lazy(() =>
    load().catch((error) => {
      // Never settles while the browser reloads, so no error flashes up.
      if (reloadOnce()) return new Promise(() => {})
      throw error
    }),
  )
}
