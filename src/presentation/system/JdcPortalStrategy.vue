<script setup lang="ts">
import ManuscriptRelations from './ManuscriptRelations.vue'

import ReviewScenes from './ReviewScenes.vue'
import {manuscriptSheets} from './manuscript-layouts'
import {presentationAssetUrl as asset} from './asset-url'
import type {deck} from './jdc-deck'
defineProps<{slide:(typeof deck)[number]}>()
const art=(n:number)=>asset('/presentation/strategy-four/scene-'+n+'.webp')
const staffRoles=[
 ['직원','현재 직무 → 희망 직무','경력·자격·교육을 근거로 역량 수준을 확인하고, 경력 경로 등록과 교육 신청으로 이어갑니다.'],
 ['부서장','직무 승인 → 평가','소속 직원의 현재 직무를 승인하고 직무부여·성과측정·평가 현황을 확인합니다.'],
 ['인사담당자','후보자 비교 → 인사 판단','직무별 역량 보유 현황을 비교해 승진·전보·전문인력을 검토합니다.']]
</script>
<template><div class="folio4" :data-page="slide.id">
 <template v-if="slide.id==='06-02'">
  <div class="code-map"><div class="hero-object"><img :src="art(1)" alt=""><strong>직무 코드</strong></div><div class="code-notes"><section><small>기준을 세우다</small><h3>직무분류와 기술서를 같은 코드로</h3><p>직무·사업·조직 단위 분류, 경력·교육·자격·전공 요건과 코드 변경 이력을 관리합니다.</p></section><section><small>기록을 연결하다</small><h3>역량 · 교육 · 경력 · 평가</h3><p>평가 이력에 직무별 역량과 교육이수·경력이력을 연결해 개념·논리·물리 모델로 설계합니다.</p></section></div></div>
  <div class="result"><b>직원별 산출 정보</b><span>현재 직무의 역량 현황</span><i>＋</i><span>희망 직무로 가는 경력개발 경로</span></div>
 </template>
 <template v-else-if="slide.id==='06-03'">
  <ReviewScenes :sheet="manuscriptSheets.capacity"/>
  <p class="foot"><b>직무 가치 평가</b> 직무전문가가 대상과 기준을 정하고 AHP 쌍대비교로 직무별 결과를 산출합니다.</p>
 </template>
 <template v-else-if="slide.id==='06-04'">
  <div class="role-spread"><div class="identity"><img :src="art(3)" alt=""><b>같은 직무역량 정보</b><span>역할별 공개 범위 적용</span></div><div class="role-lines"><section v-for="([who,action,detail]) in staffRoles" :key="who"><small>{{who}}</small><div><h4>{{action}}</h4><p>{{detail}}</p></div></section></div></div>
  <p class="foot"><b>3개월 차 현업 검증</b> 인재개발처와 현업이 직무관리·CDP·교육관리 프로토타입을 워크숍에서 확인합니다.</p>
 </template>
 <template v-else-if="slide.id==='06-05'">
  <ManuscriptRelations :sheet="manuscriptSheets.orbit"/>
 </template>
 <template v-else-if="slide.id==='06-06'">
  <div class="appraisal"><div class="appraisal-head"><div><small>개인 평가 운영</small><h3>실적보고서 한 건이 평가로 이어지는 과정</h3></div><img :src="art(5)" alt=""></div><div class="review-rows"><section><b>평가기준 설정</b><p>직위·직급별 평가군과 1·2차 평가자, 반영 비율을 정합니다.</p><em>개인·부서 지표 연계</em></section><section><b>실적보고서 제출</b><p>등록기간에 보고서와 증빙을 제출하면 상급자가 승인하거나 반려합니다.</p><em>제출·승인 현황 확인</em></section><section><b>1·2차 평가</b><p>보고서를 조회해 항목·척도별로 평가하고 평균·표준편차를 조정합니다.</p><em>반영 비율로 결과 산출</em></section></div></div>
 </template>
 <template v-else-if="slide.id==='06-07'">
  <div class="score-engine"><div class="score-input"><small>평가별 결과</small><b>성과평가</b><b>역량평가</b><b>다면평가</b></div><div class="score-art"><img :src="art(6)" alt=""></div><div class="score-output"><small>평가군 기준 적용</small><h3>하나의 종합 등급</h3><p>근무이력과 평가군 기준에 따라 점수를 보정하고 사유를 남깁니다.</p><b>반영비율 적용 → 순위·등급 배분</b></div></div>
  <p class="foot"><b>개별 결과 확인</b> 조회기간을 지정해 개인 등급을 확인하고 수습·인턴·승진다면자 평가의 세부·합산 결과도 관리합니다.</p>
 </template>
 <template v-else-if="slide.id==='06-08'">
  <div class="leave-register">
   <header><div><small>인사담당자 업무 예시 · SFR-002 / SFR-018</small><h3>직원별 연차촉진 처리대장</h3></div><div class="leave-balance"><b>잔여 일수</b><span>발생 연차 − 승인된 휴가 사용일</span></div></header>
   <div class="leave-register-body">
    <section class="leave-events"><h4>통보 전후에 남기는 기록</h4><ol>
     <li><strong>대상 확정</strong><p>근속 1년 미만·이상으로 나눠 차수별 명단을 확정하고 제외·수정 사유를 기록합니다.</p></li>
     <li><strong>서면 통보</strong><p>잔여 일수와 제출 기한을 개별 통보하고, 메일·전자문서 발송 일시와 결과를 남깁니다.</p></li>
     <li><strong>회신 추적</strong><p>기한 전 미제출자에게 알림을 보내고 부서별 제출 현황을 확인합니다.</p></li>
    </ol></section>
    <section class="leave-outcomes"><h4>기한이 지나면 어떻게 처리하나?</h4>
     <div><b>계획서 제출</b><p>직원이 입력한 사용 예정일과 휴가사용 계획서를 직원별 서류철에 보관합니다.</p></div>
     <div><b>미회신</b><p>JDC 기준으로 사용시기를 지정합니다. 담당자 확인 후 통보서를 발송하고 휴가 일정에 등록합니다.</p><small>지정일 출근이 확인되면 노무수령 거부 통보를 발송·보관</small></div>
    </section>
   </div>
   <footer><b>결과 보고</b><span>직원별 촉진 서류 조회·출력</span><span>연도·부서·근속 구분별 시행률과 미사용 연차 집계</span></footer>
  </div>
 </template>
 <template v-else>
  <div class="new-portal"><header><div><small>직원 화면 재설계 예시</small><h3>업무 흐름에 맞춰 메뉴를 다시 구성합니다</h3></div></header><div class="portal-fold"><img :src="art(8)" alt=""><div><section><b>현행 업무 확인</b><p>인사·성과의 모든 기능을 분석하고 미사용·중복 항목은 담당자 협의 후 제외합니다.</p></section><section><b>메뉴·화면 설계</b><p>전년도 컨설팅에서 정한 제도를 업무 절차에 연결하고 역할별 메뉴를 활성화합니다.</p></section><section><b>사용 환경 검토</b><p>요구 환경인 Windows 10 이상, Chrome·Edge·IE 11 이상을 기준으로 검토하고 오류 안내를 표준화합니다.</p></section></div></div></div>
 </template>
</div></template>
<style scoped src="./jdc-portal-strategy.css"></style>
