import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-white px-5 py-2 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* Remounting per page closes the mobile menu after navigation. */}
      <Header key={pathname} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
