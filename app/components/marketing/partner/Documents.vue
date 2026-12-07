<script setup lang="ts">
import { requiredDocuments } from '~/data/marketing/partner'
</script>

<template>
  <section aria-labelledby="documents-title" class="py-24 lg:py-32">
    <UiContainer>
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-5">
          <h2 id="documents-title" class="reveal text-display-sm lg:text-display-md">
            What we'll ask for
          </h2>
          <p class="reveal mt-6 max-w-sm text-body text-ink-muted">
            You don't need any of these to send the form. We check them before you join, and again every year.
          </p>
        </div>

        <div class="grid gap-10 sm:grid-cols-2 lg:col-span-7">
          <div v-for="group in requiredDocuments" :key="group.title" class="reveal">
            <h3 class="text-lead">
              {{ group.title }}
            </h3>
            <ul class="mt-4 border-t border-line">
              <li
                v-for="item in group.items"
                :key="item"
                class="flex gap-3 border-b border-line py-4 text-body"
              >
                <Icon name="hugeicons:document-validation" class="mt-0.5 size-5 shrink-0 text-grid" />
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </UiContainer>
  </section>
</template>
