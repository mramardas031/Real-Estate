import { Link } from 'react-router'
import { ArrowIcon } from './icons.jsx'
import { useButtonMotion } from './useButtonMotion.js'

const sizes = {
  small: { text: 'text-sm', pill: 'gap-3 py-1 pr-4 pl-1', icon: 'size-8' },
  normal: { text: 'text-sm', pill: 'gap-4 py-1.5 pr-6 pl-1.5', icon: 'size-10' },
  large: { text: 'text-base', pill: 'gap-4 py-2 pr-8 pl-2', icon: 'size-12' },
}

const variants = {
  solid: { pill: 'bg-white text-ink', fill: 'bg-casper', icon: 'bg-ink text-white' },
  outline: { pill: 'border border-white/40 text-white', fill: 'bg-casper', icon: 'bg-white text-ink' },
  // See-through, then all white with black words. `clear` is for dark panels, `clearInk` for light ones.
  clear: {
    pill: 'border border-white/50 text-white',
    fill: 'bg-white',
    icon: 'bg-white text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white group-focus-visible:bg-ink group-focus-visible:text-white',
  },
  clearInk: { pill: 'border border-ink/50 text-ink', fill: 'bg-white', icon: 'bg-ink text-white' },
  // The other way round: all white, then see-through with white words as the arrow crosses.
  fade: {
    pill: 'border border-white bg-white text-ink',
    fill: 'bg-transparent',
    icon: 'bg-ink text-white transition-colors duration-300 group-hover:bg-white group-hover:text-ink group-focus-visible:bg-white group-focus-visible:text-ink',
  },
  dark: { pill: 'bg-ink text-white', fill: 'bg-white', icon: 'bg-casper text-ink' },
}

// A link, or a button when it has no `to`. With `glass` it turns into see-through blue on
// hover and draws in a little.
export default function ArrowLink({ to, children, variant = 'solid', glass = false, size = 'normal', className = '', ...props }) {
  const { pill, fill, icon } = variants[variant]
  const motionProps = useButtonMotion()
  const measure = sizes[size]
  const Tag = to ? Link : 'button'

  return (
    <Tag
      to={to}
      {...props}
      {...motionProps}
      className={`group inline-flex cursor-pointer touch-manipulation rounded-full font-semibold whitespace-nowrap ${measure.text} ${className}`}
    >
      <span
        data-pill
        data-glass={glass || variant === 'fade' || undefined}
        className={`relative isolate inline-flex items-center overflow-hidden rounded-full ${measure.pill} ${glass ? 'backdrop-blur-md' : ''} ${pill}`}
      >
        <span
          data-fill
          className={`absolute left-1.5 -z-10 size-10 rounded-full ${glass ? 'bg-casper/35' : fill}`}
          style={{ transform: 'scale(0)' }}
        />
        {/* The circle is above the label, so it wipes across the words as it slides. */}
        <span data-slide="icon" className={`relative z-10 grid ${measure.icon} place-items-center rounded-full ${icon}`}>
          <ArrowIcon className="size-4" />
        </span>
        <span data-slide="label">{children}</span>
      </span>
    </Tag>
  )
}
