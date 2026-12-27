// The mark is an "L": a wall under a sloping roof, and a slab beside it. It is as
// tall as the two lines of the name, and both lines are the same width.
export default function Logo() {
  return (
    <span className="flex items-center gap-2 text-xl leading-none whitespace-nowrap text-white lg:text-[1.375rem] lg:leading-none">
      <svg viewBox="8 5 27 29" className="h-[1.4em] shrink-0 fill-casper" aria-hidden="true">
        <path d="M8 11.5 15.5 5v29H8z" />
        <path d="M18.5 27H35l-3.5 7h-13z" />
      </svg>
      <span>
        <span className="block leading-[0.8] font-bold tracking-[-0.03em]">LEGACY</span>
        <span className="mt-[0.4em] block text-[0.58em] leading-[0.8] font-medium tracking-[0.089em]">RESIDENCES</span>
      </span>
    </span>
  )
}
