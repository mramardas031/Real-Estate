import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import ArrowLink from '../components/ArrowLink.jsx'
import Choice from '../components/Choice.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { sendEnquiry } from '../components/sendEnquiry.js'
import { useContactMotion } from '../components/useContactMotion.js'
import { useReveal } from '../components/useReveal.js'
import { company } from '../data/company.js'
import { photoOf, projects, statusText } from '../data/projects.js'
import { visitDays, visitTimes } from '../data/visit.js'

const reasons = [
  { value: 'visit', label: 'Visit a site' },
  { value: 'question', label: 'Ask a question' },
]
const times = visitTimes.map((time) => ({ ...time, label: `${time.name}, ${time.hours}` }))

const fieldClass =
  'mt-2 block w-full rounded-2xl border border-white/45 bg-ink/40 px-4 text-lg text-white transition-colors outline-none hover:border-white/70 focus:border-white focus:ring-1 focus:ring-white aria-invalid:border-[#ffb4a2]'

function Field({ label, name, hint, error, as: Tag = 'input', className = 'h-14', ...props }) {
  const id = `contact-${name}`
  return (
    <div data-rise>
      <label htmlFor={id} className="text-mist">
        {label}
        {hint && <span className="text-casper"> ({hint})</span>}
      </label>
      <Tag
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldClass} ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[#ffb4a2]">
          {error}
        </p>
      )}
    </div>
  )
}

