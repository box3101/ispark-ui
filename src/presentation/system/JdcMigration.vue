<script setup lang="ts">
import TransitionSteps from './TransitionSteps.vue'
import {presentationAssetUrl as asset} from './asset-url'
import {manuscriptSheets} from './manuscript-layouts'
import type {deck} from './jdc-deck'
import JdcSculpture from './JdcSculpture.vue'
defineProps<{slide:(typeof deck)[number]}>()
const custody=[
 ['추출','지정 작업자','서약 후 권한을 부여하고 확정 항목만 추출','승인·서약 기록'],
 ['전송·저장','접근 제한','파일과 전송 구간을 암호화하고 지정 작업자만 접근','암호화 파일'],
 ['작업 기록','단계별 점검','작업자·일시·건수를 기록하고 무단 접근과 누락을 확인','작업 로그'],
 ['파기 보고','JDC 확인','종결 확인 후 임시·추출 파일을 전량 파기','파기 확인서']]
</script>
<template><div class="migration">
 <template v-if="slide.id==='05-02'"><header class="migration-head"><JdcSculpture icon="converted-data" tone="jade"/><div><small>평가 이력 전환</small><h3>원천 코드부터 직원별 점수까지 대조합니다</h3></div></header>
 <TransitionSteps :sheet="manuscriptSheets.transition"/></template>
 <template v-else-if="slide.id==='05-03'">
  <div class="architecture"><div class="layer-drawing" aria-hidden="true"><svg viewBox="0 0 310 246" preserveAspectRatio="xMidYMid meet">
   <ellipse cx="147" cy="209" rx="113" ry="19" fill="#12343b" opacity=".32"/>
   <g v-for="(y,i) in [116,91]" :key="y" :transform="'translate(0 '+y+')'"><path d="M29 52 145 4 279 49 160 101Z" :fill="i?'#9edaca':'#67ad9e'"/><path d="M29 52 160 101 160 116 29 67Z" fill="#387e78"/><path d="M160 101 279 49 279 64 160 116Z" fill="#245861"/><path d="m55 51 89-35 111 35-95 39Z" fill="none" stroke="#efffef" opacity=".8"/></g>
   <path d="M81 94v33m79-17v42m75-61v34" stroke="#ffd292" stroke-width="2" stroke-dasharray="4 4"/>
   <path d="M29 67 145 19 279 64 160 116Z" fill="#c6ebff" fill-opacity=".88" stroke="#d9ffff" stroke-width="2"/><path d="M29 67 160 116v8L29 75Z" fill="#78b6c7"/><path d="m160 116 119-52v8l-119 52Z" fill="#518d9f"/>
   <g stroke="#347a8c" stroke-width="3" stroke-linecap="round"><path d="m82 62 61-25m-44 33 61-26m-43 32 61-26"/></g><g fill="#cb8646"><path d="m162 79 10-4V59l-10 4Z"/><path d="m177 73 10-4V46l-10 4Z"/><path d="m192 67 10-4V33l-10 4Z"/></g>
  </svg></div><div class="layer-labels"><section><small>조회·집계 영역</small><h3>직원별 이력과 조직·연도별 집계</h3><p>자주 쓰는 조회 경로에 맞춰 키·인덱스·분할 기준을 정합니다.</p></section><section><small>원천 보관 영역</small><h3>평가 당시 소속 그대로 보존</h3><p>연도·평가종류·직원으로 이력을 식별해 조직개편 전후 기록을 잇습니다.</p></section></div></div>
  <div class="architecture-notes"><p><b>테이블 설계</b>공통 기준정보와 확장·신규 항목을 분리해 원천에 대응</p><p><b>초기값 관리</b>설정값과 적재값의 원천을 표시하고 JDC 대조 후 이력 관리</p></div><div class="model-check"><b>성능 확인</b> 모의 적재 후 조회·집계 지연 구간을 점검합니다.</div>
 </template>
 <template v-else>
  <div class="custody-case"><div class="chain-log"><header><small>이관 데이터 관리</small><h3>파기 전까지 남기는 기록</h3></header><ol><li v-for="([name,,action,record],i) in custody.slice(0,3)" :key="name"><span>{{String(i+1).padStart(2,'0')}}</span><div><h4>{{name}}</h4><p>{{action}}</p><strong>{{record}}</strong></div></li></ol></div><div class="certificate-mat"><div class="certificate"><small>이관 종결 서류 예시</small><h3>파기 확인서</h3><p>이관 종결 확인 후 임시 데이터와 추출 파일을 전량 파기하고 결과를 제출합니다.</p><dl><div><dt>대상</dt><dd>임시 데이터 · 추출 파일</dd></div><div><dt>기록 항목</dt><dd>파기 일시 · 파기 방법</dd></div><div><dt>제출처</dt><dd>제주국제자유도시개발센터</dd></div></dl><b>JDC 확인</b></div></div></div>
 </template>
