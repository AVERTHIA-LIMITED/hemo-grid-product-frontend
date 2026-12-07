<script setup lang="ts" generic="T extends string">
/** Radio options shown as selectable tiles. */
const props = defineProps<{
  legend: string
  options: { value: T, label: string }[]
  error?: string
}>()

const model = defineModel<T | ''>({ required: true })

const id = useId()
const errorId = `${id}-error`
</script>

<template>
  <fieldset :aria-describedby="props.error ? errorId : undefined">
    <legend class="text-body-sm font-medium">
      {{ legend }}
    </legend>

    <div class="mt-2 grid grid-cols-2 gap-2">
      <label
        v-for="option in options"
        :key="option.value"
        class="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border bg-surface-raised px-4 py-2.5 text-body-sm leading-tight transition-colors duration-200 hover:border-ink/25 has-checked:border-grid has-checked:bg-grid-soft has-focus-visible:ring-4 has-focus-visible:ring-grid/10"
        :class="props.error ? 'border-hemo' : 'border-line'"
      >
        <input
          v-model="model"
          type="radio"
          :name="id"
          :value="option.value"
          :aria-invalid="props.error ? 'true' : undefined"
          class="peer sr-only"
        >
        <span class="size-4 shrink-0 rounded-full border border-ink/30 transition-[border] duration-200 ease-emphasis peer-checked:border-5 peer-checked:border-grid" />
        {{ option.label }}
      </label>
    </div>

    <UiFieldError v-if="error" :id="errorId">
      {{ error }}
    </UiFieldError>
  </fieldset>
</template>
