<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  lines?: number
  width?: string
  height?: string
  shape?: 'text' | 'block' | 'circle'
  label?: string
}>(), { lines: 1, width: '100%', shape: 'text', label: '불러오는 중' })

const count = computed(() => props.shape === 'text' && Number.isFinite(props.lines)
  ? Math.max(1, Math.trunc(props.lines)) : 1)
</script>

<template>
  <div class="ui-skeleton" :class="shape" role="status" :aria-label="label"
    :style="{ width: shape === 'circle' ? height || '40px' : width }">
    <span v-for="n in count" :key="n" aria-hidden="true" :style="{ height }" />
  </div>
</template>

<style scoped>
.ui-skeleton { display: grid; gap: 10px; max-width: 100%; }
span { display: block; height: 14px; background: var(--color-border); border-radius: 4px; }
.text span:last-child:not(:first-child) { width: 64%; }
.block span { height: 96px; }
.circle span { height: auto; aspect-ratio: 1; border-radius: 50%; }
@media (prefers-reduced-motion: no-preference) {
  span { animation: pulse 1.4s ease-in-out infinite alternate; }
  @keyframes pulse { to { opacity: 0.45; } }
}
</style>
