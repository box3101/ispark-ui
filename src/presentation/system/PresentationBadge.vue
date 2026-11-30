<script setup lang="ts">
defineProps<{text?:string}>()
</script>
<template><small v-if="text" class="presentation-badge">{{text}}</small></template>
<style scoped>.presentation-badge{display:inline-block;margin-inline-start:.5em;padding:2px 6px;border:1px solid #9ebdce;border-radius:4px;background:#f3f8fb;color:#174660;font:700 12px/1.35 var(--presentation-font);vertical-align:middle;white-space:normal;letter-spacing:0}</style>
