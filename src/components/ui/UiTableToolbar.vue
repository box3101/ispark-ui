<script setup lang="ts">
defineProps<{
  title: string
  total?: number
  selected?: number
}>()
</script>

<template>
  <div class="ui-table-toolbar" role="group" :aria-label="title">
    <strong>{{ title }}</strong>
    <span class="ui-table-toolbar__counts" aria-live="polite" aria-atomic="true">
      <span v-if="total != null">총 {{ total.toLocaleString('ko-KR') }}건</span>
      <b v-if="selected">{{ selected.toLocaleString('ko-KR') }}건 선택</b>
    </span>
    <div v-if="$slots.default" class="ui-table-toolbar__actions">
      <slot :selected="selected ?? 0" />
    </div>
  </div>
</template>

<style scoped>
.ui-table-toolbar, .ui-table-toolbar__actions, .ui-table-toolbar__counts {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.ui-table-toolbar { padding-block: 12px; color: var(--color-text-heading); font-size: 16px; overflow-wrap: anywhere; }
.ui-table-toolbar__counts { font-size: 13px; color: var(--color-text-secondary); }
.ui-table-toolbar__counts b { color: var(--color-text-heading); border-inline-start: 1px solid var(--color-border); padding-inline-start: 8px; }
.ui-table-toolbar__actions { margin-inline-start: auto; }
</style>
