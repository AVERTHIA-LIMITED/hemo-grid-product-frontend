<script setup lang="ts">
import { audiences } from '~/data/marketing/audiences'

const activeIndex = ref(0)
</script>

<template>
  <section aria-labelledby="audiences-title" class="py-24 lg:py-32">
    <UiContainer>
      <h2 id="audiences-title" class="reveal text-section">
        Who it’s for
      </h2>

      <div class="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-7">
          <ul>
            <li v-for="(audience, index) in audiences" :key="audience.id" class="reveal">
              <button
                type="button"
                class="group flex w-full cursor-pointer items-baseline gap-4 py-1 text-left lg:gap-6"
                :aria-pressed="activeIndex === index"
                @click="activeIndex = index"
                @focus="activeIndex = index"
                @mouseenter="activeIndex = index"
              >
                <span
                  class="w-6 shrink-0 font-mono text-data transition-colors duration-300"
                  :class="activeIndex === index ? 'text-grid' : 'text-ink-muted'"
                >
                  0{{ index + 1 }}
                </span>
                <span
                  class="text-display-sm transition-colors duration-300 lg:text-display-md"
                  :class="activeIndex === index ? 'text-ink' : 'text-ink/50 group-hover:text-ink'"
                >
                  {{ audience.name }}
                </span>
              </button>
            </li>
          </ul>

          <!-- Every description sits in the same grid cell, so the height never jumps between them -->
          <div class="reveal mt-8 grid border-t border-line pt-6 lg:mt-10">
            <p
              v-for="(audience, index) in audiences"
              :key="audience.id"
              class="col-start-1 row-start-1 max-w-lg text-body text-ink-muted transition duration-500 ease-emphasis"
              :class="activeIndex === index ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'"
              :aria-hidden="activeIndex !== index"
            >
              {{ audience.description }}
            </p>
          </div>
        </div>

        <!-- One photo per audience, crossfading with the selection -->
        <div class="reveal relative order-first aspect-4/3 sm:aspect-video lg:order-none lg:col-span-5 lg:aspect-4/5">
          <div
            v-for="(audience, index) in audiences"
            :key="audience.id"
            class="absolute inset-0 transition duration-700 ease-emphasis"
            :class="activeIndex === index ? 'scale-100 opacity-100' : 'pointer-events-none scale-[1.03] opacity-0'"
            :aria-hidden="activeIndex !== index"
          >
            <UiPhotoFrame v-bind="audience.photo" class="size-full" />
          </div>
        </div>
      </div>
    </UiContainer>
  </section>
</template>
