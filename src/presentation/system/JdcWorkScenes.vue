<script setup lang="ts">
import ManuscriptRelations from './ManuscriptRelations.vue'
import {manuscriptSheets} from './manuscript-layouts'

import JdcSculpture from "./JdcSculpture.vue"
import { computed, ref } from 'vue'
import { deck } from './jdc-deck'
import { presentationAssetUrl as asset } from './asset-url'
defineProps<{slide:(typeof deck)[number]}>()
const art=(name:string)=>asset('/presentation/illustrated/icons/'+name+'.png')
const mountain=asset('/presentation/samples/jeju-evening.webp')
const people=[
 ['직원','training','경력개발 계획','본인의 직무수행 이력과 필요 역량을 보고 CDP·교육훈련 계획을 세웁니다.'],
 ['부서장','people','직무부여와 평가','소속 직원의 수행 현황을 대조해 직무를 부여하고 성과·역량·다면평가 결과를 확인합니다.'],
 ['인사담당자','staffing','인사 판단','직무역량 분석정보를 승진·전보 후보 검토와 전문인력 산정에 활용합니다.']]
const registerViews=[
 {title:'지시사항 이행',columns:['업무 단계','등록 주체','남기는 기록'],rows:[['지시사항 배정','지정 부서·담당자','담당 과제 확인'],['이행 중','담당자','진행 경과 입력'],['이행 완료','담당자','최종 결과 등록']],result:'진행 경과와 최종 결과를 성과 현황과 함께 확인'},
 {title:'부서별 제출 현황',columns:['자료 유형','등록 주체','확인할 내용'],rows:[['부서 회의자료','제출 대상 부서','지정 양식 · 기간 내 등록'],['유관기관 요구자료','담당 부서','제출 여부 · 최신 자료'],['부서별 취합','취합 담당자','지정된 부서 순서로 자료 정리']],result:'지정 부서 순 일괄 내려받기'},
 {title:'자료 변경 이력',columns:['확인 순서','대상','검토 내용'],rows:[['등록 여부 확인','제출 대상 부서','부서별 등록 여부 대조'],['변경 내역 조회','제출 후 수정한 자료','변경된 내용 확인'],['최종 자료 취합','취합 담당자','부서 순서에 맞춰 정리']],result:'제출 후 바뀐 자료까지 확인해 취합'}]
const registerIndex=ref(1)
const register=computed(()=>registerViews[registerIndex.value])
const lessons=[
 {role:'직원',topic:'조회·신청',steps:['본인 정보 조회','근태 신청','평가 입력'],book:'직원용 화면 매뉴얼',icon:'user-experience'},
 {role:'부서장',topic:'직무부여·평가',steps:['직무 부여','평가 현황 확인','소속 직원 평가'],book:'부서장용 평가 매뉴얼',icon:'people'},
 {role:'인사담당자',topic:'인사 운영',steps:['교육 운영·승인','근태·연차촉진 후속 처리','승진·전보 후보 비교'],book:'인사포털 운영 매뉴얼',icon:'staffing'},
 {role:'성과담당자',topic:'지표·평가 운영',steps:['지표 등록','평가 운영','연간 업무 주기 실습'],book:'성과관리 업무 매뉴얼',icon:'performance-target'},
 {role:'시스템 관리자',topic:'복구·보안',steps:['관리·보안 절차 확인','백업·장애복구 시연','운영자가 직접 수행'],book:'운영 매뉴얼 · 장애 대응 절차서',icon:'infrastructure'}]

const handoffActions=[
 ['설계 검토','기능별 변경·복구 방법 검토','설계 결정 · 운영 의견'],
 ['테스트 참여','재발 결함을 점검 목록에 등록','시나리오별 조치 기록'],
 ['인수인계','인계 자료를 항목별로 확인','항목별 인계 확인서'],
 ['장애 조치·보고','지정 기한 내 복구·결과 보고','JDC 장애 처리 결과'] ]
const transfers=[
 ['업무 화면','현행 인사·성과 업무와 처리 순서','업무 분석·재설계','새 화면에서 인사·성과 업무 연속 처리','user-experience'],
 ['운영·평가자료','클라우드 평가자료와 협의된 운영자료','데이터 이관','직원별 점수와 조직개편 전후 이력 조회','converted-data'],
 ['사용자 지원','기존 시스템의 화면과 업무 절차','역할별 교육','사용자·운영자에게 업무 맞춤 매뉴얼 제공','training']]
