import { Link } from 'react-router'

export default function ProjectCard({ project }) {
  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-sm text-white">{project.status}</span>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl text-white">
          <Link to={`/projects/${project.slug}`} className="underline-offset-8 group-hover:underline after:absolute after:inset-0">
            {project.name}
          </Link>
        </h3>
        <p className="whitespace-nowrap text-lamp">{project.price}</p>
      </div>
      <p className="mt-1.5 text-muted">
        {project.configurations}, {project.location}
      </p>
    </article>
  )
}
