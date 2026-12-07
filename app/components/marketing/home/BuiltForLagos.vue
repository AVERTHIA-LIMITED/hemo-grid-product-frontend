<script setup lang="ts">
import { lagosFeatures } from '~/data/marketing/features'

const track = useTemplateRef<HTMLElement>('track')
const canScrollBack = ref(false)
const canScrollForward = ref(true)

function updateArrows() {
  const el = track.value
  if (!el) return
  canScrollBack.value = el.scrollLeft > 4
  canScrollForward.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollByCard(direction: 1 | -1) {
  const card = track.value?.firstElementChild as HTMLElement | null
  if (!card) return
  track.value?.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' })
}

onMounted(updateArrows)
</script>

<template>
  <section aria-labelledby="lagos-title" class="pb-24 lg:pb-32">
    <UiContainer>
      <div class="flex items-end justify-between gap-6">
        <div>
          <h2 id="lagos-title" class="reveal text-section">
            Built for how Lagos works
          </h2>
          <p class="reveal mt-4 max-w-md text-body text-ink-muted">
            Designed around traffic, unreliable power and networks, and strict licensing.
          </p>
        </div>

        <div class="hidden gap-2 sm:flex">
          <button
            v-for="direction in ([-1, 1] as const)"
            :key="direction"
            type="button"
            class="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface-raised transition-colors duration-200 hover:border-ink-muted disabled:cursor-default disabled:opacity-40 disabled:hover:border-line"
            :aria-label="direction === 1 ? 'Next' : 'Previous'"
            :disabled="direction === 1 ? !canScrollForward : !canScrollBack"
            @click="scrollByCard(direction)"
          >
            <Icon :name="direction === 1 ? 'hugeicons:arrow-right-02' : 'hugeicons:arrow-left-02'" class="size-5" />
          </button>
        </div>
      </div>

      <ul
        ref="track"
        class="reveal -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-14 lg:scroll-px-0 lg:px-0"
        @scroll.passive="updateArrows"
      >
        <li
          v-for="feature in lagosFeatures"
          :key="feature.title"
          class="flex w-72 shrink-0 snap-start flex-col rounded-media border border-line bg-surface-raised p-6 transition-colors duration-300 hover:border-ink-muted/50 sm:w-88"
        >
          <span class="grid size-12 place-items-center rounded-lg bg-grid-soft text-grid">
            <Icon :name="feature.icon" class="size-6" />
          </span>
          <h3 class="mt-10 text-h2 font-normal">
            {{ feature.title }}
          </h3>
          <p class="mt-3 text-body-sm text-ink-muted">
            {{ feature.text }}
          </p>
          <ul class="mt-auto flex flex-wrap gap-2 pt-8">
            <li v-for="tag in feature.tags" :key="tag" class="rounded-md border border-line bg-surface px-2 py-1 text-body-sm">
              {{ tag }}
            </li>
          </ul>
        </li>
      </ul>
    </UiContainer>
  </section>
</template>
