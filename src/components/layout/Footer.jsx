import { Link } from 'react-router'
import { company, navLinks } from '../../data/company.js'
import Logo from '../Logo.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[90rem] px-6 pt-16 pb-10 lg:px-12">
      <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-muted">We design and build homes, and stay with them until the keys are yours.</p>
        </div>
        <ul className="space-y-3">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="underline-offset-4 hover:text-white hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <address className="space-y-3 not-italic">
          <a href={`tel:${company.phone.replaceAll(' ', '')}`} className="block hover:text-white">
            {company.phone}
          </a>
          <a href={`mailto:${company.email}`} className="block hover:text-white">
            {company.email}
          </a>
          <p className="text-muted">{company.address}</p>
        </address>
      </div>
      <div className="mt-12 flex flex-col gap-2 text-sm text-muted md:flex-row md:justify-between md:gap-10">
        <p>
          © {year} {company.name}. {company.registration}.
        </p>
        <p>Projects, prices, figures and quotes on this site are sample content.</p>
      </div>
    </footer>
  )
}
