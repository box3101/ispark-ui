<script setup lang="ts">
/** 의미별 아이콘 대응표 — 같은 의미의 SVG(flat)와 입체 아이콘을 [전체] [반광] [무광] [클린] [유광] 탭으로 나눠 본다. */
import {computed,ref} from 'vue'
import ProposalVisualIcon from './ProposalVisualIcon.vue'
import AssetSetTabs from './AssetSetTabs.vue'
import {proposalIcons} from '../../../presentation/icons/icon-map'
import {illustrationAssets,glossConcepts,finishOf,type IllustrationId,type IllustrationFinish,type Finish} from './illustration-assets'
import {themeVariables} from './tokens'
type Card={key:string;concept:string;label:string;code:string;illustration?:IllustrationId;finish:IllustrationFinish}
const gloss:Card[]=proposalIcons.filter(c=>glossConcepts.has(c.key)).map(c=>({key:c.key,concept:c.key,label:c.label,code:c.key,finish:'gloss'}))
const extra:Card[]=illustrationAssets.filter(a=>a.set==='matte'||a.set==='soft'||a.set==='clean').map(a=>({key:a.id,concept:a.concept,label:a.label,code:a.id,illustration:a.id,finish:finishOf(a.set)}))
// 반광·무광이 주력이라 먼저, 유광은 뒤로
const all=[...extra.filter(c=>c.finish==='semi'),...extra.filter(c=>c.finish==='matte'),...extra.filter(c=>c.finish==='clean'),...gloss]
const tab=ref<Finish>('all')
const cards=computed(()=>tab.value==='all'?all:all.filter(c=>c.finish===tab.value))
const counts=computed(()=>({all:all.length,gloss:gloss.length,semi:extra.filter(c=>c.finish==='semi').length,matte:extra.filter(c=>c.finish==='matte').length,clean:extra.filter(c=>c.finish==='clean').length}))
</script>
<template>
 <div :style="themeVariables" class="pairs">
  <h1>의미별 아이콘 대응표</h1>
  <p>같은 의미(concept)를 왼쪽은 SVG 아이콘, 오른쪽은 입체 아이콘으로 보여 줍니다. 장표에서는 의미 이름으로 고르고 표현만 바꿉니다. · 의미 {{proposalIcons.length}}종</p>
  <AssetSetTabs v-model="tab" :counts="counts" />
  <div class="pairs__grid">
   <article v-for="c in cards" :key="c.finish+c.key">
    <div class="pairs__icons"><ProposalVisualIcon :concept="c.concept" variant="flat"/><ProposalVisualIcon :concept="c.concept" variant="illustrated" :illustration="c.illustration" :size="120"/></div>
    <h2>{{c.label}}</h2><code>{{c.code}}</code>
   </article>
  </div>
 </div>
</template>
<style scoped>
.pairs{padding:28px;background:#f5f8fb;color:#092e49;font-family:Pretendard Variable,Pretendard,sans-serif}
.pairs__grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;margin-top:20px}
.pairs article{background:white;border:1px solid #dfedf6;border-radius:10px;padding:15px}
.pairs__icons{display:flex;align-items:center;justify-content:center;gap:12px}
.pairs h2{font-size:18px}
.pairs code{font-size:12px}
</style>
