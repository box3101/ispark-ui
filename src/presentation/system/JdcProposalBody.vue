<script setup lang="ts">
import ManuscriptRelations from './ManuscriptRelations.vue'
import {manuscriptSheets} from './manuscript-layouts'

import JdcSculpture from "./JdcSculpture.vue"
import JdcFinalChapters from "./JdcFinalChapters.vue"
import JdcPortalStrategy from './JdcPortalStrategy.vue'
import JdcMigration from './JdcMigration.vue'
import JdcConsulting from './JdcConsulting.vue'
import JdcWorkScenes from './JdcWorkScenes.vue'
import {deck} from './jdc-deck'
import {presentationAssetUrl as asset} from './asset-url'

defineProps<{slide:(typeof deck)[number]}>()
const art=(name:string)=>asset('/presentation/illustrated/icons/'+name+'.png')
const strategies=['병행 일정','제도 정합','데이터 이관','인사포털','성과관리']
const mapping=[
 {task:'인사·근태 포털',links:[4],detail:'근태 신청·연차촉진 신규 개발과 현업 사전 검증'},
 {task:'성장·성과 통합',links:[2,4,5],detail:'직무코드로 역량·교육을 연결하고 개인성과까지 연계'},
 {task:'과제·자료 관리',links:[5],detail:'지시사항은 기한별로 추적하고 기관자료는 부서 순으로 취합'},
 {task:'재구축·전환',links:[1,3],detail:'평가주기에 맞춘 이관·병행 검증과 오픈 전 교육'}]
</script>
<template>
<div class="proposal">
 <template v-if="slide.id==='01-02'">
  <div class="rationale"><b>재구축 배경</b><span>노후 인사·성과 시스템</span><i>＋</i><span>직무성과 컨설팅 결과 반영</span><strong>계약 후 240일</strong></div>
  <ManuscriptRelations :sheet="manuscriptSheets.systems"/>
  <div class="joint"><span>두 시스템을 관통하는 네 과제</span></div>
  <div class="taskband"><div v-for="(t,i) in slide.items[2].phrases" :key="t"><JdcSculpture :icon="['user-experience','evaluation-criteria','deliverable','converted-data'][i]" :tone="i===0?'amber':i===1?'jade':'blue'" /><b>{{t}}</b></div></div>
  <small class="citation">제안요청서 3~4쪽 · 사업 목적과 과업범위를 기준으로 제안팀이 네 과제로 정리</small>
 </template>
 <template v-else-if="slide.id==='01-03'">
  <div class="employee-spread">
   <div class="employee-file">
    <header><span>직원용 통합 포털</span><h3>나의 인사·근태</h3><p>평가 · 교육 · 직무 · 근태</p></header>
    <div class="file-leaf"><img :src="art('user-experience')" alt=""><div><strong>인사·급여 조회</strong><p>내 인사정보와 급여 내역을<br>한곳에서 확인합니다.</p></div></div>
   </div>
   <div class="employee-actions">
    <div class="action-slip"><small>직원 신청</small><h4>근태 신청서</h4><p>휴가 · 유연근무 · 초과근무</p><b>취업규칙 기준 적용</b></div>
    <div class="plan-slip"><i aria-hidden="true"></i><small>직원 제출</small><h4>연차 사용계획</h4><p>기존 사용계획 제출 절차 유지</p></div>
   </div>
   <aside class="leave-review"><div class="review-art"><JdcSculpture icon="calendar-notice" tone="amber" /></div><small>관리자 업무</small><h3>연차촉진<br>대상 선별</h3>
    <ol><li><b>근속기간</b> 확인</li><li><b>연차 발생·사용</b> 내역 대조</li><li><b>촉진 대상과 처리 현황</b> 확인</li></ol></aside>
  </div>
 </template>
 <template v-else-if="slide.id==='02-03'">
  
  <div class="wiring">
   <div class="wire-titles"><b>사업 핵심 과제</b><b>발표에서 다루는 전략 · 장</b></div>
   <div class="wiring-field">
    <div class="task-list"><div v-for="r in mapping" :key="r.task"><strong>{{r.task}}</strong><p>{{r.detail}}</p></div></div>
    <svg class="wire-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g v-for="(r,i) in mapping" :key="r.task"><path v-for="n in r.links" :key="n" :d="'M0 '+(12.5+i*25)+' C 40 '+(12.5+i*25)+' 60 '+(n*20-10)+' 100 '+(n*20-10)" :stroke="['#b96a20','#2a75a4','#5d6b9e','#117a70'][i]" /></g></svg>
    <div class="strategy-list"><div v-for="(s,i) in strategies" :key="s"><b>{{i+1}}</b><strong>{{s}}</strong><span>{{i+3}}장</span></div></div>
   </div>
  </div>
  <div class="compact-map"><div v-for="r in mapping" :key="r.task"><strong>{{r.task}}</strong><b>{{r.links.map(n=>'전략 '+n+' '+strategies[n-1]).join(' · ') || '담당 장 협의'}}</b><p>{{r.detail}}</p></div></div>
  <p class="citation">7장 통합성과관리에서 지시사항의 등록·종결과 내부자료의 제출·취합 절차를 확인할 수 있습니다.</p>
 </template>
 <JdcFinalChapters v-else-if="Number(slide.chapter) >= 7" :slide="slide" />
 <JdcPortalStrategy v-else-if="slide.chapter==='06'" :slide="slide" />
 <JdcMigration v-else-if="slide.chapter==='05'" :slide="slide" />
 <JdcConsulting v-else-if="slide.chapter==='04'" :slide="slide" />
 <JdcWorkScenes v-else :slide="slide" />
</div>
</template>
<style scoped src="./jdc-proposal-body.css"></style>

