import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navLinks } from '../../data/company.js'
import { useScrolled } from '../../hooks.js'
import { ArrowIcon, CloseIcon, MenuIcon } from '../icons.jsx'
import Logo from '../Logo.jsx'

export default function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b ${
        open
          ? 'border-line bg-ink py-3'
          : `transition-[background-color,border-color,padding] duration-300 ${
              scrolled ? 'border-line bg-ink/95 py-3' : 'border-transparent py-5 lg:py-7'
            }`
      }`}
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-6 md:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Link to="/" aria-label="Aloft Residence, home" className="justify-self-start">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center lg:gap-2">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className="nav-pill block px-3 py-2.5 text-sm font-medium text-white lg:px-5 lg:text-[0.9375rem]">
                  <span className="nav-underline">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <NavLink
          to="/contact"
          className="nav-pill hidden items-center gap-2 justify-self-end px-3 py-2.5 text-sm font-medium text-white md:flex lg:px-5 lg:text-[0.9375rem]"
        >
          <span className="nav-underline -mb-[3px]">Contact Us</span>
          <span className="nav-arrow">
            <ArrowIcon className="size-4" />
            <ArrowIcon className="size-4" />
          </span>
        </NavLink>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-full border border-white/40 text-white md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="px-6 pt-4 pb-6 md:hidden">
          <ul className="divide-y divide-line">
            {[...navLinks, { to: '/contact', label: 'Contact Us' }].map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className="block py-4 font-display text-2xl text-white aria-[current=page]:text-lamp">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
