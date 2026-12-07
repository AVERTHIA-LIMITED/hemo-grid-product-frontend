<script setup lang="ts">
import { demoRequest } from '~/data/marketing/request-demo'

const card = useTemplateRef<HTMLElement>('card')
const { phase, isRanked, banks, replay } = useRequestDemo(card)

const topBank = computed(() => banks.value[0])

const statusText = computed(() => {
  if (phase.value === 'nearest') return 'Sorted by distance'
  if (phase.value === 'ranking') return 'Ranking'
  return 'Best match first'
})
</script>

<template>
  <figure ref="card" class="rounded-media border border-line bg-surface-raised shadow-float">
    <figcaption class="sr-only">
      Example: Hemogrid ranks licensed blood banks for an urgent request, and the best-matched bank confirms.
    </figcaption>

    <!-- The request -->
    <div class="border-b border-line p-4 sm:p-5">
      <div class="flex items-center justify-between">
        <p class="text-body-sm font-semibold">
          Example request
        </p>
        <p class="font-mono text-data text-ink-muted">
          {{ demoRequest.receivedAt }}
        </p>
      </div>

      <div class="mt-3 flex items-center gap-3">
        <span class="grid size-11 shrink-0 place-items-center rounded-md border border-line text-body font-semibold">
          {{ demoRequest.bloodGroup }}
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-body-sm font-semibold">
            {{ demoRequest.units }} units, {{ demoRequest.component.toLowerCase() }}
          </p>
          <p class="text-body-sm text-ink-muted">
            {{ demoRequest.clinicalCategory }}
          </p>
        </div>
        <span class="inline-flex items-center gap-1 rounded-sm bg-hemo-soft px-2 py-1 text-label text-hemo uppercase">
          <Icon name="hugeicons:alert-02" class="size-3.5" />
          Urgent
        </span>
      </div>
    </div>

    <!-- Matching banks -->
    <div class="p-4 sm:p-5">
      <div class="flex items-center justify-between gap-3">
        <p class="text-label text-ink-muted uppercase">
          Matching banks
        </p>
        <p class="flex items-center gap-2 text-body-sm text-ink-muted">
          <UiSpinner v-if="phase === 'ranking'" />
          {{ statusText }}
        </p>
      </div>

      <TransitionGroup
        tag="ol"
        move-class="transition-transform duration-500 ease-emphasis"
        class="mt-2"
      >
        <li
          v-for="(bank, index) in banks"
          :key="bank.id"
          class="flex gap-3 border-t border-line py-3 first:border-t-0"
        >
          <span class="grid size-6 shrink-0 place-items-center rounded-sm bg-surface font-mono text-data">
            {{ index + 1 }}
          </span>

          <div class="min-w-0 flex-1">
            <p class="text-body-sm font-semibold">
              {{ bank.name }}
            </p>
            <p
              class="mt-0.5 flex gap-1.5 text-body-sm transition-opacity duration-300"
              :class="[
                isRanked ? 'opacity-100' : 'opacity-0',
                bank.canFillInFull ? 'text-ok' : 'text-warn',
              ]"
            >
              <Icon
                :name="bank.canFillInFull ? 'hugeicons:tick-02' : 'hugeicons:alert-circle'"
                class="mt-0.5 size-4 shrink-0"
              />
              {{ bank.reason }}
            </p>
          </div>

          <div class="shrink-0 text-right font-mono text-data">
            <p>{{ bank.unitsAvailable }} of {{ demoRequest.units }}</p>
            <p class="text-ink-muted">
              {{ bank.travelMinutes }} min
            </p>
          </div>
        </li>
      </TransitionGroup>
    </div>

    <!-- The outcome -->
    <div class="flex min-h-16 items-center border-t border-line px-4 py-3 sm:px-5">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-300 ease-emphasis"
        leave-active-class="transition duration-150"
        enter-from-class="translate-y-1 opacity-0"
        leave-to-class="opacity-0"
      >
        <div v-if="phase === 'confirmed'" class="flex w-full items-center gap-3">
          <Icon name="hugeicons:checkmark-circle-02" class="size-5 shrink-0 text-ok" />
          <p class="flex-1 text-body-sm">
            <span class="font-semibold">{{ topBank?.name }}</span>
            confirmed at <span class="font-mono">{{ demoRequest.confirmedAt }}</span>.
            <span class="whitespace-nowrap">{{ demoRequest.units }} units</span> reserved.
          </p>
          <button
            type="button"
            class="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-3 text-body-sm font-medium text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
            @click="replay"
          >
            <Icon name="hugeicons:refresh" class="size-4" />
            Replay
          </button>
        </div>

        <p v-else class="flex items-center gap-2 text-body-sm text-ink-muted">
          <Icon name="hugeicons:information-circle" class="size-5 shrink-0" />
          The bank confirms before units are reserved.
        </p>
      </Transition>
    </div>
  </figure>
</template>