function check({ name, phone, email, message }, visiting) {
  const errors = {}
  if (!name) errors.name = 'Enter your name.'
  if (phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number with at least 10 digits.'
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter an email address like name@example.com.'
  if (!visiting && !message) errors.message = 'Write your question.'
  return errors
}

const phoneLink = (
  <a href={`tel:${company.phone.replaceAll(' ', '')}`} className="underline underline-offset-4">
    {company.phone}
  </a>
)

const outcomes = {
  sent: <>Your request is with us. We’ll call you to confirm. If it is urgent, call {phoneLink}.</>,
  email: (
    <>
      Your email app should now be open with the request written out. Press send there to reach us. If nothing opened, write
      to {company.email} or call {phoneLink}.
    </>
  ),
  failed: <>Your request was not sent. Please try again, or call {phoneLink}.</>,
}

// A link can fill in the project and the day, as
// /contact?project=the-sail&day=2027-01-02. A day that has passed is replaced.
export default function Contact() {
  const root = useRef(null)
  const [params] = useSearchParams()
  const [days] = useState(() => visitDays())
  const [reason, setReason] = useState(params.get('for') === 'question' ? 'question' : 'visit')
  const [slug, setSlug] = useState(() => {
    const asked = params.get('project')
    return projects.some((project) => project.slug === asked) ? asked : ''
  })
  const [day, setDay] = useState(
    () => (days.find(({ value }) => value === params.get('day')) ?? days.find(({ saturday }) => saturday) ?? days[0]).value,
  )
  const [time, setTime] = useState(times[0].value)
  const [errors, setErrors] = useState({})
  const [outcome, setOutcome] = useState('')
  useReveal(root)

  const visiting = reason === 'visit'
  const project = projects.find((entry) => entry.slug === slug)
  const photo = project ? photoOf(project) : { image: '/images/evening/villa-lit.webp', alt: 'A villa at night with every window lit' }
  const beforeReason = useContactMotion(root, { visiting, image: photo.image })

  function chooseReason(next) {
    beforeReason()
    setReason(next)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (outcome === 'sending') return
    const form = event.currentTarget
    const answers = Object.fromEntries(
      ['name', 'phone', 'email', 'message'].map((name) => [name, form.elements[name].value.trim()]),
    )
    const found = check(answers, visiting)
    setErrors(found)
    setOutcome('')
    const [first] = Object.keys(found)
    if (first) {
      form.elements[first].focus()
      return
    }

    const home = project?.name ?? 'Not decided yet'
    const lines = [
      ['Project', home],
      ...(visiting
        ? [
            ['Day', `${days.find(({ value }) => value === day).label} (${day})`],
            ['Time', times.find(({ value }) => value === time).label],
          ]
        : []),
      ['Name', answers.name],
      ['Phone', answers.phone],
      ['Email', answers.email],
      ['Message', answers.message],
    ].filter(([, answer]) => answer)

    setOutcome('sending')
    try {
      setOutcome(await sendEnquiry(visiting ? `Site visit: ${home}` : `Question: ${home}`, lines))
    } catch {
      setOutcome('failed')
    }
  }

  return (
    <div ref={root} className="p-2 pb-0 lg:p-3 lg:pb-0">
      <title>Contact | Legacy Residences</title>
      <section className="grid gap-x-12 gap-y-10 rounded-3xl bg-ink px-3 pt-32 pb-3 text-white sm:px-5 sm:pb-5 lg:grid-cols-[5fr_6fr] lg:pt-5 lg:pr-5 lg:pl-12 xl:gap-x-20">
        <div className="flex flex-col px-2 sm:px-3 lg:px-0 lg:pt-28 lg:pb-7">
          <PageTitle>Come and see it.</PageTitle>
          <p data-rise className="mt-5 max-w-md text-lg text-pretty text-mist">
            Tell us which home and which day. We’ll call to confirm before you set out.
          </p>
          <figure data-rise className="relative mt-10 hidden min-h-64 flex-1 overflow-hidden rounded-2xl bg-cover bg-center lg:block">
            <img
              key={photo.image}
              src={photo.image}
              alt={photo.alt}
              data-photo
              className="absolute inset-0 size-full object-cover"
            />
            {project && (
              <figcaption className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-sm">
                {project.name}, {project.location}. {statusText(project)}
              </figcaption>
            )}
          </figure>
          <address data-rise className="mt-8 grid gap-x-8 gap-y-1 text-lg not-italic sm:grid-cols-2">
            {phoneLink}
            <a href={`mailto:${company.email}`} className="underline underline-offset-4">
              {company.email}
            </a>
            <span className="text-mist">{company.address}</span>
            <span className="text-mist">{company.hours}</span>
          </address>
        </div>

        <form noValidate onSubmit={handleSubmit} aria-label="Contact" className="flex flex-col gap-7 rounded-2xl bg-coal p-4 pt-6 sm:p-8 lg:pt-16">
          <Choice
            legend="I would like to"
            name="reason"
            options={reasons}
            value={reason}
            onChange={chooseReason}
            outlined
            hover
            className="grid grid-cols-2 gap-1"
            optionClassName="grid min-h-14 place-items-center text-center font-medium sm:text-lg"
          >
            {({ label }) => label}
          </Choice>

          <Field
            as="select"
            label="Project"
            name="project"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className="select-arrow h-14 cursor-pointer appearance-none pr-12 [&>option]:bg-coal"
          >
            <option value="">Not decided yet</option>
            {projects.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}, {entry.location}
              </option>
            ))}
          </Field>

          <div data-visit className="grid gap-7">
            <Choice
              legend="Day"
              name="day"
              options={days}
              value={day}
              onChange={setDay}
              outlined
              hover
              className="grid grid-cols-7 gap-1"
              optionClassName="flex flex-col justify-center py-3 text-center"
            >
              {({ weekday, day: number, month }) => (
                <>
                  <span className="choice-quiet block text-sm leading-tight">{weekday}</span>
                  <span className="my-1 block text-2xl leading-none font-medium tabular-nums">{number}</span>
                  <span className="choice-quiet block text-sm leading-tight">{month}</span>
                </>
              )}
            </Choice>
            <Choice
              legend="Time"
              name="time"
              options={times}
              value={time}
              onChange={setTime}
              outlined
              hover
              className="grid grid-cols-3 gap-1"
              optionClassName="py-3 text-center"
            >
              {({ name, hours }) => (
                <>
                  <span className="block text-sm font-medium sm:text-base">{name}</span>
                  <span className="choice-quiet block text-sm">{hours}</span>
                </>
              )}
            </Choice>
          </div>

          <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2">
            <Field label="Name" name="name" autoComplete="name" error={errors.name} required />
            <Field label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} required />
          </div>
          <Field label="Email" hint="optional" name="email" type="email" autoComplete="email" error={errors.email} />
          <Field
            as="textarea"
            label={visiting ? 'Anything we should know' : 'Your question'}
            hint={visiting ? 'optional' : undefined}
            name="message"
            rows={3}
            className="py-3"
            error={errors.message}
            required={!visiting}
          />

          <div data-rise>
            <ArrowLink type="submit" variant="fade" aria-disabled={outcome === 'sending'}>
              {visiting ? 'Request This Visit' : 'Send Question'}
            </ArrowLink>
            <p role="status" className="mt-4 max-w-lg text-lg empty:hidden">
              {outcome === 'sending' ? 'Sending…' : outcomes[outcome]}
            </p>
          </div>
        </form>
      </section>
    </div>
  )
}
