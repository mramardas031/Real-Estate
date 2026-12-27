import { Link } from 'react-router'
import { ArrowIcon } from './icons.jsx'
import { useButtonMotion } from './useButtonMotion.js'

const variants = {
  solid: { pill: 'bg-white text-ink', fill: 'bg-casper', icon: 'bg-ink text-white' },
  outline: { pill: 'border border-white/40 text-white', fill: 'bg-casper', icon: 'bg-white text-ink' },
  dark: { pill: 'bg-ink text-white', fill: 'bg-white', icon: 'bg-casper text-ink' },
}

export default function ArrowLink({ to, children, variant = 'solid', className = '', ...props }) {
  const { pill, fill, icon } = variants[variant]
  const motionProps = useButtonMotion()

  return (
    <Link
      to={to}
      {...props}
      {...motionProps}
      className={`inline-flex touch-manipulation rounded-full text-sm font-semibold whitespace-nowrap ${className}`}
    >
      <span
        data-pill
        className={`relative isolate inline-flex items-center gap-4 overflow-hidden rounded-full py-1.5 pr-6 pl-1.5 ${pill}`}
      >
        <span
          data-fill
          className={`absolute left-1.5 -z-10 size-10 rounded-full ${fill}`}
          style={{ transform: 'scale(0)' }}
        />
        {/* The circle is above the label, so it wipes across the words as it slides. */}
        <span data-slide="icon" className={`relative z-10 grid size-10 place-items-center rounded-full ${icon}`}>
          <ArrowIcon className="size-4" />
        </span>
        <span data-slide="label">{children}</span>
      </span>
    </Link>
  )
}
