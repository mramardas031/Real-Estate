import { useNavigate } from 'react-router'
import { filterOptions } from '../data/projects.js'
import { useScrolled } from '../hooks.js'
import { SearchIcon } from './icons.jsx'

const fields = [
  { name: 'location', label: 'Location', any: 'Any' },
  { name: 'type', label: 'Type', any: 'Any' },
  { name: 'status', label: 'Status', any: 'Any' },
]

// Floats in the middle of the header (below it on phones) and leaves as soon as the page scrolls down.
export default function SearchBar() {
  const navigate = useNavigate()
  const hidden = useScrolled()

  function handleSubmit(event) {
    event.preventDefault()
    const filters = [...new FormData(event.currentTarget)].filter(([, value]) => value)
    navigate({ pathname: '/projects', search: new URLSearchParams(filters).toString() })
  }

  return (
    <search
      inert={hidden}
      className={`fixed inset-x-4 top-24 z-30 mx-auto transition-[opacity,translate,visibility] duration-300 md:top-11 md:max-w-[calc(100%-22rem)] lg:top-13 lg:max-w-[min(42rem,calc(100%-27rem))] ${
        hidden ? 'invisible -translate-y-4 opacity-0 md:-translate-y-full' : 'md:-translate-y-1/2'
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className="flex items-center rounded-full border border-white/30 bg-ink/60 p-1.5 text-white md:p-1 backdrop-blur-lg"
      >
        {fields.map(({ name, label, any }) => (
          <label
            key={name}
            className="min-w-0 flex-1 cursor-pointer rounded-full px-3 py-1 transition-colors focus-within:bg-white/15 hover:bg-white/10 sm:px-5"
          >
            <span className="block text-xs text-stone">{label}</span>
            <select
              name={name}
              className="w-full cursor-pointer appearance-none truncate bg-transparent text-sm font-semibold outline-none sm:text-base [&>option]:bg-panel"
            >
              <option value="">{any}</option>
              {filterOptions[name].map((option) => (
                <option key={option} value={option.toLowerCase()}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button
          type="submit"
          className="flex h-12 min-w-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-lamp font-semibold text-ink transition-colors hover:bg-white lg:px-6"
        >
          <SearchIcon />
          <span className="sr-only lg:not-sr-only">Search</span>
        </button>
      </form>
    </search>
  )
}
