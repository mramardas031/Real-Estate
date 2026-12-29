import { useId, useState } from 'react'
import { area, homesOf, priceNote, rupees } from '../data/projects.js'
import Choice from './Choice.jsx'
import { Heading, Panel } from './Panel.jsx'
import RollingNumber from './RollingNumber.jsx'

const whole = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const short = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
const inCrores = (amount) => `₹${short.format(amount / 1e7)} Cr`

// The usual formula for a loan repaid in equal monthly parts.
function monthlyPayment(loan, yearlyRate, years) {
  const rate = yearlyRate / 1200
  const growth = (1 + rate) ** (years * 12)
  return (loan * rate * growth) / (growth - 1)
}

function Slider({ label, value, shown, onChange, ...range }) {
  const id = useId()
  return (
    <div data-rise>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-mist">
          {label}
        </label>
        <output htmlFor={id} className="text-lg font-medium tabular-nums">
          {shown}
        </output>
      </div>
      <input
        id={id}
        type="range"
        value={value}
        aria-valuetext={shown}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 h-10 w-full cursor-pointer accent-white"
        {...range}
      />
    </div>
  )
}

// What a home costs, and what a loan for it would cost each month. The starting rate and
// term are only examples for the visitor to change.
export default function HomePrices({ project }) {
  const homes = homesOf(project)
  const [size, setSize] = useState(homes[0].size)
  const [share, setShare] = useState(25)
  const [rate, setRate] = useState(8.5)
  const [years, setYears] = useState(20)

  const home = homes.find((option) => option.size === size)
  const price = rupees(home.price)
  const own = (price * share) / 100

  return (
    <Panel tone="coal" aria-labelledby="prices" className="grid gap-x-16 gap-y-12 bg-ink! lg:grid-cols-2">
      <div className="flex flex-col">
        <Heading id="prices" data-title className="font-bold!">
          {project.homes ? 'Homes and prices' : 'The price'}
        </Heading>
        {project.homes && (
          <div className="mt-8">
            <Choice
              legend="Home size"
              name="size"
              options={homes.map((option) => ({ value: option.size, label: option.size }))}
              value={size}
              onChange={setSize}
              hover
              bare
              className="flex flex-wrap gap-1"
              optionClassName="grid min-h-12 place-items-center px-6 text-lg font-medium"
            >
              {({ label }) => label}
            </Choice>
          </div>
        )}
        <div data-rise aria-live="polite" className="mt-10 lg:mt-auto lg:pt-16">
          <p className="text-6xl leading-none font-bold tracking-tight tabular-nums lg:text-8xl">
            <RollingNumber>{home.price}</RollingNumber>
          </p>
          <p className="mt-4 text-lg font-light text-mist">
            {home.size}, {area(home.carpetArea)} carpet area
          </p>
        </div>
        <p data-rise className="mt-1 text-[0.9375rem] text-casper">
          {priceNote}
        </p>
      </div>

      <div className="rounded-2xl bg-coal p-5 sm:p-8">
        <h3 data-rise className="text-xl font-semibold">
          With a home loan
        </h3>
        <div className="mt-6 grid gap-4">
          <Slider
            label="You pay first"
            value={share}
            shown={`${share}%, ${inCrores(own)}`}
            onChange={setShare}
            min={20}
            max={80}
            step={5}
          />
          <Slider
            label="Interest each year"
            value={rate}
            shown={`${rate}%`}
            onChange={setRate}
            min={6}
            max={14}
            step={0.25}
          />
          <Slider
            label="Paid back over"
            value={years}
            shown={`${years} years`}
            onChange={setYears}
            min={5}
            max={30}
            step={1}
          />
        </div>
        <div data-rise className="mt-6 rounded-2xl bg-white px-5 py-5 text-ink sm:px-6">
          <p>About each month</p>
          <p className="mt-1 text-3xl leading-tight font-medium tracking-tight tabular-nums sm:text-4xl">
            <RollingNumber>{whole.format(monthlyPayment(price - own, rate, years))}</RollingNumber>
          </p>
          <p className="mt-1">for a loan of {inCrores(price - own)}</p>
        </div>
        <p data-rise className="mt-4 text-[0.9375rem] text-casper">
          An estimate only. Your bank decides the rate, the term and how much it lends.
        </p>
      </div>
    </Panel>
  )
}
