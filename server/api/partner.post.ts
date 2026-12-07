import { toPartnerRequest, validatePartnerRequest } from '#shared/utils/partner'
import { emailPartnerRequest, isPartnerFormConfigured, savePartnerRequest } from '../utils/partner-requests'

/**
 * Receives the website's partner form. This only exists for the website:
 * the real onboarding will live in the product's Spring Boot backend.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown> | null>(event)

  // Bots fill in every field, including the hidden "website" one. Accept quietly and keep nothing.
  if (body?.website) return { ok: true }

  const request = toPartnerRequest(body ?? {})
  const errors = validatePartnerRequest(request)
  if (Object.keys(errors).length > 0) {
    throw createError({ statusCode: 422, statusMessage: 'Some fields need attention', data: { errors } })
  }

  if (!isPartnerFormConfigured()) {
    // Without keys, local development prints the request so the form can still be tested end to end.
    if (import.meta.dev) {
      console.info('[partner] Not saved (form not configured yet):', request)
      return { ok: true }
    }
    throw createError({ statusCode: 503, statusMessage: 'The partner form is not configured' })
  }

  await savePartnerRequest(request)

  // The request is stored, so a failed email must not make the visitor send it again.
  await emailPartnerRequest(request).catch(error => console.error('[partner] Email failed:', error))

  return { ok: true }
})
