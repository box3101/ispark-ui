<script setup lang="ts">
import type {deck} from './jdc-deck'
import JdcSculpture from './JdcSculpture.vue'
defineProps<{slide:(typeof deck)[number]}>()
const records=[
 ['제도 조항','requirements-traceability','조항과 설계 의도 확인'],
 ['업무규칙','workflow-design','조항별 처리 기준 도출'],
 ['요구사항 ID','document-search','연결할 요구사항 기록'],
 ['화면·데이터','user-experience','적용 화면과 데이터 항목 지정'],
 ['감수 이력','approval-workflow','감수 의견·조치·확인일 기록']]
</script>
<template>
 <section v-if="slide.id==='04-02'" class="consult">
  <div class="consult-blueprint"><header><h3>전년도 설계를 시스템 항목으로 옮기는 법</h3><span>적용 예시</span></header>
   <div class="mapping-example"><div><small>인수한 컨설팅 산출물</small><h4>직무기술서</h4><p>직무분류와 기술서의 버전·승인일 확인</p></div><span class="map-arrow" aria-hidden="true">→</span><div><small>에스게이트 직무관리</small><h4>직무분류체계 · 직무기술서 항목</h4><p>기존 설계 의도와 연결한 코드·항목을 기준서에 기록</p></div></div>
   <div class="mapping-example secondary"><div><small>인수한 컨설팅 산출물</small><h4>역량모델</h4></div><span class="map-arrow" aria-hidden="true">→</span><div><small>개인역량평가</small><h4>역량항목 · 평가기준</h4></div></div></div>
   <div class="judgment"><section><b>유지할 때</b><p>제도와 구현 기준을 대조해 유지 사유를 기록</p></section><section><b>변경할 때</b><p>현재와 목표 차이를 분석해 보완 전후를 확인</p></section><section><b>JDC 승인 후</b><p>적용 기준서를 배포하고 조항 추적표에 연결</p></section></div>
 </section>
 <section v-else class="consult">
  <div class="audit-file"><header><div><small>인사제도 컨설팅 · CSR-001</small><h3>조항 한 건의 추적 기록</h3></div><span>설계 검토용</span></header>
   <ol class="record-chain"><li v-for="([name,icon,detail],i) in records" :key="name"><JdcSculpture :icon="icon" :tone="i===0?'amber':i===4?'jade':'blue'"/><h4>{{name}}</h4><p>{{detail}}</p></li></ol></div>
   <div class="gate"><section><small>직무역량 지표 워크숍</small><h4>누가 어떤 지표를 볼 수 있는가?</h4><p>승진·전보·전문인력 산정 지표와 직원·부서장 현황 지표별로 산식, 원천 데이터, 공개 범위를 정합니다.</p></section>
    <section><small>직무분류 · 역량모델 · CDP 설계안 감수</small><h4>개발로 넘길 수 있는가?</h4><div><b>승인</b> 기록 확인 후 개발 이관</div><div><b>미승인</b> 보완 후 컨설턴트 재감수</div></section></div>
 </section>
