import ArrowLink from '../components/ArrowLink.jsx'

export default function NotFound() {
  return (
    <section className="p-2 lg:p-3">
      <title>Page not found | Aloft Residence</title>
      <div className="relative isolate flex min-h-[calc(100svh-1.5rem)] flex-col justify-end overflow-hidden rounded-3xl border border-stone/50 p-6 pt-32 lg:p-12">
        <img src="/images/villa.webp" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/50" />
        <p className="text-[clamp(7rem,24vw,20rem)] leading-[0.8] font-extrabold tracking-tight text-white/90">404</p>
        <h1 className="mt-8 font-display text-4xl text-white lg:text-5xl">This page isn’t here.</h1>
        <p className="mt-4 max-w-md text-lg">It may still be under construction, or the link may be wrong.</p>
        <div className="mt-8">
          <ArrowLink to="/">Back to home</ArrowLink>
        </div>
      </div>
    </section>
  )
}
