<script setup lang="ts">
import JdcPerformanceScreens from './JdcPerformanceScreens.vue'
import { computed } from 'vue'
import { presentationAssetUrl as asset } from './asset-url'
import type { deck } from './jdc-deck'

const props = defineProps<{ slide: (typeof deck)[number] }>()
const picture = (n:number) => asset('/presentation/batdam-evidence/' + n + '.webp')
type Exhibit = {art:number; lead:string; caption:string; layout:'steps'|'ledger'|'branches'; rows:string[][]}
const exhibits:Record<string,Exhibit> = {
 '08-02':{art:4,lead:'쟁점 결정 목표 48시간',caption:'PM 조정 → JDC 승인 → 일정 기준선 반영',layout:'branches',rows:[
 ['일정','평가기간 보호','마일스톤을 JDC 평가기간과 대조합니다. 변경 요청에는 영향과 대안 일정을 붙입니다.'],
 ['협의','주 1회 3자 협의','주요 쟁점의 담당자와 결정 기한을 기록하고 주간·월간 보고에 반영합니다.'],
 ['승인','변경 근거 보존','형상·보안 책임자를 정하고 착수·중간·최종 보고마다 승인된 기준을 확인합니다.']]},
 '08-03':{art:4,lead:'단계별 품질 승인',caption:'각 단계의 산출물과 다음 단계 진입 조건',layout:'steps',rows:[
 ['분석','요구사항 추적','요구정의서에 제도 조항을 연결하고 누락 여부를 확인합니다.'],
 ['설계','제도 반영 감수','컨설턴트가 설계안을 감수하고 3개월 차 워크숍에서 현업과 대조합니다.'],
 ['구현','예상값 대조','단위시험의 데이터와 예상값을 정하고 결함 심각도별로 조치합니다.'],
 ['통합','사용자 확인','통합환경에서 기능·성능·권한·연계를 시험하고 실제 사용자와 결과를 확인합니다.']]},
 '08-04':{art:5,lead:'현행 SaaS ⇄ 신규 시스템',caption:'같은 대상과 기준일로 두 결과를 대조',layout:'ledger',rows:[
 ['건수','누락·중복 확인','항목별 원천 건수와 이관 건수를 나란히 집계합니다.'],
 ['점수','직원별 차이 확인','직원별 항목 점수·최종 점수·등급을 함께 추출해 차이를 찾습니다.'],
 ['이력','과거 결과 직접 조회','조직개편·인사이동 대상자의 변경 전후 이력을 신규 화면에서 조회합니다.'],
 ['종결','차이 보완 후 재검증','불일치 원인과 조치를 남기고 JDC 확인을 받아 시험운영을 종료합니다.']]},
 '08-05':{art:6,lead:'3초 이내 · 90% 이상',caption:'검색 응답시간과 응답률에 대한 시험 목표',layout:'branches',rows:[
 ['응용·성능','조건별 응답 시험','표준프레임워크 제약별 시나리오를 실행합니다. 형식 오류 안내와 대용량 조회 시작 안내도 확인합니다.'],
 ['연계','ERP 정합성 대조','JDC와 합의한 연계 데이터 목록으로 송수신 결과를 대조합니다.'],
 ['비상 대응','백업본 복구 시험','원본과 복구본의 건수·값을 비교하고 장애 대응 절차를 운영 조직에 인계합니다.']]},
 '08-06':{art:5,lead:'정의에서 실제 DB까지',caption:'제도 조항과 데이터가 어긋나는 지점을 점검',layout:'steps',rows:[
 ['표준','단어와 코드','공통·기관 표준에 맞춰 용어, 도메인, 코드 정의를 기록합니다.'],
 ['모델','논리와 물리','요구사항과 엔터티를 연결하고 정규화와 테이블·컬럼 중복을 점검합니다.'],
 ['값','업무규칙 검증','규정 조항을 업무규칙으로 바꾸고 화면과 DB에서 잘못된 입력을 차단합니다.'],
 ['현행화','변경 이력','실제 DB와 모델을 대조합니다. 승인된 변경을 메타데이터에 반영합니다.']]},
 '08-07':{art:7,lead:'사람 · 공간 · 시스템',caption:'통제 활동과 현장 확인 자료를 함께 관리',layout:'ledger',rows:[
 ['관리','책임자·서약·교육','전원 서약과 월 1회 교육을 기록하고 자료관리대장과 종료 보안확약서를 남깁니다.'],
 ['물리','출입·매체 통제','작업장 출입을 기록하고 자료를 시건 보관합니다. 저장매체 반출입은 관리대장과 대조합니다.'],
 ['기술','개발·운영 보안','외부 취약점 점검 후 오픈합니다. 개인정보 암호화·마스킹과 접속기록 5년 이상 보관을 제안합니다.']]},
 '08-08':{art:4,lead:'계약 이행 증빙',caption:'착수의 약속을 종료 시 실제 적용 결과와 대조',layout:'steps',rows:[
 ['착수','계획표 확정','기술표준·지식재산권을 검토하고 원공급사 기술지원 확약서와 청렴계약서를 제출합니다.'],
 ['구축','직접 수행·연계','오픈소스 라이선스와 유지관리 방안을 점검하고 이기종 연계를 시험합니다.'],
 ['종료','결과 등록·검수','기술적용결과표를 JDC와 확인하고 SW사업정보 제출과 EA 산출물의 IRM 등록을 마칩니다.']]},
}
const contractPhases: [string,string,string[],string][] = [
 ['착수','계약 기준 확정',['기술표준과 지식재산권 사전 검토','원공급사 기술지원 확약서·청렴계약서 제출'],'기술적용계획표'],
 ['구축','직접 수행과 연계 시험',['오픈소스 라이선스·유지관리 방안 점검','자사 인력으로 구축하고 이기종 연계 시험'],'오픈소스 목록·연계 시험 결과'],
 ['종료','등록과 검수',['적용 결과와 변경 사유를 JDC와 확인','SW사업정보 제출 및 EA 산출물 IRM 등록'],'기술적용결과표·등록 내역'],
]
const exhibit = computed(()=>exhibits[props.slide.id])
</script>
<template>
<JdcPerformanceScreens v-if="slide.chapter==='07'" :id="slide.id" />
<div v-else-if="slide.id==='08-02'" class="review-board">
 <div class="decision-clock"><img :src="picture(4)" alt=""><div><small>쟁점 등록 후 결정 목표</small><h3>48<span>시간 이내</span></h3><b>담당자 지정 → PM 조정 → JDC 승인</b></div></div>
 <div class="cadence"><section v-for="([tag,title,detail]) in exhibit.rows" :key="tag"><b>{{tag}}</b><div><h4>{{title}}</h4><p>{{detail}}</p></div></section></div>
