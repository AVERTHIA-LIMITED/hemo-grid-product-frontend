<script setup lang="ts">
import {
  ORGANISATION_TYPES,
  toPartnerRequest,
  validatePartnerRequest,
  type OrganisationType,
  type PartnerRequest,
  type PartnerRequestErrors,
} from '#shared/utils/partner'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const organisationTypes = (Object.keys(ORGANISATION_TYPES) as OrganisationType[])
  .map(value => ({ value, label: ORGANISATION_TYPES[value] }))

const form = reactive<PartnerRequest>({
  organisationType: '',
  organisation: '',
  name: '',
  role: '',
  email: '',
  phone: '',
  location: '',
  message: '',
  consent: false,
})
const website = ref('') // Hidden from people. Bots fill it in, and the server ignores them.
const errors = ref<PartnerRequestErrors>({})
const status = ref<Status>('idle')

const formEl = useTemplateRef<HTMLFormElement>('formEl')
const successTitle = useTemplateRef<HTMLElement>('successTitle')
const consentErrorId = useId()

// Move focus to the confirmation when it appears, so screen readers announce it.
watch(successTitle, title => title?.focus())

// A field's error disappears as soon as the field is edited.
watch(() => ({ ...form }), (now, before) => {
  for (const field of Object.keys(now) as (keyof PartnerRequest)[]) {
    if (now[field] !== before[field]) errors.value[field] = undefined
  }
})

async function submit() {
  const request = toPartnerRequest({ ...form })
  errors.value = validatePartnerRequest(request)
  if (Object.keys(errors.value).length > 0) return focusFirstError()

  status.value = 'sending'
  try {
    await $fetch('/api/partner', { method: 'POST', body: { ...request, website: website.value } })
    status.value = 'sent'
  }
  catch (error) {
    // The server re-checks every field. If it disagrees, show its messages next to the fields.
    const fieldErrors = (error as { data?: { data?: { errors?: PartnerRequestErrors } } }).data?.data?.errors
    if (fieldErrors) {
      errors.value = fieldErrors
      status.value = 'idle'
      focusFirstError()
    }
    else {
      status.value = 'failed'
    }
  }
}

async function focusFirstError() {
  await nextTick()
  formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
</script>

<template>
  <div class="rounded-media border border-line bg-surface-raised p-5 sm:p-8">
    <Transition
      mode="out-in"
      enter-active-class="transition duration-500 ease-emphasis"
      enter-from-class="translate-y-2 opacity-0"
      leave-active-class="transition duration-200"
      leave-to-class="opacity-0"
    >
      <!-- Sent -->
      <div v-if="status === 'sent'" class="flex flex-col items-center py-12 text-center sm:py-20">
        <span class="grid size-14 place-items-center rounded-full bg-grid-soft text-grid motion-safe:animate-grow">
          <Icon name="hugeicons:tick-02" class="size-7" />
        </span>
        <h2 ref="successTitle" tabindex="-1" class="mt-6 text-section focus:outline-none">
          Request sent
        </h2>
        <p class="mt-3 max-w-sm text-body text-ink-muted">
          Thank you. We'll be in touch at <span class="text-ink">{{ form.email }}</span>.
        </p>
        <UiButton to="/" variant="secondary" class="mt-8">
          Back to home
        </UiButton>
      </div>

      <!-- Filling in, sending or failed -->
      <form v-else ref="formEl" class="relative" novalidate @submit.prevent="submit">
        <h2 class="text-h2 font-normal">
          Tell us about your organisation
        </h2>

        <div class="mt-8 space-y-6">
          <UiChoiceGroup
            v-model="form.organisationType"
            legend="Organisation type"
            :options="organisationTypes"
            :error="errors.organisationType"
          />

          <UiField v-slot="control" label="Organisation name" :error="errors.organisation">
            <UiInput v-model="form.organisation" v-bind="control" name="organisation" autocomplete="organization" />
          </UiField>

          <div class="grid gap-6 sm:grid-cols-2">
            <UiField v-slot="control" label="Your name" :error="errors.name">
              <UiInput v-model="form.name" v-bind="control" name="name" autocomplete="name" />
            </UiField>
            <UiField v-slot="control" label="Role" :error="errors.role">
              <UiInput v-model="form.role" v-bind="control" name="role" autocomplete="organization-title" placeholder="e.g. Lab manager" />
            </UiField>
          </div>

          <div class="grid gap-6 sm:grid-cols-2">
            <UiField v-slot="control" label="Work email" :error="errors.email">
              <UiInput v-model="form.email" v-bind="control" type="email" name="email" autocomplete="email" />
            </UiField>
            <UiField v-slot="control" label="Phone" :error="errors.phone">
              <UiInput v-model="form.phone" v-bind="control" type="tel" name="phone" autocomplete="tel" />
            </UiField>
          </div>

          <UiField v-slot="control" label="City and state" :error="errors.location">
            <UiInput v-model="form.location" v-bind="control" name="location" autocomplete="address-level2" placeholder="e.g. Ikeja, Lagos" />
          </UiField>

          <UiField
            v-slot="control"
            label="Message"
            optional
            hint="Please don't include any patient details."
            :error="errors.message"
          >
            <UiTextarea v-model="form.message" v-bind="control" name="message" />
          </UiField>

          <div>
            <label class="flex cursor-pointer items-start gap-3 text-body-sm text-ink-muted">
              <input
                v-model="form.consent"
                type="checkbox"
                name="consent"
                :aria-invalid="errors.consent ? 'true' : undefined"
                :aria-describedby="errors.consent ? consentErrorId : undefined"
                class="mt-0.5 size-5 shrink-0 cursor-pointer accent-grid"
              >
              <span>
                I agree that Hemogrid may store these details and contact me about the pilot, as described in the
                <NuxtLink to="/privacy" class="text-grid underline underline-offset-2 hover:text-ink">privacy policy</NuxtLink>.
                I can withdraw my consent at any time.
              </span>
            </label>
            <UiFieldError v-if="errors.consent" :id="consentErrorId">
              {{ errors.consent }}
            </UiFieldError>
          </div>
        </div>

        <div class="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
          <label>Website <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off"></label>
        </div>

        <p v-if="status === 'failed'" role="alert" class="mt-8 flex gap-3 rounded-md bg-hemo-soft p-4 text-body-sm text-hemo-strong">
          <Icon name="hugeicons:alert-circle" class="size-5 shrink-0" />
          Your request wasn't sent. Check your connection and try again.
        </p>

        <UiButton type="submit" arrow :loading="status === 'sending'" class="mt-8 w-full sm:w-auto">
          Send request
        </UiButton>
      </form>
    </Transition>
  </div>
</template>
