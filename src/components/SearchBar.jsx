import { useNavigate } from 'react-router'
import { filterOptions } from '../data/projects.js'
import { useScrolled } from '../hooks.js'
import { SearchIcon } from './icons.jsx'
import MeltShapes from './MeltShapes.jsx'
import { popGlass, popHandlers, usePopOut } from './usePopOut.js'

function Field({ name, label }) {
  return (
    <div data-item className="lg:min-w-0 lg:flex-1">
      <label
        {...popHandlers}
        className={`${popGlass} block cursor-pointer rounded-full px-[0.8125rem] py-0.5 text-white transition-colors focus-within:bg-casper/35 lg:h-11 lg:py-0`}
      >
        <span className="block text-xs leading-4 opacity-80">{label}</span>
        <select
          name={name}
          className="block h-5.5 w-full cursor-pointer appearance-none truncate bg-transparent text-base leading-5.5 font-semibold outline-none [&>option]:bg-coal [&>option]:text-white"
        >
          <option value="">Any</option>
          {filterOptions[name].map((option) => (
            <option key={option} value={option.toLowerCase()}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

const segmentClass = 'relative p-3 lg:flex lg:h-14 lg:w-[min(21rem,calc(50vw-16.5rem))] lg:items-center lg:gap-1 lg:p-1.5'

// A round search button in the middle of the header (beside the menu button on
// phones). The filters pop out on both sides of it, or below it on narrow
// screens. It leaves as soon as the page scrolls down.
export default function SearchBar() {
  const navigate = useNavigate()
  const hidden = useScrolled()
  const { open, setOpen, layer, rootProps, buttonProps } = usePopOut()

  if (hidden && open) setOpen(false)

  function handleSubmit(event) {
    event.preventDefault()
    const filters = [...new FormData(event.currentTarget)].filter(([, value]) => value)
    navigate({ pathname: '/projects', search: new URLSearchParams(filters).toString() })
  }

  return (
    <search
      inert={hidden}
      className={`fixed top-5 right-22 z-30 transition-[opacity,translate,visibility] duration-300 md:right-1/2 md:translate-x-1/2 lg:top-7 ${
        hidden ? 'invisible -translate-y-4 opacity-0' : ''
      }`}
    >
      <div data-hero="search">
        <div {...rootProps} data-open={open} className="relative size-14">
          <MeltShapes
            id="search-melt"
            layer={layer}
            className="-right-21 w-[24rem] md:right-1/2 md:w-[28rem] md:translate-x-1/2 lg:w-[58rem]"
            homeClassName="right-21 md:right-[calc(50%-1.75rem)]"
          />

          <button
            {...buttonProps}
            data-segment
            aria-label="Search projects"
            aria-controls="site-search"
            className={`nav-ring relative grid size-14 cursor-pointer place-items-center rounded-full transition-colors duration-300 ${
              open ? 'text-casper' : 'text-white'
            }`}
          >
            <span data-icon>
              <SearchIcon />
            </span>
          </button>

          {/* On wide screens the form has no box of its own: its two halves
              stand left and right of the button. The padding keeps the pointer
              inside while it crosses a joint. */}
          <form
            id="site-search"
            data-panel
            inert={!open}
            onSubmit={handleSubmit}
            className="invisible absolute top-full -right-16 flex w-72 flex-col gap-3 pt-3 md:right-1/2 md:translate-x-1/2 lg:contents"
          >
            <div className="lg:absolute lg:top-0 lg:right-full lg:pr-3">
              <div data-segment className={segmentClass}>
                <span data-ring className="nav-ring absolute inset-0 rounded-[1.75rem] opacity-0 backdrop-blur-md" />
                <Field name="location" label="Location" />
                <span className="relative hidden h-5 w-px bg-white/20 lg:block" data-ring />
                <Field name="type" label="Type" />
              </div>
            </div>
            <div className="lg:absolute lg:top-0 lg:left-full lg:pl-3">
              <div data-segment className={segmentClass}>
                <span data-ring className="nav-ring absolute inset-0 rounded-[1.75rem] opacity-0 backdrop-blur-md" />
                <Field name="status" label="Status" />
                <div data-item className="mt-2 lg:mt-0 lg:flex-1">
                  <button
                    {...popHandlers}
                    type="submit"
                    className={`${popGlass} h-11 w-full cursor-pointer rounded-full bg-casper font-semibold text-ink transition-colors`}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </search>
  )
}
