import { projects } from '../data/projects.js'
import { testimonials } from '../data/testimonials.js'

const [first, second] = testimonials
const home = projects.find(({ name }) => name === first.project)

function Quote({ quote, name, project, className }) {
  return (
    <figure>
      <blockquote className={`text-pretty ${className}`}>“{quote}”</blockquote>
      <figcaption className="mt-6 text-casper">
        <span className="text-white">{name}</span>, {project}
      </figcaption>
    </figure>
  )
}

// Set straight on the page instead of in a panel, as a pause between two pictures.
export default function Buyers() {
  return (
    <section
      aria-labelledby="buyers"
      className="grid gap-12 px-5 py-20 text-white sm:px-8 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:px-12 lg:py-32"
    >
      <img
        src={home.image}
        alt={home.alt}
        loading="lazy"
        decoding="async"
        className="aspect-4/3 w-full rounded-2xl object-cover lg:aspect-4/5"
      />
      <div className="flex flex-col justify-between gap-14">
        <h2 id="buyers" className="text-xl text-mist">
          From our buyers
        </h2>
        <Quote
          {...first}
          className="text-[1.75rem] leading-[1.3] font-light tracking-tight md:text-4xl md:leading-[1.3] xl:text-[2.75rem] xl:leading-[1.3]"
        />
        <div className="border-t border-white/15 pt-10 lg:ml-auto lg:w-3/5">
          <Quote {...second} className="text-lg leading-relaxed text-mist" />
        </div>
      </div>
    </section>
  )
}
