import { Link } from 'react-router'
import { useScrolled } from '../../hooks.js'
import Logo from '../Logo.jsx'
import Menu from './Menu.jsx'

export default function Header() {
  const scrolled = useScrolled()

  return (
    // At the top of the page the search bar sits in the gap between the logo and
    // the menu, so the empty part of the header must let clicks through.
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,padding] duration-300 ${
        scrolled ? 'border-line bg-ink/95 py-3' : 'pointer-events-none border-transparent py-5 lg:py-7'
      }`}
    >
      <div className="flex items-center justify-between px-6 lg:px-12">
        <Link to="/" aria-label="Aloft Residence, home" className="pointer-events-auto">
          <Logo />
        </Link>
        <Menu />
      </div>
    </header>
  )
}
