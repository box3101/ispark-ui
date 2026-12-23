<script setup lang="ts">
/** 파츠용 입체 아이콘 — 테마가 파랑이 아니면 미리 색을 맞춘 버전(icons/themed/<테마>)을 쓴다. */
import {computed, inject, type Ref} from 'vue'
import {presentationAssetUrl} from '../system/asset-url'
import {illustrationById, illustrationUrl, type IllustrationId} from '../system/illustration-assets'
const props = withDefaults(defineProps<{name: IllustrationId; size?: number; /** 테마 대신 쓸 색 묶음 */ set?: string}>(), {size: 64})
const theme = inject<Ref<string | undefined> | undefined>('sk-icon-theme', undefined)
const src = computed(() => {
  const a = illustrationById[props.name]
  if (!a) throw Error(`Unknown illustration: ${props.name}`)
  const t = props.set ?? theme?.value
  return t && (a.set === 'matte' || a.set === 'soft') ? presentationAssetUrl(`/presentation/illustrated/icons/themed/${t}/${a.id}.webp`) : illustrationUrl(a.id)
})
</script>
<template><img class="sk-icon" :src="src" alt="" :width="size" :height="size" style="object-fit:contain;display:block;flex:none" decoding="async" /></template>