</div>
<div v-else-if="slide.id==='08-03'" class="review-board gates"><header><b>품질 승인 경로</b><span>앞 단계에서 확인한 근거를 다음 단계의 시험 기준으로 사용합니다.</span></header><div class="gate-chain"><section v-for="([tag,title,detail],i) in exhibit.rows" :key="tag"><small>{{tag}}</small><i aria-hidden="true">{{['Ⅰ','Ⅱ','Ⅲ','Ⅳ'][i]}}</i><h4>{{title}}</h4><p>{{detail}}</p></section></div></div>
<div v-else-if="slide.id==='08-04'" class="review-board reconciliation"><header><div><small>원천</small><h3>현행 SaaS</h3></div><img :src="picture(5)" alt=""><div><small>대조 대상</small><h3>신규 시스템</h3></div></header><table><thead><tr><th>검증 단위</th><th>현행 기준값</th><th>신규 확인값</th></tr></thead><tbody><tr v-for="r in [['건수','항목별 원천 건수','이관 후 건수·누락·중복'],['점수','직원별 항목 점수와 최종 등급','재산출 점수와 등급 차이'],['이력','개편·이동 전후의 조직과 평가','신규 화면의 과거 이력']]" :key="r[0]"><th>{{r[0]}}</th><td>{{r[1]}}</td><td>{{r[2]}}</td></tr></tbody></table><footer>불일치 건은 원인 기록 → 보완 → 재대사 → JDC 확인 후 종결</footer></div>
<div v-else-if="slide.id==='08-05'" class="review-board test-bench"><header><small>검색 응답 시험 목표</small><div><strong>3<span>초 이내</span></strong><b>90<span>% 이상</span></b></div><p>검색 요청 중 기준 시간 안에 응답한 비율을 측정합니다.</p></header><div class="test-list"><section v-for="([tag,title,detail]) in exhibit.rows" :key="tag"><small>{{tag}}</small><h4>{{title}}</h4><p>{{detail}}</p></section></div></div>
<div v-else-if="slide.id==='08-06'" class="review-board data-map"><section class="dictionary"><h3>DB 표준 사전</h3>
 <dl class="dictionary-stack">
  <div v-for="([name,meaning]) in [['단어','기본 명칭'],['용어','업무상 의미'],['도메인','값의 형식·범위'],['코드','분류값과 명칭']]" :key="name"><dt>{{name}}</dt><dd>{{meaning}}</dd></div>
 </dl><p>공통·기관 표준을 대조해 항목별 준용 여부를 표시합니다.</p>
