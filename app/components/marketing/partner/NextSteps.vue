<script setup lang="ts">
import { nextSteps } from '~/data/marketing/partner'
</script>

<template>
  <section aria-labelledby="next-steps-title">
    <h2 id="next-steps-title" class="reveal text-section">
      What happens next
    </h2>

    <ol class="mt-8 space-y-8">
      <li v-for="(step, index) in nextSteps" :key="step.title" class="reveal flex gap-5">
        <span class="pt-1 font-mono text-data text-grid">0{{ index + 1 }}</span>
        <div>
          <h3 class="text-h2 font-normal">
            {{ step.title }}
          </h3>
          <p class="mt-1 max-w-md text-body text-ink-muted">
            {{ step.text }}
          </p>
        </div>
      </li>
    </ol>
  </section>
</template>
