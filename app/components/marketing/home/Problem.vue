<script setup lang="ts">
const realities = [
  'Staff phone bank after bank',
  'Relatives sent out with coolers',
  'Stock lists hours out of date',
  'No record of who was asked',
]
</script>

<template>
  <section aria-labelledby="problem-title" class="p-2 sm:p-4">
    <div class="reveal-scale rounded-panel bg-grid py-20 text-white lg:py-28">
      <UiContainer>
        <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="problem-title" class="reveal text-section">
              Today, finding blood still means phone calls.
            </h2>
            <ul class="mt-10 space-y-3">
              <li v-for="reality in realities" :key="reality" class="reveal text-display-sm text-white/60 lg:text-display-md">
                {{ reality }}
              </li>
            </ul>
          </div>

          <div>
            <div class="reveal aspect-4/3 overflow-hidden rounded-media">
              <UiPhotoFrame
                src="/images/home/problem.jpg"
                alt="A man on a phone call, checking his watch"
                class="parallax size-full scale-110"
              />
            </div>

            <!-- TODO before launch: replace the source placeholder with the audit's full citation. -->
            <figure class="reveal mt-10">
              <div class="flex gap-10">
                <div>
                  <p class="text-display-sm lg:text-display-md">
                    155,512
                  </p>
                  <p class="mt-1 text-body text-white/70">
                    red-cell requests
                  </p>
                </div>
                <div>
                  <p class="text-display-sm lg:text-display-md">
                    87,871
                  </p>
                  <p class="mt-1 text-body text-white/70">
                    transfusions
                  </p>
                </div>
              </div>
              <figcaption class="mt-5 max-w-md text-body-sm text-white/60">
                In one Lagos audit, much of the shortage happened at the moment of request.
                Source: [PLACEHOLDER: audit name and year].
              </figcaption>
            </figure>
          </div>
        </div>
      </UiContainer>
    </div>
  </section>
</template>
