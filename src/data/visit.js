// The line above the button in the last section of the home page. It is the company's own
// words, not a customer quote, so it carries no name.
export const visitLine = 'Come by in the evening, when the lights are on.'

// The days offered for a site visit on the contact page: this many, starting tomorrow.
export const daysOffered = 7

const pad = (n) => String(n).padStart(2, '0')
const format = (options) => new Intl.DateTimeFormat('en-IN', options)
const weekday = format({ weekday: 'short' })
const month = format({ month: 'short' })
const full = format({ weekday: 'long', day: 'numeric', month: 'long' })

// In the visitor's own time zone, so "tomorrow" is their tomorrow.
export function visitDays(today = new Date()) {
  return Array.from({ length: daysOffered }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1 + i)
    return {
      value: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
      weekday: weekday.format(date),
      day: date.getDate(),
      month: month.format(date),
      label: full.format(date),
      saturday: date.getDay() === 6,
    }
  })
}

// Parts of the day for a visit. They follow the opening hours in company.js.
export const visitTimes = [
  { value: 'morning', name: 'Morning', hours: '10 to 1' },
  { value: 'afternoon', name: 'Afternoon', hours: '1 to 4' },
  { value: 'evening', name: 'Evening', hours: '4 to 6' },
]
