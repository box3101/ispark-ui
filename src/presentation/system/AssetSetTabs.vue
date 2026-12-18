<script setup lang="ts">
/**
 * 아이콘 질감 탭 [전체] [반광] [무광] [클린] [유광] — 대응표와 검색·다운로드 화면이 함께 쓴다.
 * 유광: 유리·반사가 강한 기존 세트(jdc-glass, studio) / 반광: 적당한 광의 심플 입체 / 무광: 광택 없는 매트
 * 2026-12-18: 직접 만든 탭 → UiTab(line·md) 컴포넌트로 교체
 */
import {computed} from 'vue'
import UiTab from '../../components/ui/UiTab.vue'
import type {Finish} from './illustration-assets'
const props=defineProps<{counts:Record<Finish,number>}>()
const model=defineModel<Finish>({required:true})
const labels:{id:Finish;label:string}[]=[{id:'all',label:'전체'},{id:'semi',label:'반광'},{id:'matte',label:'무광'},{id:'clean',label:'클린'},{id:'gloss',label:'유광'}]
const tabs=computed(()=>labels.map(t=>({value:t.id,label:t.label,count:props.counts[t.id]})))
const value=computed({get:()=>model.value as string,set:v=>{model.value=v as Finish}})
</script>
<template>
 <UiTab v-model="value" class="set-tabs" :tabs="tabs" variant="line" size="md" align="left" aria-label="아이콘 세트" />
</template>
<style scoped>
/* 스크롤해도 탭이 화면 위에 붙어 있게 (두 화면 바탕색 #f5f8fb와 같은 바탕) */
.set-tabs{position:sticky;top:0;z-index:5;background:#f5f8fb}
</style>
