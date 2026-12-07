<script setup lang="ts">
import { company } from '~/data/marketing/company'
import { footerNav } from '~/data/marketing/navigation'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="pt-16 pb-10 lg:pt-20">
    <UiContainer>
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-6">
          <MarketingLogo />
          <p class="mt-5 max-w-xs text-body text-ink-muted">
            Software that connects hospitals with licensed blood banks.
          </p>
        </div>

        <nav aria-label="Footer" class="grid grid-cols-2 gap-8 lg:col-span-6">
          <div v-for="group in footerNav" :key="group.title">
            <h2 class="text-body-sm text-ink-muted">
              {{ group.title }}
            </h2>
            <ul class="mt-1.5 lg:mt-2.5">
              <li v-for="link in group.links" :key="link.to">
                <NuxtLink :to="link.to" class="inline-block py-2.5 text-body transition-colors duration-200 hover:text-grid lg:py-1.5">
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <p class="mt-16 border-t border-line pt-8 text-body-sm text-ink-muted">
        © {{ year }} {{ company.legalName }}. Hemogrid™ is a product of {{ company.legalName }}.
      </p>
    </UiContainer>
  </footer>
</template>
