<script setup lang="ts">
/**
 * A form field's label, hint and error message. The slot receives the id and
 * aria attributes for its input: <UiField v-slot="control"><UiInput v-bind="control" /></UiField>
 */
const props = defineProps<{
  label: string
  error?: string
  hint?: string
  optional?: boolean
}>()

const id = useId()
const messageId = `${id}-message`

const control = computed(() => ({
  'id': id,
  'aria-invalid': props.error ? 'true' as const : undefined,
  'aria-describedby': props.error || props.hint ? messageId : undefined,
}))
</script>

<template>
  <div>
    <label :for="id" class="text-body-sm font-medium">
      {{ label }}
      <span v-if="optional" class="font-normal text-ink-muted">(optional)</span>
    </label>

    <div class="mt-2">
      <slot v-bind="control" />
    </div>

    <UiFieldError v-if="error" :id="messageId">
      {{ error }}
    </UiFieldError>
    <p v-else-if="hint" :id="messageId" class="mt-2 text-body-sm text-ink-muted">
      {{ hint }}
    </p>
  </div>
</template>