</section><div class="schema-rows"><section v-for="([tag,title,detail]) in exhibit.rows.slice(1)" :key="tag"><b>{{tag}}</b><div><h4>{{title}}</h4><p>{{detail}}</p></div></section></div><footer>변경 요청　→　영향 분석　→　JDC 승인　→　모델·메타데이터 현행화</footer></div>
<div v-else-if="slide.id==='08-07'" class="review-board security"><header><img :src="picture(7)" alt=""><div><small>JDC 정보보호</small><h3>세 겹의 통제와 확인 자료</h3></div></header><div class="control-layers"><section v-for="([tag,title,detail],i) in exhibit.rows" :key="tag"><b>{{tag}}</b><div><h4>{{title}}</h4><p>{{detail}}</p></div><strong>{{['교육 증빙·자료대장','출입·반출입 기록','점검 결과·접속기록'][i]}}</strong></section></div></div>
<section v-else-if="slide.id==='08-08'" class="contract-route review-board">
 <div class="contract-thread"><span>기술적용계획표</span><i aria-hidden="true"></i><b>계획과 실제 적용 결과 대조</b><i aria-hidden="true"></i><span>기술적용결과표</span></div>
 <ol class="contract-milestones">
  <li v-for="([phase,head,actions,proof],i) in contractPhases" :key="phase">
   <div class="milestone-head"><em aria-hidden="true">{{['01','02','03'][i]}}</em><b>{{phase}}</b></div>
   <div class="milestone-copy"><h4>{{head}}</h4><ul><li v-for="line in actions" :key="line">{{line}}</li></ul><p><small>확인 자료</small><strong>{{proof}}</strong></p></div>
  </li>
 </ol>
</section>
<section v-else-if="slide.id==='09-02'" class="last-offer">
 <header><b>8개월 구축</b><i>→</i><strong>오픈 후 1개월 현장 안정화</strong><i>→</i><b>전문 유지보수</b></header>
 <p>추가 제안 기간에는 구축 인력이 오류·문의를 건별 처리하고, 성능 보완 이력을 운영 조직에 넘깁니다.</p>
 <div class="offers"><section><small>인사포털 AI</small><h4>배치 검토와 직원 문의</h4><p>직원의 역량·교육 이력을 직무 요건과 비교합니다. 규정과 사용법을 물으면 답변 옆에 근거가 된 매뉴얼 페이지를 보여줍니다.</p></section><section><small>성과관리 AI</small><h4>KPI 후보와 평가의견 초안</h4><p>전략목표와 부서 업무에서 KPI 후보를 제시합니다. 담당자가 채택한 지표와 평가자가 검토·수정한 의견을 반영합니다.</p></section></div>
 <footer>AI 적용 조건　 JDC가 자체 sLLM 또는 Public LLM 제공</footer>
</section>
<section v-else class="closing-proof">
 <header><img :src="picture(8)" alt=""><div><small>에스게이트 공공기관 구축 경험</small><h3>150<span>여 개 기관</span></h3><p>제안사 제품 소개 기준</p></div></header>
 <div class="proofs"><section><h4>공공기관 재구축 실적</h4><p>한국공항공사 성과관리 1·2차, 한국소방산업기술원 인사성과관리 재구축. JDC 현행 인사평가 SaaS 구축·운영.</p></section><section><h4>전사 205명 중 유지보수 52명</h4><p>2009년 설립. 행정안전부·인천광역시 성과관리 유지관리 수행. 인력은 제안 자료 2026년 10월 기준.</p></section><section><h4>StrategyGATE 인증 범위</h4><p>CSAP는 SaaS 표준 대상이며 구축형에서는 보안 참고 자료로 활용합니다. 혁신제품 지정기간은 2025.06.27~2028.06.26입니다.</p></section></div>
