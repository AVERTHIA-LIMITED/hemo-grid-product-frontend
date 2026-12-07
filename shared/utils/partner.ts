/**
 * The partner form's data and rules, shared by the form (instant feedback)
 * and the server route (the check that counts).
 */

export const ORGANISATION_TYPES = {
  'hospital': 'Hospital',
  'blood-bank': 'Licensed blood bank',
  'state-service': 'State blood service',
  'other': 'Other',
} as const

export type OrganisationType = keyof typeof ORGANISATION_TYPES

export interface PartnerRequest {
  organisationType: OrganisationType | ''
  organisation: string
  name: string
  role: string
  email: string
  phone: string
  location: string
  message: string
  consent: boolean
}

export type PartnerRequestErrors = Partial<Record<keyof PartnerRequest, string>>

const MAX_LENGTH = { organisation: 200, name: 120, role: 120, email: 254, phone: 20, location: 120, message: 2000 }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s()-]{7,20}$/

/** Builds a clean request from untrusted input: known fields only, trimmed, single-line where it should be. */
export function toPartnerRequest(input: Record<string, unknown>): PartnerRequest {
  const line = (value: unknown) => String(value ?? '').replace(/\s+/g, ' ').trim()
  const type = line(input.organisationType)

  return {
    organisationType: type in ORGANISATION_TYPES ? (type as OrganisationType) : '',
    organisation: line(input.organisation),
    name: line(input.name),
    role: line(input.role),
    email: line(input.email).toLowerCase(),
    phone: line(input.phone),
    location: line(input.location),
    message: String(input.message ?? '').trim(),
    consent: input.consent === true,
  }
}

/** Returns one message per invalid field. An empty object means the request is valid. */
export function validatePartnerRequest(request: PartnerRequest): PartnerRequestErrors {
  const errors: PartnerRequestErrors = {}

  if (!request.organisationType) errors.organisationType = 'Choose the type of organisation.'
  if (!request.organisation) errors.organisation = 'Enter your organisation\'s name.'
  if (!request.name) errors.name = 'Enter your name.'
  if (!request.role) errors.role = 'Enter your role.'

  if (!request.email) errors.email = 'Enter your work email.'
  else if (!EMAIL.test(request.email)) errors.email = 'Enter a valid email, like name@example.com.'

  if (!request.phone) errors.phone = 'Enter a phone number.'
  else if (!PHONE.test(request.phone)) errors.phone = 'Enter a valid phone number.'

  if (!request.location) errors.location = 'Enter your city and state.'
  if (!request.consent) errors.consent = 'Tick the box so we can contact you.'

  for (const [field, max] of Object.entries(MAX_LENGTH) as [keyof typeof MAX_LENGTH, number][]) {
    if (!errors[field] && request[field].length > max) {
      errors[field] = `Keep this under ${max.toLocaleString('en-GB')} characters.`
    }
  }

  return errors
}
