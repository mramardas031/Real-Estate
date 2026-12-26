import { useNavigate } from 'react-router'
import { filterOptions } from '../data/projects.js'
import { useScrolled } from '../hooks.js'
import { SearchIcon } from './icons.jsx'

const fields = [
  { name: 'location', label: 'Location', any: 'Anywhere' },
  { name: 'type', label: 'Type', any: 'Any type' },
  { name: 'status', label: 'Status', any: 'Any stage' },
]

// Floats below the header and leaves as soon as the page scrolls down.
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
      className={`fixed inset-x-4 top-24 z-30 mx-auto max-w-3xl transition-[opacity,translate,visibility] duration-300 lg:top-28 ${
        hidden ? 'invisible -translate-y-4 opacity-0' : ''
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className="flex items-center rounded-full border border-white/30 bg-ink/60 p-1.5 text-white backdrop-blur-lg"
      >
        {fields.map(({ name, label, any }) => (
          <label
            key={name}
            className="min-w-0 flex-1 cursor-pointer rounded-full px-3 py-1 transition-colors focus-within:bg-white/15 hover:bg-white/10 sm:px-6"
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
          className="flex h-12 min-w-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-lamp font-semibold text-ink transition-colors hover:bg-white sm:px-6"
        >
          <SearchIcon />
          <span className="sr-only sm:not-sr-only">Search</span>
        </button>
      </form>
    </search>
  )
}
