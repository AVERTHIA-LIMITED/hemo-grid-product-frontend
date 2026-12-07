<script setup lang="ts">
definePageMeta({ layout: 'marketing' })

usePageSeo({
  title: 'Partner with Hemogrid: join the Lagos pilot',
  description:
    'Hospitals and licensed blood banks in Lagos can join the Hemogrid pilot. Free during the pilot, with onboarding support from our team.',
})
</script>

<template>
  <div>
    <div class="p-2 sm:p-4">
      <section aria-labelledby="partner-title" class="rounded-panel bg-grid-soft pt-32 pb-12 lg:pt-40 lg:pb-20">
        <UiContainer>
          <!--
            Mobile: intro, form, next steps. Desktop: intro and next steps on the left, form on the right.
            The second row takes the form's extra height, so the next steps sit right under the intro.
          -->
          <div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-16">
            <header class="lg:col-start-1">
              <h1
                id="partner-title"
                class="text-display-sm motion-safe:animate-rise motion-safe:animation-delay-300 lg:text-display-md"
              >
                Partner with Hemogrid
              </h1>
              <p class="mt-6 max-w-lg text-lead text-ink-muted motion-safe:animate-rise motion-safe:animation-delay-450">
                We're signing our first hospitals and licensed blood banks for the Lagos pilot.
                It's free during the pilot, and our team helps you get set up.
              </p>
            </header>

            <div class="motion-safe:animate-rise motion-safe:animation-delay-600 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <MarketingPartnerForm />
            </div>

            <MarketingPartnerNextSteps class="lg:col-start-1" />
          </div>
        </UiContainer>
      </section>
    </div>

    <MarketingPartnerDocuments />
  </div>
</template>
