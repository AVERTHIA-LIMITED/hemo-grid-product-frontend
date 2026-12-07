<script setup lang="ts">
const props = withDefaults(defineProps<{
  lines: string[]
  startDelay?: number
}>(), {
  startDelay: 0,
})

const WORD_STAGGER_MS = 70

// Each word rises in turn, as one sentence running across the lines.
const lines = computed(() => {
  let index = 0
  return props.lines.map(line =>
    line.split(' ').map(word => ({ word, delay: props.startDelay + index++ * WORD_STAGGER_MS })),
  )
})
</script>

<template>
  <h1 class="text-display-sm md:text-display-md lg:text-display">
    <span v-for="(line, lineIndex) in lines" :key="lineIndex" class="lg:block">
      <template v-for="{ word, delay } in line" :key="delay">
        <span class="inline-block motion-safe:animate-rise" :style="{ animationDelay: `${delay}ms` }">{{ word }}</span>{{ ' ' }}
      </template>
    </span>
  </h1>
</template>
