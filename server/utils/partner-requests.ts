import { neon } from '@neondatabase/serverless'
import { Resend } from 'resend'
import { ORGANISATION_TYPES, type OrganisationType, type PartnerRequest } from '#shared/utils/partner'

/** True once the database and email keys are set (see .env.example). */
export function isPartnerFormConfigured() {
  const { databaseUrl, resendApiKey, partnerInbox, partnerEmailFrom } = useRuntimeConfig()
  return Boolean(databaseUrl && resendApiKey && partnerInbox && partnerEmailFrom)
}

/** Stores the request in Postgres. Throws on failure, so the visitor sees an error and can try again. */
export async function savePartnerRequest(request: PartnerRequest) {
  const sql = neon(useRuntimeConfig().databaseUrl)

  await sql`
    insert into partner_requests
      (organisation_type, organisation, name, role, email, phone, location, message, consented_at)
    values
      (${request.organisationType}, ${request.organisation}, ${request.name}, ${request.role},
       ${request.email}, ${request.phone}, ${request.location}, ${request.message}, now())
  `
}

/** Emails the team. Replying to the email goes straight to the person who sent the request. */
export async function emailPartnerRequest(request: PartnerRequest) {
  const { resendApiKey, partnerInbox, partnerEmailFrom } = useRuntimeConfig()
  const type = ORGANISATION_TYPES[request.organisationType as OrganisationType]

  const { error } = await new Resend(resendApiKey).emails.send({
    from: partnerEmailFrom,
    to: partnerInbox,
    replyTo: request.email,
    subject: `Partner request: ${request.organisation} (${type})`,
    text: [
      `Type: ${type}`,
      `Organisation: ${request.organisation}`,
      `Name: ${request.name}`,
      `Role: ${request.role}`,
      `Email: ${request.email}`,
      `Phone: ${request.phone}`,
      `City and state: ${request.location}`,
      '',
      'Message:',
      request.message || '(none)',
    ].join('\n'),
  })

  if (error) throw new Error(`Resend: ${error.message}`)
}
