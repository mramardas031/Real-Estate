const tones = {
  casper: 'on-light bg-casper text-ink',
  cool: 'on-light bg-cool text-ink',
  white: 'on-light bg-white text-ink',
  coal: 'bg-coal text-white',
  glass: 'bg-ink text-white', // for a panel that lays see-through black over a photo
  dove: 'bg-dove text-white',
}

// The page is a stack of colour panels with the same frame as the hero.
export function Panel({ as: Tag = 'section', tone, className = '', children, ...props }) {
  return (
    <Tag className={`rounded-3xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20 ${tones[tone]} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

// Section headings share the hero's type.
export function Heading({ className = '', ...props }) {
  return (
    <h2
      className={`text-3xl leading-[1.2] font-normal tracking-tight lg:text-4xl xl:text-[2.75rem] ${className}`}
      {...props}
    />
  )
}
