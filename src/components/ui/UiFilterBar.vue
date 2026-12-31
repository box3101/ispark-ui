<script setup lang="ts">
import UiButton from './UiButton.vue'

withDefaults(defineProps<{
  label?: string
  loading?: boolean
  resettable?: boolean
  submitLabel?: string
}>(), { label: '검색 조건', resettable: true, submitLabel: '조회' })

const emit = defineEmits<{ search: []; reset: [] }>()
</script>

<template>
  <form class="ui-filter-bar" role="search" :aria-label="label" :aria-busy="loading"
    @submit.prevent="!loading && emit('search')">
    <div class="ui-filter-bar__fields"><slot /></div>
    <div class="ui-filter-bar__actions">
      <UiButton v-if="resettable" variant="outline" type="button" :disabled="loading"
        @click="emit('reset')">초기화</UiButton>
      <UiButton type="submit" :loading="loading" :disabled="loading">{{ submitLabel }}</UiButton>
    </div>
  </form>
</template>

<style scoped>
.ui-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-background);
}
.ui-filter-bar__fields {
  flex: 1 1 18rem;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 12px;
  align-items: end;
}
.ui-filter-bar__actions { display: flex; flex-wrap: wrap; gap: 8px; margin-inline-start: auto; }
</style>
