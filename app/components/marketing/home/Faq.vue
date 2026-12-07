<script setup lang="ts">
import { faqs } from '~/data/marketing/faq'
</script>

<template>
  <section aria-labelledby="faq-title" class="pb-24 lg:pb-32">
    <UiContainer>
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 id="faq-title" class="reveal text-display-sm lg:col-span-5 lg:text-display-md">
          Questions, answered
        </h2>

        <div class="lg:col-span-7">
          <details
            v-for="faq in faqs"
            :key="faq.question"
            class="faq-item reveal group border-b border-line first:border-t"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lead [&::-webkit-details-marker]:hidden">
              {{ faq.question }}
              <span class="grid size-8 shrink-0 place-items-center rounded-full bg-grid text-white transition-transform duration-300 ease-emphasis group-open:rotate-45">
                <Icon name="hugeicons:plus-sign" class="size-4" />
              </span>
            </summary>
            <p class="max-w-xl pb-6 text-body text-ink-muted">
              {{ faq.answer }}
            </p>
          </details>
        </div>
      </div>
    </UiContainer>
  </section>
</template>

<style scoped>
/* Answers slide open. Browsers without ::details-content simply open them instantly. */
.faq-item::details-content {
  block-size: 0;
  overflow: hidden;
  transition:
    block-size 0.4s var(--ease-emphasis),
    content-visibility 0.4s allow-discrete;
}

.faq-item[open]::details-content {
  block-size: auto;
}
</style>
