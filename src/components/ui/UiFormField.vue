<script setup lang="ts">
import { computed, useId } from 'vue'

const props = defineProps<{
  id?: string
  label: string
  hint?: string
  error?: string
  required?: boolean
}>()
const uid = useId()
const fieldId = computed(() => props.id || `ui-field-${uid}`)
const messageId = computed(() => props.error || props.hint ? `${fieldId.value}-message` : undefined)
</script>

<template>
  <div class="ui-form-field">
    <label :for="fieldId">{{ label }}<span v-if="required" aria-hidden="true"> *</span></label>
    <slot :field="{ id: fieldId, required, 'aria-invalid': error ? 'true' : undefined, 'aria-describedby': messageId }" />
    <div v-if="messageId" :id="messageId" :class="{ 'is-error': error }"
      :role="error ? 'alert' : undefined">{{ error || hint }}</div>
  </div>
</template>

<style scoped>
.ui-form-field { min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; color: var(--color-text-secondary); font-size: 13px; overflow-wrap: anywhere; }
label { color: var(--color-text-heading); font-size: 14px; font-weight: 600; }
label span, .is-error { color: var(--color-danger); }
</style>
