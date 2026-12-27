// The days offered for a site visit on the home page: this many, starting tomorrow.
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
