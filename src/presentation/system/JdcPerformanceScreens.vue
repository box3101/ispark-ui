<script setup lang="ts">
import ManuscriptRelations from './ManuscriptRelations.vue'

import ReviewScenes from './ReviewScenes.vue'
import {manuscriptSheets} from './manuscript-layouts'
import {ref} from 'vue'
import {presentationAssetUrl as asset} from './asset-url'
defineProps<{id:string}>()
const level=ref(0)
const views=[
 ['전사','전략목표별 달성률','경영진이 전사목표와 경영평가 대응 현황을 함께 확인합니다.'],
 ['부서','목표 대비 월별 실적','부서장이 조직성과도에서 담당 지표의 목표와 실적 추이를 대조합니다.'],
 ['개인','직원별 KPI 실적','개인 지표를 열어 해당 직원의 실적이 조직목표에 기여한 부분을 확인합니다.']]
const art=(n:number)=>asset('/presentation/batdam-evidence/'+n+'.webp')
</script>
<template>
<div class="plate">
 <template v-if="id==='07-02'"><ManuscriptRelations :sheet="manuscriptSheets.tiers"/><footer><b>실적 1회 입력</b><span>지표 대응표에 따라 경영평가와 내부성과평가에 함께 반영</span></footer></template>
 <template v-else-if="id==='07-03'"><div class="cockpit"><header><b>성과 조회</b><nav aria-label="성과 조회 범위"><button v-for="([name],i) in views" :key="name" :aria-pressed="level===i" @click="level=i">{{name}}</button></nav></header><div class="readout" aria-live="polite"><img :src="art(2)" alt=""><div><small>{{views[level][0]}} 성과</small><h3>{{views[level][1]}}</h3><p>{{views[level][2]}}</p></div></div></div><div class="dispatch"><section><small>이사장 지시</small><b>담당 배정 → 기한 알림 → 결과 확인</b></section><section><small>기관 자료</small><b>제출기한 설정 → 부서순 취합</b></section><section><small>인사포털</small><b>확정 결과 → 승진·전보 후보 비교</b></section></div></template>
 <ReviewScenes v-else-if="id==='07-04'" :sheet="manuscriptSheets.sum"/>
 <template v-else-if="id==='07-05'"><ReviewScenes :sheet="manuscriptSheets.quarter"/><footer><b>평가 자료실</b><span>{{manuscriptSheets.quarter.result}}</span></footer></template>
 <template v-else><ReviewScenes :sheet="manuscriptSheets.branch"/><footer><b>사용 환경</b><span>Windows 11 · Edge · Chrome</span></footer></template>
