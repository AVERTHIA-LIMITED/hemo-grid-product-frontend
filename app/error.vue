<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const notFound = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: () => `${notFound.value ? 'Page not found' : 'Something went wrong'} | Hemogrid`,
  robots: 'noindex',
})
</script>

<template>
  <NuxtLayout name="marketing">
    <div class="p-2 sm:p-4">
      <section
        aria-labelledby="error-title"
        class="flex min-h-[75svh] items-center rounded-panel bg-grid-soft pt-32 pb-20 text-center"
      >
        <UiContainer>
          <h1
            id="error-title"
            class="text-display-sm motion-safe:animate-rise motion-safe:animation-delay-150 lg:text-display-md"
          >
            {{ notFound ? 'Page not found' : 'Something went wrong' }}
          </h1>
          <p class="mx-auto mt-6 max-w-md text-lead text-ink-muted motion-safe:animate-rise motion-safe:animation-delay-300">
            <template v-if="notFound">
              This page doesn't exist or has moved. Check the address, or start again from the home page.
            </template>
            <template v-else>
              We couldn't load this page. Try again in a moment, or start again from the home page.
            </template>
          </p>
          <UiButton class="mt-10 motion-safe:animate-rise motion-safe:animation-delay-450" @click="clearError({ redirect: '/' })">
            Go to the home page
          </UiButton>
        </UiContainer>
      </section>
    </div>
  </NuxtLayout>
</template>
