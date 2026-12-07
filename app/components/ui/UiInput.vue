<script setup lang="ts">
const model = defineModel<string>({ required: true })
</script>

<template>
  <input
    v-model="model"
    class="block h-12 w-full rounded-md border border-line bg-surface-raised px-4 text-body transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted/70 hover:border-ink/25 focus:border-grid focus:ring-4 focus:ring-grid/10 focus:outline-none aria-invalid:border-hemo aria-invalid:focus:ring-hemo/10"
  >
</template>