</script>
<template>
<div class="scene" :data-kind="slide.id">
 <template v-if="slide.id==='01-04'">
  <div class="orbit"><div class="core"><JdcSculpture icon="organization" tone="jade" /><small>공통 데이터</small><strong>직무 · 역량 · 이력</strong></div>
   <div class="spokes"><div v-for="[who,icon,action,detail] in people" :key="who"><img :src="art(icon)" alt=""><b>{{who}}<small>{{action}}</small></b><p>{{detail}}</p></div></div></div>
  <div class="signal"><b>전사 성과관리</b><span>경영전략</span>→<span>경영평가</span>→<span>내부성과평가</span>→<span>개인성과</span></div><p class="note">조직과 개인의 목표·실적을 함께 모니터링하고, 보고·피드백과 실적 예측에 활용합니다.</p>
 </template>
 <template v-else-if="slide.id==='01-05'">
  <div class="intake-desk"><header><div><small>담당자 화면 예시</small><h3>기관 자료 취합 데스크</h3></div><nav aria-label="기관 업무 화면 선택"><button v-for="(v,i) in registerViews" :key="v.title" :aria-pressed="registerIndex===i" @click="registerIndex=i">{{v.title}}</button></nav></header>
   <div class="intake-body" aria-live="polite"><h4 class="intake-view-title">{{register.title}}</h4>
    <div v-if="registerIndex===1" class="collection-book">
     <section class="submission-page"><h5>부서에서 올리는 자료</h5>
      <dl><div v-for="row in register.rows.slice(0,2)" :key="row[0]"><dt>{{row[0]}}</dt><dd><b>{{row[1]}}</b><span>{{row[2]}}</span></dd></div></dl>
     </section>
     <div class="book-rings" aria-hidden="true"><i></i><i></i><i></i></div>
     <section class="compiled-page"><span class="folder-tab">취합본</span><small>취합 담당자</small><h5>부서순 통합 자료집</h5>
      <ol><li>대상 부서별 등록 여부 확인</li><li>제출 후 변경된 자료 대조</li><li>지정한 부서 순서로 정리</li></ol>
      <div class="collection-output"><span aria-hidden="true">↓</span> 최종 자료 일괄 내려받기</div>
     </section>
    </div>
    <ol v-else class="register-timeline"><li v-for="(r,i) in register.rows" :key="r[0]"><span>{{i+1}}</span><h4>{{r[0]}}</h4><small>{{r[1]}}</small><p>{{r[2]}}</p></li></ol>
   </div>
  </div>
 </template>
 <template v-else-if="slide.id==='01-06'">
  <div class="bridgehead"><b>현행 시스템</b><span>재구축·전환</span><strong>신규 시스템</strong></div>
  <div v-for="[name,from,how,to,icon] in transfers" :key="name" class="crossing"><div><JdcSculpture :icon="icon" tone="jade" /><span><b>{{name}}</b>{{from}}</span></div><em>{{how}}　→</em><strong>{{to}}</strong></div>
  <p class="note">평가자료는 기존 클라우드 서비스에서 옮기고, 운영자료의 이관 범위는 JDC와 협의합니다.</p>
 </template>
 <template v-else-if="slide.id==='02-02'">
  <div class="experience">
   <aside class="experience-poster" :style="{'--coast':'url('+mountain+')'}">
    <div class="poster-copy"><small>에스게이트 성과관리 솔루션</small><strong class="poster-number">150<span>여 개</span></strong><h3>공공기관 구축 경험</h3></div>
    <div class="poster-object" aria-hidden="true"><span></span><img :src="asset('/presentation/illustrated/icons/studio/performance-target.webp')" alt=""></div>
    <p class="poster-credit">자사 제품 소개 기준</p>
   </aside>
   <div class="experience-record">
    <section class="reference-projects"><h3>공공기관에 적용한 성과모델</h3><dl><div><dt>한국공항공사</dt><dd>성과관리시스템 1·2차 재구축</dd></div><div><dt>한국소방산업기술원</dt><dd>인사성과관리시스템 재구축</dd></div></dl><p>두 기관에서 적용한 모델을 바탕으로 상위 목표와 하위 목표의 연결 규칙을 설계합니다.</p></section>
    <section class="experience-detail"><h4>현행 평가데이터</h4><p>기존 SaaS의 구조·코드를 대조해 직원별 평가 이력이 이어지는지 확인합니다.</p></section>
    <section class="experience-detail"><h4>JDC 제도 설계 인력</h4><p>직무중심 로드맵 수립 경험을 가진 책임자와 전년도 컨설팅 참여 인력이 개발 전 설계안을 감수합니다.</p></section>
   </div>
  </div>
 </template>
 <template v-else-if="slide.id==='03-02'">
  <ManuscriptRelations :sheet="manuscriptSheets.merge"/>
  <div class="decision"><JdcSculpture icon="approval-workflow" tone="amber" /><div><small>제도 쟁점 처리</small><h3>등록 후 <em class="hours">48시간</em> 안에 3자 결정</h3><p>컨설턴트·설계자·개발 리더가 결정하고 JDC 승인 후 설계 문서와 변경 이력에 반영합니다.</p></div><b>주 1회<small>PM 정례 협의</small></b></div>
 </template>
 <template v-else-if="slide.id==='03-03'">
  <div class="change-calendar"><header><b>8개월 구축 일정</b><span>착수 시 JDC와 평가 시작일·종료일 확인</span></header>
   <div class="date-axis"><section><span>평가 진행 중</span><h3>전환 제외</h3><p>경영평가 · 내부성과평가 · 개인평가</p></section><section><span>평가 기간 밖</span><h3>전환 가능 구간</h3><p>리허설과 병행 검증 시간을 역산해 JDC와 오픈일 확정</p></section></div>
   <div class="checkgate"><JdcSculpture icon="data-quality" tone="jade"/><div><small>병행 검증 종료 조건</small><h3>현행·신규의 평가 이력을 대조한 뒤 승인</h3><p>현행 SaaS와 신규 시스템을 함께 운영합니다. 검증 기간과 종료 조건은 착수 때 정합니다.</p></div></div></div>
   <div class="signal"><b>일정이 바뀌면</b><span>마일스톤 영향 점검</span>→<span>대안 일정 제시</span>→<span>JDC 협의·이력 반영</span></div>
 </template>
 <template v-else-if="slide.id==='03-04'">
  <div class="programme"><header><JdcSculpture icon="training" tone="amber"/><div><small>오픈 전 교육</small><h3>내 업무로 익히는 실습 과정</h3></div></header>
   <div class="programme-body"><section v-for="(group,i) in [[0,1],[2,3],[4]]" :key="i"><div class="group-caption"><b>{{['사용자','업무 담당자','운영 관리자'][i]}}</b><small>{{['직원·부서장별 매뉴얼','인사·성과 운영 매뉴얼','운영·장애 절차서'][i]}}</small></div><dl><div v-for="j in group" :key="j"><dt>{{lessons[j].role}}</dt><dd>{{lessons[j].steps.join('　›　')}}</dd></div></dl></section></div>
  </div><div class="after-training"><b>오픈 직후</b><span><strong>사용법 문의</strong> FAQ 등록 · 반복 문의는 교재에 반영</span><span><strong>시스템 오류</strong> 담당자 배정 · 조치 기록 인계</span></div>
 </template>
 <template v-else-if="slide.id==='03-05'">
  <div class="handover"><div class="handover-top"><div><small>구축 단계부터 참여</small><h3>구축팀과 유지보수 조직의 공동 검토</h3></div><img :src="art('operations-handover')" alt=""></div>
  <div class="handover-grid"><svg class="handover-ribbon" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 0 72 C 100 72 140 20 240 42 S 396 89 503 54 S 642 22 730 45 S 887 85 996 14" fill="none" stroke="#2d758a" stroke-width="9"/><path d="M 0 69 C 100 69 140 17 240 39 S 396 86 503 51 S 642 19 730 42 S 887 82 996 11" fill="none" stroke="#8de1d5" stroke-width="5"/></svg><div v-for="(item,i) in handoffActions" :key="item[0]"><em>{{i+1}}</em><JdcSculpture :icon="['workflow-design','testing','operations-handover','maintenance'][i]" :tone="i===0?'amber':i===1?'jade':'blue'" /><h4>{{item[0]}}</h4><p>{{item[1]}}</p><b class="record-tag">{{item[2]}}</b></div></div></div>
  <div class="signal"><b>오픈 시 인계 목록</b><span>운영 매뉴얼</span><span>소스·설정 정보</span><span>장애 대응 절차</span></div>
 </template>
 <template v-else-if="slide.id==='03-06'">
  <div class="service-road"><section><small>오픈 직후</small><h3>안정화</h3><b>구축 인력</b><p>문의와 오류를 분류해 처리하고 건별 이력을 남깁니다. 미결·반복 오류는 주간 보고와 FAQ에 반영합니다.</p></section>
  <section class="service-contract"><small>검수 완료일부터</small><h3>무상하자보수 <em>1년</em></h3><b>유지보수 조직</b><p>제안사 비용으로 JDC 지정 기한 안에 장애를 복구하고 처리 결과를 보고합니다.</p><JdcSculpture icon="quality" tone="amber"/></section>
  <section><small>무상 기간 종료 전 협의</small><h3>유상 유지보수</h3><b>PM · 유지보수 조직</b><p>구현 기능별 서비스 범위와 요율을 제시합니다. 개선 요청은 JDC 승인 후 반영합니다.</p></section></div>
  <div class="signal"><b>운영 기록 인계</b><span>건별 조치 대장</span>→<span>복구·결과 보고</span>→<span>동일 대장으로 이력 관리</span></div>
 </template>
</div>
</template>
<style scoped src="./jdc-work-scenes.css"></style>

