<script setup lang="ts">
import { audiences } from '~/data/marketing/audiences'

const STACK_TOP_REM = 6
const STACK_STEP_REM = 1.5
</script>

<template>
  <section aria-labelledby="audience-cards-title" class="pb-24 lg:pb-32">
    <UiContainer>
      <h2 id="audience-cards-title" class="reveal text-section">
        What each partner gets
      </h2>

      <!-- On large screens the cards pin in turn, each sliding over the last -->
      <div class="mt-10 space-y-6 lg:mt-14 lg:space-y-10">
        <article
          v-for="(audience, index) in audiences"
          :id="audience.id"
          :key="audience.id"
          class="scroll-mt-24 rounded-panel border border-line bg-surface-raised p-4 lg:sticky lg:p-6"
          :style="{ top: `${STACK_TOP_REM + index * STACK_STEP_REM}rem` }"
        >
          <div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <UiPhotoFrame v-bind="audience.detail.photo" class="aspect-4/3 sm:aspect-video lg:aspect-4/3" />

            <div class="px-2 pb-4 lg:px-0 lg:pb-0">
              <p class="text-body font-medium text-grid">
                {{ audience.detail.label }}
              </p>
              <h3 class="mt-3 text-section sm:text-display-sm">
                {{ audience.detail.headline }}
              </h3>
              <ul class="mt-8 space-y-4">
                <li v-for="point in audience.detail.points" :key="point" class="flex gap-3 text-body text-ink-muted">
                  <Icon name="hugeicons:tick-02" class="mt-0.5 size-5 shrink-0 text-grid" />
                  {{ point }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </UiContainer>
  </section>
</template>