</template>
<style scoped>
.consult{display:grid;gap:clamp(14px,1.7cqw,26px);font-size:max(15px,1.62cqw);color:#163e4b;line-height:1.45}.consult :is(h3,h4,p,ol){margin:0}.consult h3{font-size:2.5cqw;letter-spacing:-.045em}.consult h4{font-size:max(16px,1.88cqw);letter-spacing:-.035em}@container(max-width:620px){.consult{font-size:14px}}
.sorting header,.binding{display:flex;align-items:center;gap:1.35cqw;--object:7.5cqw}.sorting header{padding:1cqw 1.5cqw;background:#173f50;color:white;border-radius:.8cqw}.sorting header h3{color:white}.sorting small,.audit-file small,.gate small{font-size:max(12px,1.3cqw);font-weight:650}.sorting p,.gate p{margin-top:.35cqw}.fork{display:grid;grid-template-columns:1fr 1fr;gap:1.5cqw;position:relative;padding:1.65cqw 0}.fork:before{content:'';position:absolute;left:24%;right:24%;top:.7cqw;bottom:.7cqw;border:2px solid #70a9a1;border-radius:1cqw;z-index:-1}.sorting{position:relative;isolation:isolate}.fork section{padding:1.15cqw 1.4cqw;background:#e8f4ee;border-left:.4cqw solid #287f71;border-radius:.5cqw}.fork section+section{background:#fff2d9;border-color:#c78538}.binding{padding:.9cqw 1.45cqw;border:1px solid #b3cfca;border-radius:.7cqw;background:#fff;box-shadow:0 .28cqw 0 #c7d7d1}.binding h3{color:#145e55}
.audit-file{background:#fffdf6;border:1px solid #cfcec0;border-radius:.55cqw;box-shadow:0 .27cqw 0 #c7ccbf,0 .49cqw 0 #f9f7e9,0 .65cqw 0 #ccd4c9;padding:1.2cqw 1.5cqw}.audit-file header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #c7d5d0;padding-bottom:.7cqw}.audit-file header>span{border:1px solid #548a7b;color:#336f61;transform:rotate(-4deg);padding:.25cqw .7cqw;border-radius:.3cqw;font-weight:700;font-size:1.35cqw}.record-chain{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.85cqw;padding:.8cqw 0 0;position:relative;isolation:isolate}.record-chain:before{content:'';position:absolute;z-index:-1;left:7%;right:7%;top:5.2cqw;border-top:.3cqw solid #8ebfb7}.record-chain li{--object:6.8cqw;display:flex;flex-direction:column;align-items:center;text-align:center}.record-chain p{font-size:max(13px,1.43cqw);color:#365361}.gate{display:grid;grid-template-columns:1.05fr 1fr;gap:1.4cqw;margin-top:.4cqw}.gate section{padding:.95cqw 1.25cqw;border-left:.35cqw solid #68a7a0;background:#eef6f3}.gate section+section{background:#194d54;color:white;border:0;border-radius:.6cqw}.gate h4{margin:.2cqw 0 .4cqw}.gate section div{display:flex;align-items:baseline;gap:.75cqw;margin-top:.3cqw}.gate b{display:inline-block;min-width:4.1cqw;color:#ffe3a5}
@container(max-width:620px){.sorting h3,.binding h3,.audit-file h3{font-size:18px}.sorting header,.binding{--object:13cqw;padding:10px}.fork,.gate{grid-template-columns:1fr;gap:8px}.fork section,.gate section{padding:10px}.audit-file{padding:12px}.record-chain{grid-template-columns:1fr;gap:4px}.record-chain:before{display:none}.record-chain li{--object:32px;display:grid;grid-template-columns:32px 82px 1fr;gap:8px;text-align:left}.audit-file header>span{font-size:12px}.gate b{min-width:38px}}
</style>
<style scoped>
.specimen{display:grid;grid-template-columns:29% 1fr;gap:2cqw;align-items:center}.specimen aside{padding:1.5cqw;--object:9cqw}.specimen aside h3{font-size:2.9cqw;line-height:1.2;color:#174f51;margin:.45cqw 0 .8cqw}.specimen aside small,.specimen aside b{display:block}.specimen aside b{margin-top:.8cqw;color:#42635c;font-size:.9em}.spec-page{background:#fffdf5;border:1px solid #d2d5c8;border-radius:.35cqw;padding:1.6cqw 1.85cqw;box-shadow:0 .25cqw 0 #c2c9b8,0 .5cqw 0 #fbf7e8,0 .75cqw 1cqw #264e4122}.spec-page header{border-bottom:2px solid #407e73;padding-bottom:.7cqw}.spec-page dl{margin:.4cqw 0}.spec-page dl div{display:grid;grid-template-columns:25% 1fr;gap:.8cqw;padding:.68cqw 0;border-bottom:1px solid #c8d5cb}.spec-page dt,.margin-notes b{font-weight:750;color:#1a615a}.spec-page dd{margin:0}.margin-notes{display:grid;gap:.4cqw;margin:.8cqw 0}.margin-notes p{display:flex;gap:1cqw}.spec-page footer{border-top:1px solid #cad7d0;padding-top:.8cqw}.spec-page footer b{display:inline-block;padding:.2cqw .7cqw;color:#845723;border:1px solid #c3985d;margin-right:.5cqw}
@container(max-width:620px){.specimen{grid-template-columns:1fr}.specimen aside{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;--object:54px}.specimen aside .sculpture{grid-row:1/5}.specimen aside h3,.spec-page h3{font-size:19px}.specimen aside br{display:none}.spec-page{padding:12px}}
</style>
<style scoped>
.consult-blueprint{overflow:hidden;border-radius:1cqw;border:1px solid #b2c9ca;background:#fcfdf8;box-shadow:0 .3cqw 0 #bfceca}.consult-blueprint header{background:#174f53;color:white;padding:1cqw 1.4cqw;display:flex;align-items:center;justify-content:space-between}.consult-blueprint header h3{font-size:2.05cqw}.consult-blueprint header span{font-size:1.35cqw;color:#cbe6da}.mapping-example{display:grid;grid-template-columns:.82fr 5% 1.2fr;align-items:center;gap:1.2cqw;padding:1.25cqw 1.6cqw}.mapping-example h4{color:#144b52;margin:.3cqw 0}.mapping-example small{color:#47656b;font-weight:700}.mapping-example.secondary{border-top:1px solid #c2d3cf;background:#eaf3ee}.map-arrow{font-size:2.4cqw;color:#287869}.judgment{display:grid;grid-template-columns:repeat(3,1fr);gap:1.3cqw}.judgment section{padding:.65cqw .8cqw;border-top:3px solid #38847d}.judgment section:nth-child(2){border-color:#c68d45}.judgment b{font-size:1.75cqw}.judgment p{margin-top:.45cqw}
@container(max-width:620px){.consult-blueprint header h3{font-size:16px}.consult-blueprint header span,.mapping-example small{font-size:12px}.mapping-example{padding:10px}.judgment{grid-template-columns:1fr}.judgment section{padding:6px}.judgment b{font-size:15px}}
</style>
