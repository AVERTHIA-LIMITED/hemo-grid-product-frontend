<script setup lang="ts">
const steps = [
  {
    title: 'Request',
    text: 'The hospital sends the blood group, component, units and urgency, with its own reference. No patient names.',
  },
  {
    title: 'Match',
    text: 'Hemogrid ranks licensed banks by stock, travel time in current traffic and how fresh their stock data is, and shows the reason for each.',
  },
  {
    title: 'Confirm',
    text: 'The hospital chooses a bank. The bank confirms, and only then are the units reserved.',
  },
  {
    title: 'Track',
    text: 'Every step is timestamped in an audit trail, from request to units received.',
  },
]
</script>

<template>
  <section id="how-it-works" aria-labelledby="how-it-works-title" class="scroll-mt-24 py-24 lg:py-32">
    <UiContainer>
      <!-- Mobile: heading, demo, steps. Desktop: heading and steps on the left, sticky demo on the right. -->
      <div class="grid gap-12 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
        <div class="lg:col-start-1">
          <h2 id="how-it-works-title" class="reveal text-section">
            How it works
          </h2>
          <p class="reveal mt-4 max-w-md text-body text-ink-muted">
            From request to reserved units, with staff making every decision.
          </p>
        </div>

        <div class="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div class="mx-auto max-w-md lg:sticky lg:top-32">
            <MarketingHomeRequestDemo />
          </div>
        </div>

        <ol class="space-y-10 lg:col-start-1 lg:space-y-28 lg:pb-20">
          <li v-for="(step, index) in steps" :key="step.title" class="step reveal flex gap-5 lg:gap-6">
            <span class="pt-3 font-mono text-data text-grid">0{{ index + 1 }}</span>
            <div>
              <h3 class="text-display-sm">
                {{ step.title }}
              </h3>
              <p class="mt-3 max-w-md text-body text-ink-muted">
                {{ step.text }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </UiContainer>
  </section>
</template>

<style scoped>
/* On large screens, each step brightens as it passes the middle of the screen. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 64rem) {
    .step {
      animation: step-spotlight linear both;
      animation-timeline: view();
    }
  }
}

@keyframes step-spotlight {
  0%,
  100% {
    opacity: 0.25;
  }
  40%,
  60% {
    opacity: 1;
  }
}
</style>
