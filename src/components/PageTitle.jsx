// The name of a page, a step larger than the section headings below it.
export default function PageTitle({ className = '', ...props }) {
  return (
    <h1
      data-title
      className={`text-[clamp(2.5rem,10vw,4rem)] leading-[1.08] font-normal tracking-tight text-white lg:text-[clamp(3.5rem,5.4vw,6rem)] ${className}`}
      {...props}
    />
  )
}
