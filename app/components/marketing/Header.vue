<script setup lang="ts">
import { partnerLink, primaryNav } from '~/data/marketing/navigation'

const route = useRoute()
const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header
    class="fixed inset-x-0 top-4 z-40 px-4 motion-safe:animate-drop motion-safe:animation-delay-300 sm:top-6"
    @keydown.esc="closeMenu"
  >
    <Transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 bg-ink/20 lg:hidden"
        aria-hidden="true"
        @click="closeMenu"
      />
    </Transition>

    <nav
      aria-label="Main"
      class="relative mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full bg-surface-raised py-1.5 pr-1.5 pl-5 shadow-float lg:py-2 lg:pr-2"
    >
      <MarketingLogo />

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="link in primaryNav" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="rounded-full px-4 py-2 text-body transition-colors duration-200 hover:bg-surface"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <div class="hidden lg:block">
        <UiButton :to="partnerLink.to" size="sm" arrow>
          {{ partnerLink.label }}
        </UiButton>
      </div>

      <button
        type="button"
        class="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface lg:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <Icon :name="isMenuOpen ? 'hugeicons:cancel-01' : 'hugeicons:menu-01'" class="size-6" />
      </button>

      <Transition
        enter-active-class="transition duration-300 ease-emphasis"
        leave-active-class="transition duration-150 ease-in"
        enter-from-class="-translate-y-2 scale-[0.98] opacity-0"
        leave-to-class="-translate-y-1 opacity-0"
      >
        <div
          v-if="isMenuOpen"
          id="mobile-menu"
          class="absolute inset-x-0 top-full mt-2 origin-top rounded-media bg-surface-raised p-2 shadow-float lg:hidden"
        >
          <ul>
            <li v-for="link in primaryNav" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="flex h-12 items-center rounded-lg px-4 text-body hover:bg-surface"
                @click="closeMenu"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
          <UiButton :to="partnerLink.to" arrow class="mt-2 w-full">
            {{ partnerLink.label }}
          </UiButton>
        </div>
      </Transition>
    </nav>
  </header>
</template>
