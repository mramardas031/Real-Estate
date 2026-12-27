import { useRef } from 'react'
import { NavLink } from 'react-router'
import { navLinks } from '../../data/company.js'
import { ArrowIcon } from '../icons.jsx'
import MeltShapes from '../MeltShapes.jsx'
import { useArrowSlide } from '../useButtonMotion.js'
import { popGlass, popHandlers, usePopOut } from '../usePopOut.js'

const linkClass =
  `${popGlass} flex h-11 items-center gap-2.5 rounded-full text-base font-medium whitespace-nowrap text-white/85 transition-colors aria-[current=page]:text-casper hover:aria-[current=page]:text-white focus-visible:aria-[current=page]:text-white lg:text-[0.9375rem]`

// Pops up like the other links, and its arrow slides across like the large buttons'.
function ContactLink({ onClick }) {
  const root = useRef(null)
  const slide = useArrowSlide(root)
  const both = (name) => (event) => {
    popHandlers[name](event)
    slide[name](event)
  }

  return (
    <div ref={root}>
      <NavLink
        to="/contact"
        onClick={onClick}
        className={`${linkClass} relative pr-[0.8125rem] pl-[0.1875rem] font-semibold`}
        {...popHandlers}
        onPointerEnter={both('onPointerEnter')}
        onPointerLeave={both('onPointerLeave')}
        onFocus={both('onFocus')}
        onBlur={both('onBlur')}
      >
        <span data-slide="icon" className="relative z-10 grid size-8 place-items-center rounded-full bg-white text-ink">
          <ArrowIcon className="size-4" />
        </span>
        <span data-slide="label">Contact Us</span>
      </NavLink>
    </div>
  )
}

export default function Menu() {
  const { open, setOpen, layer, rootProps, buttonProps } = usePopOut()
  const close = () => setOpen(false)

  return (
    <div {...rootProps} data-open={open} className="site-nav pointer-events-auto relative size-14">
      <MeltShapes id="nav-melt" layer={layer} className="-right-5 w-[56rem]" homeClassName="right-5" />

      <button
        {...buttonProps}
        data-segment
        aria-label="Menu"
        aria-controls="site-menu"
        className="nav-ring relative grid size-14 cursor-pointer place-items-center rounded-full text-white"
      >
        <span data-icon className="grid place-items-center">
          <span className={`menu-bar ${open ? 'rotate-45' : '-translate-y-1'}`} />
          <span className={`menu-bar ${open ? '-rotate-45' : 'translate-y-1'}`} />
        </span>
      </button>

      {/* The padding keeps the pointer inside while it crosses the first joint. */}
      <nav
        id="site-menu"
        data-panel
        aria-label="Main"
        inert={!open}
        className="invisible absolute top-full right-0 flex w-72 flex-col gap-3 pt-3 lg:top-0 lg:right-full lg:w-max lg:flex-row lg:pt-0 lg:pr-3"
      >
        <div data-segment className="relative p-3 lg:h-14 lg:p-1.5">
          <span data-ring className="nav-ring absolute inset-0 rounded-[1.75rem] opacity-0 backdrop-blur-md" />
          <ul className="relative lg:flex lg:divide-x lg:divide-white/20">
            {navLinks.map(({ to, label }) => (
              <li key={to} data-item className="lg:flex lg:h-5 lg:items-center lg:px-0.5 lg:my-3 lg:first:pl-0 lg:last:pr-0">
                <NavLink to={to} onClick={close} className={`${linkClass} px-[0.8125rem]`} {...popHandlers}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div data-segment className="relative p-3 lg:h-14 lg:p-1.5">
          <span data-ring className="nav-ring absolute inset-0 rounded-[1.75rem] opacity-0 backdrop-blur-md" />
          <div data-item className="relative">
            <ContactLink onClick={close} />
          </div>
        </div>
      </nav>
    </div>
  )
}
