<script setup lang="ts">
import EmphasisText from './EmphasisText.vue'
import type {DiagramData} from './layout-library-model'
defineProps<{support?:DiagramData['support']}>()
</script>
<template><ol v-if="support?.items.length" class="slide-support" :class="support.variant" aria-label="보조 설명"><li v-for="(item,i) in support.items" :key="i"><b v-if="support.variant==='rows'">{{i+1}}</b><strong>{{item.title}}</strong><EmphasisText :text="item.text" :highlight="item.highlight" tone="bold"/></li></ol></template>
<style scoped>
.slide-support{position:relative;display:grid;gap:4px;list-style:none;margin:0;padding:0;color:#12374f;font:400 15px/1.35 var(--presentation-font)}
.slide-support.cards{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px}
.slide-support li{margin:0;padding:4px 10px;background:#eff6fa;border-left:3px solid #00828c}
.cards li{padding:8px 12px}.cards strong{display:block}.rows li{display:grid;grid-template-columns:22px minmax(100px,24%) 1fr;gap:8px}.rows b{color:#00717a}
</style>
