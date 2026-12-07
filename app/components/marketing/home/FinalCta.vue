<script setup lang="ts">
import { partnerLink } from '~/data/marketing/navigation'
</script>

<template>
  <section aria-labelledby="final-cta-title" class="p-2 sm:p-4">
    <div class="reveal-scale rounded-panel bg-grid-soft px-4 py-24 text-center lg:py-32">
      <h2 id="final-cta-title" class="reveal mx-auto max-w-3xl text-display-sm lg:text-display">
        Join the Lagos pilot
      </h2>
      <p class="reveal mx-auto mt-6 max-w-xl text-lead text-ink-muted">
        We are signing our first hospitals and LSBTS-accredited blood banks in Lagos. Free during the pilot,
        with onboarding support from our team.
      </p>
      <div class="reveal mt-10">
        <UiButton :to="partnerLink.to" arrow>
          {{ partnerLink.label }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
