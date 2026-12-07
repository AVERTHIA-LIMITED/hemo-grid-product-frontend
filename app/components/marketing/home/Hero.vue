<script setup lang="ts">
import { partnerLink } from '~/data/marketing/navigation'

const headline = ['Find blood for your patient', 'in minutes, not phone calls.']

const groundRules = [
  { icon: 'hugeicons:checkmark-badge-01', text: 'Licensed blood banks only' },
  { icon: 'hugeicons:computer', text: 'Software, not a blood supplier' },
  { icon: 'hugeicons:user-check-01', text: 'Staff make every decision' },
  { icon: 'hugeicons:file-validation', text: 'Every step on record' },
]
</script>

<template>
  <section aria-labelledby="hero-title" class="p-2 sm:p-4">
    <div class="rounded-panel bg-grid-soft pt-32 pb-10 lg:flex lg:min-h-[calc(100svh-2rem)] lg:flex-col lg:pt-36 lg:pb-12">
      <UiContainer class="lg:my-auto">
        <MarketingHomeHeroHeadline
          id="hero-title"
          :lines="headline"
          :start-delay="100"
          class="mx-auto max-w-5xl text-center"
        />

        <div class="mt-12 grid items-end gap-10 lg:mt-16 lg:grid-cols-[1fr_minmax(0,28rem)_1fr] lg:gap-8 xl:grid-cols-[1fr_minmax(0,34rem)_1fr] xl:gap-12">
          <!-- What Hemogrid is, and the call to action -->
          <div class="hero-aside text-center lg:col-start-3 lg:row-start-1 lg:text-left">
            <div class="motion-safe:animate-rise motion-safe:animation-delay-1100">
              <p class="mx-auto max-w-md text-body text-ink-muted">
                Hemogrid connects hospitals with licensed blood banks. One request shows who can fill it, and
                how soon.
              </p>
              <UiButton :to="partnerLink.to" arrow class="mt-6">
                {{ partnerLink.label }}
              </UiButton>
            </div>
          </div>

          <!-- Photo, with a live request on top -->
          <div class="hero-media relative z-10 lg:col-start-2 lg:row-start-1">
            <UiPhotoFrame
              src="/images/home/hero.jpg"
              alt="A doctor in scrubs at his desk, smiling as he reads a message on his phone"
              position="65% 50%"
              sizes="100vw lg:900px"
              priority
              class="aspect-4/3 motion-safe:animate-grow motion-safe:animation-delay-500 sm:aspect-video"
            >
              <MarketingHomeHeroStatusCard
                class="absolute inset-x-3 bottom-3 motion-safe:animate-rise motion-safe:animation-delay-1500 sm:right-auto sm:bottom-4 sm:left-4"
              />
            </UiPhotoFrame>
          </div>

          <!-- Key figure, from synthetic testing only -->
          <div class="hero-aside text-center lg:col-start-1 lg:row-start-1 lg:text-left">
            <div class="motion-safe:animate-rise motion-safe:animation-delay-1000">
              <Icon name="hugeicons:analytics-up" class="mx-auto size-8 text-grid lg:mx-0" />
              <p class="mt-5 text-display-md">
                97%
              </p>
              <p class="mt-2 text-body">
                of test requests matched to a bank that could fill them in full
              </p>
              <p class="mt-5 text-body-sm text-ink-muted">
                Synthetic test, 1,072 requests. Nearest bank alone: 30%.
              </p>
            </div>
          </div>
        </div>

        <ul class="hero-aside mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 lg:mt-16 lg:justify-between">
          <li
            v-for="(rule, index) in groundRules"
            :key="rule.text"
            class="flex items-center gap-2.5 text-body motion-safe:animate-rise lg:text-body-sm xl:text-body"
            :style="{ animationDelay: `${1250 + index * 80}ms` }"
          >
            <span class="grid size-8 place-items-center rounded-full bg-surface-raised">
              <Icon :name="rule.icon" class="size-4 text-grid" />
            </span>
            {{ rule.text }}
          </li>
        </ul>
      </UiContainer>
    </div>
  </section>
</template>

<style scoped>
/*
 * As the page scrolls, the photo grows over the hero while the content around it fades away.
 * Pure CSS: browsers without scroll-driven animations simply show the hero as it is.
 */
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 64rem) {
    .hero-media {
      animation: hero-media-grow linear both;
      animation-timeline: scroll(root);
      animation-range: 0 60vh;
    }

    .hero-aside {
      animation: hero-aside-fade linear both;
      animation-timeline: scroll(root);
      animation-range: 0 35vh;
    }
  }
}

@keyframes hero-media-grow {
  to {
    transform: scale(1.6);
  }
}

@keyframes hero-aside-fade {
  to {
    opacity: 0;
    transform: translateY(-2rem);
  }
}
</style>
