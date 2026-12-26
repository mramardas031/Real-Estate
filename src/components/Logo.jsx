// The mark is an "A" whose crossbar is a slab lifted clear of both legs.
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-white">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 fill-lamp lg:size-10" aria-hidden="true">
        <path d="M3 34 17 5h6L9 34z" />
        <path d="M20.5 14.5 24 7.2 37 34h-6.4z" />
        <path d="M15.5 25h9.2l2.4 5H13.1z" />
      </svg>
      <span className="font-display leading-none whitespace-nowrap">
        <span className="block text-xl tracking-[0.2em] lg:text-2xl">ALOFT</span>
        <span className="mt-1 block text-[0.625rem] tracking-[0.3em] lg:text-[0.6875rem]">RESIDENCE</span>
      </span>
    </span>
  )
}
