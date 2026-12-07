<script setup lang="ts">
// A small product moment on the hero photo: the request is matched, then reserved.
const RESERVE_AFTER_MS = 3200

const isReserved = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setTimeout(() => (isReserved.value = true), reduceMotion ? 0 : RESERVE_AFTER_MS)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="flex items-center gap-3 rounded-media bg-surface-raised p-3 pr-5 shadow-float sm:w-max">
    <span
      class="grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300"
      :class="isReserved ? 'bg-ok/10 text-ok' : 'bg-grid-soft text-grid'"
    >
      <Icon v-if="isReserved" name="hugeicons:checkmark-circle-02" class="size-5" />
      <UiSpinner v-else />
    </span>

    <Transition
      mode="out-in"
      enter-active-class="transition duration-300 ease-emphasis"
      leave-active-class="transition duration-150"
      enter-from-class="translate-y-1 opacity-0"
      leave-to-class="opacity-0"
    >
      <div v-if="isReserved" key="reserved">
        <p class="text-body-sm font-semibold">
          4 units O− reserved
        </p>
        <p class="text-body-sm text-ink-muted">
          Surulere blood bank, <span class="whitespace-nowrap">18 min away</span>
        </p>
      </div>
      <div v-else key="matching">
        <p class="text-body-sm font-semibold">
          Matching 4 units O−
        </p>
        <p class="text-body-sm text-ink-muted">
          Checking licensed banks nearby
        </p>
      </div>
    </Transition>
  </div>
</template>