</div></template>
<style scoped>
.migration{display:grid;gap:1.5cqw;color:#163e4b;font-size:max(15px,1.6cqw);line-height:1.45}.migration :is(h3,h4,p,ol){margin:0}.migration h3{font-size:2.4cqw;color:#174e59}.migration h4{font-size:1.85cqw}.migration small{font-size:max(12px,1.28cqw);font-weight:650}.migration-head,.custody header{display:flex;align-items:center;gap:1.2cqw;--object:7.8cqw}.move-list{list-style:none;display:grid;grid-template-columns:repeat(5,1fr);padding:0;gap:.9cqw}.move-list li{display:flex;flex-direction:column;position:relative;border-top:.35cqw solid #479484;background:linear-gradient(#e2f2ea,#f6fbf8);padding:1cqw;border-radius:.45cqw}.move-list li:nth-child(4){background:#fff2d9;border-color:#d38d3e}.move-list li>b{font:italic 3.6cqw/1 Georgia;color:#216c65}.move-list h4{margin:.7cqw 0 .4cqw}.move-list p{flex:1}.move-list strong{display:block;margin-top:.9cqw;padding-top:.65cqw;border-top:1px solid #b1cbc3;font-size:max(13px,1.4cqw)}.model{display:grid;grid-template-columns:.8fr 1.2fr;gap:2cqw}.model aside{--object:8cqw;padding:1.5cqw 2cqw;background:linear-gradient(135deg,#164a52,#14374c);color:#fff;border-radius:1cqw}.model aside small{display:block}.model aside h3{color:#ffe2a6;line-height:1.18;margin:.5cqw 0 1cqw}.model main{display:grid;align-content:center;gap:1.4cqw}.model main section{border-left:.35cqw solid #5a9b90;padding:.6cqw 1.2cqw;background:#ecf4f1}.model main h4{margin-bottom:.5cqw}.model-check{padding:1cqw 1.3cqw;background:#e0eee7}.model-check b{margin-right:1cqw}.custody{background:#fff;border:1px solid #bfd4ce;border-radius:.9cqw;padding:1.1cqw 1.6cqw}.custody ol{padding:0;list-style:none}.custody li{display:grid;grid-template-columns:2.4cqw 17% 1fr 20%;gap:1cqw;align-items:center;padding:.8cqw 0;border-top:1px solid #c4d5d1}.custody li>b{border-radius:50%;background:#1e6661;color:white;text-align:center}.custody li strong{color:#195b57;background:#edf5eb;padding:.45cqw .7cqw}.custody li small{color:#45656a}
@container(max-width:620px){.migration{font-size:14px}.migration h3{font-size:18px}.migration h4{font-size:16px}.move-list,.model{grid-template-columns:1fr}.move-list li{display:grid;grid-template-columns:18px 95px 1fr;gap:4px 7px}.move-list strong{grid-column:2/4}.move-list li>b{font-size:21px}.model aside br{display:none}.custody li{grid-template-columns:20px 66px 1fr}.custody li strong{grid-column:3}.custody header,.migration-head{--object:42px}}
</style>

<style scoped src="./jdc-migration-scenes.css"></style>