</section>
</template>
<style scoped>
.exhibit,.last-offer,.closing-proof{color:#173c40;line-height:1.45;font-size:1.65cqw;letter-spacing:-.025em}
.exhibit h3,.closing-proof h3{font-size:2.75cqw;line-height:1.16;letter-spacing:-.055em;margin:0}
.exhibit h4,.last-offer h4,.closing-proof h4{margin:0 0 .45cqw;font-size:2.02cqw;line-height:1.25;letter-spacing:-.045em;color:#123c44}
.exhibit p,.last-offer p,.closing-proof p{margin:0;line-height:1.53}
.exhibit small,.last-offer small,.closing-proof small{color:#26655c;font-weight:780;font-size:1.35cqw}
.specimen{display:flex;align-items:center;gap:1.8cqw;background:linear-gradient(115deg,#f6f1e7,#fffaf3 70%,#efe9da);border-block:1px solid #cfbfa0}
.specimen img,.closing-proof img{object-fit:contain;mix-blend-mode:multiply}
.specimen p{color:#4f6562;margin-top:.5cqw}
.record{min-width:0}
.steps .specimen{padding:.4cqw 2.4cqw;min-height:10cqw}
.steps .specimen img{width:10cqw;height:9.7cqw}
.steps .records{display:flex;margin:2.3cqw 0 0;border-top:2px solid #447b72}
.steps .record{position:relative;flex:1;padding:1.5cqw 1.45cqw 1cqw 0}
.steps .record+.record{padding-left:1.55cqw;border-left:1px solid #c6d5cf}
.steps .record:before{content:'';position:absolute;top:-.48cqw;width:.8cqw;height:.8cqw;background:#b47732;border-radius:50%}
.steps .record h4{margin:.55cqw 0}
.ledger,.branches,.closing-proof{display:grid;grid-template-columns:31% 1fr;gap:2cqw}
.ledger .specimen,.branches .specimen{flex-direction:column;justify-content:center;align-items:flex-start;padding:1.6cqw 2cqw;border-radius:.7cqw;gap:.7cqw}
.ledger .specimen img,.branches .specimen img{width:100%;height:15cqw}
.ledger .record{display:grid;grid-template-columns:6.6cqw 1fr;align-items:baseline;gap:1cqw;padding:.9cqw 0;border-bottom:1px solid #b8cec6}
.ledger .records{border-top:2px solid #347466}
.branches{grid-template-columns:1fr 31%;grid-template-areas:'records art'}
.branches .specimen{grid-area:art;background:linear-gradient(150deg,#faf7ed,#dfece6);border-color:#adc8bb}
.branches .records{grid-area:records;display:grid;gap:.8cqw}
.branches .record{display:grid;align-items:baseline;grid-template-columns:8.6cqw 1fr;gap:1.3cqw;padding:1.15cqw 1.6cqw;background:#f1f6f2;border-left:.34cqw solid #328375}
.last-offer header{display:flex;align-items:center;justify-content:space-between;padding:1.65cqw 2cqw;border-radius:.6cqw;background:#173f46;color:white}
.last-offer header strong{color:#ffd596;font-size:2.2cqw}.last-offer header i{color:#a5cbbd}
.last-offer>p{padding:1cqw 0}.offers{display:grid;grid-template-columns:1fr 1fr;gap:1.3cqw}
.offers section{padding:1.55cqw 1.8cqw;border-top:3px solid #437c70;background:#edf4ef}.offers section+section{background:#fbf3e1;border-color:#b78944}.offers h4{margin:.4cqw 0 .65cqw}
.last-offer footer{margin-top:.8cqw;font-weight:700;color:#365953}
.closing-proof{grid-template-columns:36% 1fr}.closing-proof header{background:#f5efe3;border-bottom:.4cqw solid #ae783d;display:grid;align-content:center;justify-items:center;text-align:center;border-radius:5cqw .5cqw .5cqw .5cqw;padding:1.3cqw}
.closing-proof img{width:80%;height:13cqw}.closing-proof h3{font:italic 6.8cqw/.98 Georgia,serif;color:#164e48}.closing-proof h3 span{font:700 2cqw/1.3 sans-serif}.closing-proof header p{font-size:1.25cqw}
.proofs section{padding:.9cqw 0;border-bottom:1px solid #bbcfc4}.proofs section:first-child{border-top:2px solid #458178}
@container(max-width:620px){
.exhibit,.last-offer,.closing-proof{font-size:14px}.exhibit h4,.last-offer h4,.closing-proof h4{font-size:16px}.exhibit h3,.closing-proof h3{font-size:20px}.exhibit small,.last-offer small,.closing-proof small{font-size:12px}
.steps .records,.ledger,.branches,.closing-proof,.offers{display:grid;grid-template-columns:1fr;grid-template-areas:none}
.branches .records,.branches .specimen{grid-area:auto}.ledger .specimen,.branches .specimen,.steps .specimen,.closing-proof header{display:flex;align-items:center;justify-content:flex-start;flex-direction:row;gap:12px;padding:8px 12px}
.steps .specimen img,.ledger .specimen img,.branches .specimen img,.closing-proof img{width:74px;height:74px}
.steps .record,.steps .record+.record,.ledger .record,.branches .record{display:grid;grid-template-columns:68px 1fr;gap:8px;padding:10px 6px;border:0;border-bottom:1px solid #c6d5cf}.steps .record:before{display:none}
.last-offer header{flex-wrap:wrap;gap:6px}.last-offer header strong{font-size:15px}.offers section,.proofs section{padding:10px}.closing-proof header p,.closing-proof h3 span{font-size:12px}
}

.review-board{color:#1b4145;font-size:max(14px,1.58cqw);line-height:1.45}.review-board h3,.review-board h4,.review-board p{margin:0}.review-board h3{font-size:2.65cqw;line-height:1.15}.review-board h4{font-size:1.95cqw;letter-spacing:-.04em}.review-board small{font-size:max(12px,1.25cqw);font-weight:730}.review-board img{object-fit:contain;mix-blend-mode:multiply}.review-board footer{padding:.8cqw 1.2cqw;background:#e0ece7;font-weight:700;margin-top:.8cqw}
.decision-clock{display:flex;gap:2cqw;align-items:center;background:linear-gradient(100deg,#fffbef,#eee6d3);border-bottom:.35cqw solid #aa8352;padding:.8cqw 2cqw}.decision-clock img{width:12cqw;height:12cqw}.decision-clock h3{font:italic 5.2cqw/.96 Georgia;color:#83571f}.decision-clock h3 span{font:800 2cqw/1.2 sans-serif;margin-left:.55cqw}.cadence{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5cqw;margin-top:1.5cqw}.cadence section>b{display:block;font-size:1.35cqw;color:#956b36;border-bottom:2px solid #b8b397;padding-bottom:.35cqw}.cadence h4{margin:.45cqw 0}
.gates header{display:flex;align-items:center;gap:2cqw;padding:1cqw 1.5cqw;background:#163f45;color:white}.gate-chain{display:flex;gap:1.2cqw;margin:1.5cqw 0}.gate-chain section{flex:1;position:relative;padding:1.1cqw;background:linear-gradient(#eef5f0,#fff);border-top:.4cqw solid #397a6b}.gate-chain section+section:before{content:'›';position:absolute;left:-1.05cqw;top:4.2cqw;color:#447968;font-weight:bold}.gate-chain i{display:grid;place-items:center;font:italic 2.8cqw/1 Georgia;color:#996728;width:4.6cqw;height:4.4cqw;background:#f5e7c9;border:3px double #bf9b62;border-radius:50%;margin:.65cqw 0}.gate-chain h4{margin-bottom:.5cqw}
.reconciliation header{display:flex;align-items:center;justify-content:center;gap:3cqw;background:#f9f4e9;border-top:2px solid #8d906e;text-align:center}.reconciliation img{width:10cqw;height:9cqw}.reconciliation table{border-collapse:collapse;width:100%;text-align:left}.reconciliation td,.reconciliation th{padding:.7cqw 1.2cqw;border-bottom:1px solid #bdcfc5}.reconciliation thead{background:#255458;color:white}.reconciliation tbody td:last-child{background:#e9f3ed}
.test-bench{display:grid;grid-template-columns:39% 1fr;gap:2cqw}.test-bench header{display:grid;align-content:center;padding:2cqw;border-radius:1.3cqw;background:radial-gradient(ellipse at 100% 0,#327572,#12383e 78%);color:white;border-bottom:.55cqw solid #b8945d}.test-bench header strong,.test-bench header b{display:block;font:italic 5.5cqw/1 Georgia;color:#ffda99;margin:1cqw 0}.test-bench header b{color:#c6eee1}.test-bench header span{font:700 1.7cqw/1 sans-serif}.test-list section{padding:.65cqw 0;border-bottom:1px solid #c0d1c7}.test-list small{float:right;color:#517266}
.data-map{display:grid;grid-template-columns:32% 1fr;gap:1cqw 2.2cqw;align-items:center}.schema-rows section,.control-layers section{display:grid;grid-template-columns:7cqw 1fr;align-items:baseline;gap:1.4cqw;padding:.85cqw 0;border-bottom:1px solid #c4d3ca}.schema-rows section>b{color:#29766a}.data-map footer{grid-column:1/-1}
.security header{display:flex;align-items:center;gap:1.3cqw;border-bottom:2px solid #b39361;background:linear-gradient(105deg,#fff9ed,#eff3e8);padding:.45cqw 1.7cqw}.security img{width:9cqw;height:9cqw}.control-layers section{grid-template-columns:6cqw 1fr 17cqw;align-items:center;padding:.65cqw 1.1cqw;background:#f1f6f0;margin-top:.45cqw;border-left:.45cqw solid #337766}.control-layers section:nth-child(2){margin-left:1.5cqw;border-color:#648c9c}.control-layers section:last-child{margin-left:3cqw;border-color:#b08b50}.control-layers strong{color:#48605a;font-size:1.4cqw;border-left:1px solid #b9cbc1;padding-left:1cqw}
@container(max-width:620px){.review-board h3{font-size:20px}.review-board h4{font-size:16px}.cadence,.test-bench,.data-map{grid-template-columns:1fr}.cadence section>b,.control-layers strong{font-size:13px}.gate-chain{display:grid;grid-template-columns:1fr 1fr}.gate-chain section+section:before{display:none}.gate-chain i{font-size:18px;width:28px;height:28px}.schema-rows section,.control-layers section{grid-template-columns:52px 1fr}.control-layers strong{grid-column:2}.review-board footer{padding:7px}.test-bench header strong,.test-bench header b{display:inline-block;margin-right:12px;font-size:31px}.decision-clock h3 span,.test-bench header span{font-size:13px}.gates header{display:block}.decision-clock img,.security img{width:65px;height:65px}}
.dictionary{padding:.7cqw 1.5cqw .7cqw .4cqw;min-width:0}
.dictionary h3{font-size:max(18px,2.05cqw);color:#204949}
.dictionary-stack{margin:1.5cqw 1.5cqw .95cqw .4cqw;filter:drop-shadow(.45cqw .65cqw .4cqw #213e412c)}
.dictionary-stack>div{--front:#245756;--side:#133a39;--top:#8ab5a6;position:relative;display:flex;align-items:center;gap:1.1cqw;padding:.5cqw 1.1cqw;background:linear-gradient(105deg,var(--front),color-mix(in srgb,var(--front) 85%,black));color:#fff;border-radius:.28cqw 0 .12cqw .22cqw;border-bottom:1px solid #102f334a;box-shadow:inset .23cqw 0 #ffdf9c,inset 0 1px #ffffff5a}
.dictionary-stack>div:before,.dictionary-stack>div:after{content:'';position:absolute;pointer-events:none}
.dictionary-stack>div:before{bottom:100%;left:0;width:100%;height:.8cqw;transform:skewX(-48deg);transform-origin:bottom left;background:linear-gradient(100deg,var(--top),color-mix(in srgb,var(--top) 74%,white));border-radius:.24cqw 0 0 0}
.dictionary-stack>div:after{top:0;left:100%;height:100%;width:.89cqw;transform:skewY(-42deg);transform-origin:top left;background:var(--side)}
.dictionary-stack>div+div{margin-top:.8cqw}
.dictionary-stack>div:nth-child(1){margin-left:1.5cqw;margin-right:-1.5cqw;z-index:4}
.dictionary-stack>div:nth-child(2){--front:#366d67;--side:#274d47;--top:#a2c9b9;margin-left:1cqw;margin-right:-1cqw;z-index:3}
.dictionary-stack>div:nth-child(3){--front:#326377;--side:#1e4354;--top:#9fbeca;margin-left:.5cqw;margin-right:-.5cqw;z-index:2}
.dictionary-stack>div:nth-child(4){--front:#645641;--side:#463a29;--top:#cfbc94}
.dictionary-stack dt{min-width:5.8cqw;font-weight:800;font-size:max(15px,1.75cqw)}.dictionary-stack dd{margin:0;font-size:max(12px,1.35cqw)}
.dictionary p{font-size:max(13px,1.4cqw);color:#45615c}
@container(max-width:620px){.dictionary{padding:8px 12px}.dictionary-stack{margin:12px 10px 12px 0}.dictionary-stack>div{padding:5px 12px;gap:16px}.dictionary-stack dt{min-width:52px}}
.contract-thread{display:flex;align-items:center;gap:1cqw;margin:.5cqw 1cqw 1.6cqw;color:#285850;font-size:max(12px,1.4cqw)}.contract-thread i{flex:1;border-top:1px dashed #8aa69b}.contract-thread span{font-weight:720}
.contract-milestones{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;margin:0;padding:0;gap:.65cqw}
.contract-milestones>li{display:flex;flex-direction:column;--band:#155a57;--fold:#0b3934;--paper:#f0f5ed;min-width:0;position:relative}.contract-milestones>li:nth-child(2){--band:#285c70;--fold:#133b50;--paper:#edf3f5}.contract-milestones>li:last-child{--band:#7b562b;--fold:#573c23;--paper:#f8f1df}
.milestone-head{position:relative;isolation:isolate;display:flex;align-items:center;gap:1.3cqw;color:white;padding:.85cqw 2cqw 1.1cqw;filter:drop-shadow(0 .25cqw .12cqw #203d3d38)}.milestone-head:before{content:'';position:absolute;inset:0 -.5cqw 0 0;z-index:-1;background:linear-gradient(110deg,var(--band),var(--fold));clip-path:polygon(0 0,95% 0,100% 50%,95% 100%,0 100%,4% 50%)}
.milestone-head em{font:italic 3.9cqw/1 Georgia,serif;color:#ffda9e}.milestone-head b{font-size:max(16px,2.3cqw)}.milestone-copy{flex:1;display:flex;flex-direction:column;margin:.7cqw .15cqw 0;padding:1.35cqw;background:linear-gradient(145deg,var(--paper),#fffdf7);border:1px solid #c6d4cd;border-top:.32cqw solid var(--band);border-radius:.22cqw .22cqw .9cqw .22cqw;box-shadow:0 .28cqw 0 #c4cec3;min-height:17cqw}.milestone-copy ul{list-style:disc;padding-left:1.25em;margin:.8cqw 0 1.1cqw}.milestone-copy li+li{margin-top:.45cqw}.milestone-copy li::marker{color:var(--band)}.milestone-copy p{margin-top:auto;border-top:1px solid #c9d6cc;padding-top:.65cqw}.milestone-copy small,.milestone-copy strong{display:block}.milestone-copy small{color:#597164}
@container(max-width:620px){.contract-thread{flex-wrap:wrap;font-size:12px}.contract-thread span,.contract-thread i{display:none}.contract-milestones{grid-template-columns:1fr;gap:9px}.contract-milestones>li{display:grid;grid-template-columns:74px 1fr}.milestone-head{align-self:start;display:grid;gap:2px;padding:8px}.milestone-head em{font-size:21px}.milestone-copy{margin:0;padding:9px}.milestone-copy strong{font-size:13px}}
</style>






