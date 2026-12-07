<script setup lang="ts">
const props = defineProps<{
  title: string
  intro: string
  updated: string // ISO date, such as 2026-12-07
}>()

const updatedLabel = new Date(props.updated).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
</script>

<template>
  <div>
    <div class="p-2 sm:p-4">
      <header class="rounded-panel bg-grid-soft pt-32 pb-12 lg:pt-40 lg:pb-16">
        <UiContainer>
          <h1 class="text-display-sm motion-safe:animate-rise motion-safe:animation-delay-300 lg:text-display-md">
            {{ title }}
          </h1>
          <p class="mt-6 max-w-2xl text-lead text-ink-muted motion-safe:animate-rise motion-safe:animation-delay-450">
            {{ intro }}
          </p>
          <p class="mt-8 text-body-sm text-ink-muted motion-safe:animate-rise motion-safe:animation-delay-600">
            Last updated <time :datetime="updated">{{ updatedLabel }}</time>
          </p>
        </UiContainer>
      </header>
    </div>

    <UiContainer>
      <!-- Styles the plain HTML each legal page passes in. -->
      <article
        class="max-w-2xl py-16 text-body text-ink-muted lg:py-24
          [&_a]:text-grid [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-ink
          [&_h2]:mt-14 [&_h2]:scroll-mt-32 [&_h2]:text-h2 [&_h2]:font-normal [&_h2]:text-ink [&_h2:first-child]:mt-0
          [&_li]:mt-2 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-ink
          [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul_ul]:mt-2"
      >
        <slot />
      </article>
    </UiContainer>
  </div>
</template>
