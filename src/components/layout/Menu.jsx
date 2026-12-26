import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { navLinks } from '../../data/company.js'
import { ArrowIcon } from '../icons.jsx'

const isMouse = (event) => event.pointerType === 'mouse'

// Opens on hover with a mouse, and on tap or Enter without one.
export default function Menu() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (root.current.contains(document.activeElement)) button.current.focus()
      setOpen(false)
    }
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const linkClass = 'nav-pill menu-item flex items-center justify-between px-5 py-3 text-lg font-medium text-white'
  const close = () => setOpen(false)

  return (
    <div
      ref={root}
      className="pointer-events-auto relative"
      onPointerEnter={(event) => isMouse(event) && setOpen(true)}
      onPointerLeave={(event) => isMouse(event) && setOpen(false)}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={(event) => setOpen(isMouse(event.nativeEvent) || !open)}
        className={`relative grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-300 ${
          open ? 'border-white bg-white text-ink' : 'border-white/50 bg-white/10 text-white'
        }`}
      >
        <span className={`menu-bar ${open ? 'rotate-45' : '-translate-y-1'}`} />
        <span className={`menu-bar ${open ? '-rotate-45' : 'translate-y-1'}`} />
      </button>

      {/* The top padding keeps the pointer inside while it travels to the panel. */}
      <div
        id="site-menu"
        inert={!open}
        className={`menu-panel absolute top-full right-0 w-72 pt-3 ${open ? 'is-open' : ''}`}
      >
        <nav aria-label="Main" className="menu-glass rounded-3xl p-3">
          <ul>
            {navLinks.map(({ to, label }, i) => (
              <li key={to}>
                <NavLink to={to} onClick={close} className={linkClass} style={{ '--i': i }}>
                  <span className="nav-underline">{label}</span>
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-white/25 pt-2">
              <NavLink to="/contact" onClick={close} className={linkClass} style={{ '--i': navLinks.length }}>
                <span className="nav-underline">Contact Us</span>
                <span className="nav-arrow">
                  <ArrowIcon />
                  <ArrowIcon />
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
