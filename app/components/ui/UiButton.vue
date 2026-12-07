<script setup lang="ts">
type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

const props = withDefaults(defineProps<{
  to?: string
  variant?: Variant
  size?: Size
  type?: 'button' | 'submit'
  arrow?: boolean
  loading?: boolean
  disabled?: boolean
}>(), {
  to: undefined,
  variant: 'primary',
  size: 'md',
  type: 'button',
})

const variants: Record<Variant, string> = {
  primary: 'bg-hemo text-white hover:bg-hemo-strong',
  secondary: 'border border-line bg-surface-raised text-ink hover:border-ink-muted',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-body-sm',
  md: 'h-13 px-6 text-body',
}

const NuxtLink = resolveComponent('NuxtLink')
const isInactive = computed(() => props.loading || props.disabled)
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="to ? undefined : isInactive"
    :aria-busy="loading || undefined"
    class="group relative inline-flex cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
    :class="[variants[variant], sizes[size]]"
  >
    <span :class="{ invisible: loading }" class="inline-flex items-center gap-2">
      <slot />
      <Icon
        v-if="arrow"
        name="hugeicons:arrow-right-02"
        class="size-4 transition-transform duration-200 ease-emphasis group-hover:translate-x-0.5"
      />
    </span>
    <span v-if="loading" class="absolute inset-0 grid place-items-center">
      <UiSpinner />
    </span>
  </component>
</template>