</div>
</template>
<style scoped>
.plate{font-size:max(14px,1.6cqw);color:#1c4044;line-height:1.48}.plate h3,.plate h4,.plate p{margin:0}.plate h3{font-size:2.75cqw;line-height:1.2}.plate h4{font-size:2.05cqw;line-height:1.3}.plate small{font-size:max(12px,1.25cqw);font-weight:740;color:#337364}.plate img{object-fit:contain;mix-blend-mode:multiply}.plate footer,.definition{display:flex;align-items:center;gap:1.8cqw;padding:1.1cqw 1.6cqw;margin-top:1cqw;background:#e5eee7;border-block:1px solid #b6cac3}.plate footer b,.definition b{flex:none;color:#1b5f55}
.cascade{display:grid;grid-template-columns:26% 1fr;gap:2cqw;align-items:center}.cascade aside{text-align:center;color:#30594c}.cascade img{width:100%;display:block}.levels{display:grid;gap:.7cqw}.levels section{margin-left:calc(var(--level)*2.8cqw);display:flex;align-items:center;gap:1cqw;padding:.7cqw 1.2cqw;background:#edf2e9;border-left:.5cqw solid #318376;box-shadow:0 .32cqw 0 #b5c8b8}.levels section:nth-child(2){background:#e6eff2;border-color:#3c788e}.levels section:last-child{background:#faf0da;border-color:#b07c35}.levels em{writing-mode:vertical-rl;font-style:normal;font-weight:800;letter-spacing:.16em;border-right:1px solid #bac8bb;padding-right:.65cqw}.levels h4,.levels b{display:inline}.levels b{margin-left:1cqw;font-size:1.45cqw}.levels p{margin-top:.2cqw}
.cockpit{background:#153f48;border-radius:.9cqw;padding:1.4cqw 2cqw;box-shadow:0 .4cqw 0 #849c98}.cockpit header,.report header{display:flex;align-items:center;gap:1cqw}.cockpit header{justify-content:space-between;color:white;border-bottom:1px solid #66837f;padding-bottom:.8cqw}.cockpit nav{display:flex;gap:.5cqw}.cockpit button{font:inherit;padding:.3cqw 1.2cqw;border-radius:2cqw;border:1px solid #86ada7;background:transparent;color:white;cursor:pointer}.cockpit button[aria-pressed=true]{background:#ffe0a8;color:#263d3a}.readout{display:flex;align-items:center;gap:2cqw;background:#fbf7ec;margin-top:1cqw;padding:.9cqw 2cqw}.readout img{width:12cqw;height:12cqw}.readout h3{margin:.3cqw 0}.dispatch{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2cqw;margin-top:1.7cqw}.dispatch section{border-top:3px solid #447970;padding:.65cqw}.dispatch small,.dispatch b{display:block}
.definition{margin:0;background:#183e46;color:white}.definition b{color:#fcd094}.equation{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:2.1cqw 0;gap:1cqw}.equation section{align-self:stretch;background:linear-gradient(140deg,#edf5ef,#d3e6dd);border-top:.45cqw solid #428875;padding:1.7cqw;border-radius:.35cqw .35cqw 1.5cqw .35cqw;box-shadow:0 .32cqw 0 #a2bdae}.equation section:last-child{background:linear-gradient(140deg,#fff9eb,#f5e5ca);border-color:#b18542}.equation h3{margin:.7cqw 0}.equation i{font:3.2cqw Georgia;color:#667f72}.plate .sum{margin:0;background:#1d5251;color:white}.sum b{color:#ffdb9e!important}
.report{padding:1.6cqw 2.2cqw;background:#fffdf5;border-left:1cqw solid #2e625c;box-shadow:0 .2cqw 0 #c0c7ba,0 .5cqw 0 #f6f1df,0 .72cqw 0 #b0bbb2}.report header{display:block}.strip{display:flex;margin:1.4cqw 0;background:#1d5357;color:white}.strip b{flex:1;text-align:center;padding:.9cqw;border-right:1px solid #759594}.fold{display:grid;grid-template-columns:1fr 1fr;gap:2.3cqw}.fold section+section{border-left:1px solid #c0c9bc;padding-left:2cqw}.fold h4{margin:.5cqw 0}
.access{display:grid;grid-template-columns:42% 1fr;gap:4cqw;align-items:stretch}.key{display:grid;justify-items:center;align-content:center;text-align:center;background:radial-gradient(ellipse at center,#fffcf4,#e9e2d3);border:1px solid #c2b69a;border-radius:7cqw 7cqw .7cqw .7cqw;padding:1cqw}.key img{width:55%;height:12cqw}.destinations{position:relative;align-self:center;display:grid;gap:1.4cqw}.destinations:before{content:'';position:absolute;top:24%;bottom:24%;left:-2.1cqw;width:2.1cqw;border:2px solid #549184;border-right:0}.destinations section{padding:1.35cqw 1.7cqw;background:#e5f0eb;border-left:.45cqw solid #317d70}.destinations section+section{background:#e8eef4;border-color:#526f90}
@container(max-width:620px){.plate h3{font-size:20px}.plate h4{font-size:17px}.levels b{display:block;font-size:13px;margin:0}.cascade,.access,.fold,.dispatch{grid-template-columns:1fr}.cascade aside,.key{display:flex;align-items:center;justify-content:flex-start;text-align:left;gap:12px}.cascade img,.key img,.readout img{width:72px;height:72px}.levels section,.destinations section,.equation section{padding:10px}.plate footer{align-items:flex-start}.fold section+section{border:0;padding:0}.equation{grid-template-columns:1fr}.equation i{text-align:center;font-size:18px}.destinations:before{display:none}.cockpit nav button{padding:5px 10px}}
</style>

