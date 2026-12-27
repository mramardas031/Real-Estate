// The black shapes behind a pop-out bar. The filter melts neighbouring shapes
// together, which draws the joints between them.
export default function MeltShapes({ id, layer, className, homeClassName }) {
  return (
    <>
      <svg className="absolute size-0" aria-hidden="true">
        <filter id={id} colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
        </filter>
      </svg>
      <div
        ref={layer}
        aria-hidden="true"
        className={`pointer-events-none absolute -top-5 h-[32rem] ${className}`}
        style={{ filter: `url(#${id})` }}
      >
        <span data-home className={`absolute top-5 size-14 rounded-full bg-ink ${homeClassName}`} />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} data-shape className={`invisible absolute bg-ink ${i < 2 ? 'rounded-[1.75rem]' : ''}`} />
        ))}
      </div>
    </>
  )
}
