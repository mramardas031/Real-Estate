import { Link } from 'react-router'
import { ArrowIcon } from './icons.jsx'

export default function ArrowLink({ to, children, variant = 'solid', className = '' }) {
  const solid = variant === 'solid'
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-4 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold whitespace-nowrap transition-colors ${
        solid
          ? 'bg-white text-ink hover:bg-stone'
          : 'border border-white/40 text-white hover:border-white hover:bg-white/10'
      } ${className}`}
    >
      {children}
      <span className={`grid size-10 place-items-center rounded-full ${solid ? 'bg-ink text-white' : 'bg-white/15'}`}>
        <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
