import { company } from '../data/company.js'

// `lines` are the [label, answer] pairs of a request. With an endpoint in company.js the
// request is posted there as JSON. Without one, the visitor's own email app opens with it
// written out, and they send it themselves. Returns which of the two happened, and throws
// when the endpoint does not accept it.
export async function sendEnquiry(subject, lines) {
  if (company.enquiryEndpoint) {
    const response = await fetch(company.enquiryEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ subject, ...Object.fromEntries(lines) }),
    })
    if (!response.ok) throw new Error(`The enquiry was not accepted: ${response.status}`)
    return 'sent'
  }
  const body = lines.map(([label, answer]) => `${label}: ${answer}`).join('\r\n')
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return 'email'
}
