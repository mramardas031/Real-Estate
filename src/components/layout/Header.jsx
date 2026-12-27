import { Link } from 'react-router'
import { useScrolled } from '../../hooks.js'
import Logo from '../Logo.jsx'
import Menu from './Menu.jsx'

export default function Header() {
  const scrolled = useScrolled()

  return (
    // Two floating pieces, the logo and the menu button. The empty part between
    // them lets clicks through to the search bar and the page.
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-[padding] duration-300 ${
        scrolled ? 'py-4' : 'py-4 lg:py-6'
      }`}
    >
      <div className="flex items-center justify-between px-6 lg:px-12">
        <Link
          to="/"
          aria-label="Legacy Residences, home"
          className={`pointer-events-auto -ml-4 flex h-12 items-center rounded-full px-4 transition-colors duration-300 ${
            scrolled ? 'bg-ink' : ''
          }`}
        >
          <Logo />
        </Link>
        <Menu />
      </div>
    </header>
  )
}
