import { Link } from 'react-router'
import { company, navLinks } from '../../data/company.js'
import Logo from '../Logo.jsx'

const year = new Date().getFullYear()
const linkClass = 'inline-block py-1.5 decoration-casper underline-offset-4 hover:underline'

export default function Footer() {
  return (
    <footer className="m-2 rounded-3xl bg-ink px-5 pt-16 pb-10 text-white sm:px-8 lg:m-3 lg:px-12 lg:pt-24">
      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-lg text-casper">
            We design and build homes, and stay with them until the keys are yours.
          </p>
        </div>
        <ul>
          {[...navLinks, { to: '/contact', label: 'Contact Us' }].map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <address className="not-italic">
          <a href={`tel:${company.phone.replaceAll(' ', '')}`} className={linkClass}>
            {company.phone}
          </a>
          <br />
          <a href={`mailto:${company.email}`} className={linkClass}>
            {company.email}
          </a>
          <p className="py-1.5 text-casper">{company.address}</p>
          <p className="py-1.5 text-casper">{company.hours}</p>
          {[
            ...(company.whatsapp ? [{ label: 'WhatsApp', url: `https://wa.me/${company.whatsapp}` }] : []),
            ...company.social,
          ].map(({ label, url }) => (
            <a key={url} href={url} className={`${linkClass} mr-5`}>
              {label}
            </a>
          ))}
        </address>
      </div>
      <div className="mt-16 flex flex-col gap-2 text-sm text-casper md:flex-row md:justify-between md:gap-10">
        <p>
          © {year} {company.name}. {company.registration}.
        </p>
        <p>Projects, prices, figures and quotes on this site are sample content.</p>
      </div>
    </footer>
  )
}
