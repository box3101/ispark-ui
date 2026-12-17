<script setup lang="ts">
/**
 * 아이콘 질감 탭 [전체] [반광] [무광] [클린] [유광] — 대응표와 검색·다운로드 화면이 함께 쓴다.
 * 유광: 유리·반사가 강한 기존 세트(jdc-glass, studio) / 반광: 적당한 광의 심플 입체 / 무광: 광택 없는 매트
 */
import type {Finish} from './illustration-assets'
defineProps<{counts:Record<Finish,number>}>()
const model=defineModel<Finish>({required:true})
const tabs:{id:Finish;label:string;hint?:string}[]=[{id:'all',label:'전체'},{id:'semi',label:'반광',hint:'적당한 광의 심플 입체'},{id:'matte',label:'무광',hint:'광택 없는 매트'},{id:'clean',label:'클린',hint:'파스텔 하늘색의 정돈된 입체'},{id:'gloss',label:'유광',hint:'유리·반사가 강한 기존 세트'}]
</script>
<template>
 <div class="set-tabs" role="tablist" aria-label="아이콘 세트">
  <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="model===t.id" :class="{on:model===t.id}" @click="model=t.id" :title="t.hint">{{t.label}} <span>{{counts[t.id]}}</span></button>
 </div>
</template>
<style scoped>
/* 스크롤해도 탭이 화면 위에 붙어 있게 (두 화면 바탕색 #f5f8fb와 같은 바탕) */
.set-tabs{display:flex;gap:4px;border-bottom:1px solid #d5e3ee;position:sticky;top:0;z-index:5;background:#f5f8fb}
.set-tabs button{padding:10px 18px;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;color:#52647d;font:inherit;font-size:15px;font-weight:600;cursor:pointer}
.set-tabs button.on{color:#092e49;border-bottom-color:#092e49;font-weight:800}
.set-tabs span{font-size:13px;color:#8597a8;font-weight:500}
</style>
