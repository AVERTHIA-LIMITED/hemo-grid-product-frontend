<script setup lang="ts">
/**
 * A framed photo. Until a real photo is chosen, leave out `src` and give a `brief`:
 * the frame shows a placeholder describing the shot we need.
 */
withDefaults(defineProps<{
  alt: string
  src?: string
  brief?: string
  /** CSS object-position, for photos whose subject sits off-centre when cropped. */
  position?: string
  sizes?: string
  priority?: boolean
  tone?: 'light' | 'dark'
}>(), {
  src: undefined,
  brief: undefined,
  position: undefined,
  sizes: '100vw lg:50vw',
  tone: 'light',
})
</script>

<template>
  <div class="relative overflow-hidden rounded-media">
    <NuxtImg
      v-if="src"
      :src="src"
      :alt="alt"
      :sizes="sizes"
      format="webp"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      :preload="priority"
      placeholder
      class="size-full object-cover"
      :style="{ objectPosition: position }"
    />

    <div
      v-else
      role="img"
      :aria-label="alt"
      class="flex size-full flex-col items-center justify-center gap-3 rounded-media border border-dashed p-6 text-center"
      :class="tone === 'dark' ? 'border-white/25 bg-white/5 text-white/70' : 'border-grid/30 bg-surface-raised/60 text-ink-muted'"
    >
      <Icon name="hugeicons:image-02" class="size-6 opacity-70" />
      <p v-if="brief" class="max-w-72 text-body-sm">
        {{ brief }}
      </p>
    </div>

    <slot />
  </div>
</template>
