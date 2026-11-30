<script setup lang="ts">
import masterPrompt from './manuscript-prompt.md?raw'
import masterPromptUrl from './manuscript-prompt.md?url'
import {deck} from './jdc-deck'
import JdcBatdamDeck from './JdcBatdamDeck.vue'
import {alternateSheets,originalSlideIds} from './manuscript-layouts'
import {presentationAssetUrl} from './asset-url'
import {computed,nextTick,ref,onBeforeUnmount} from 'vue'
import LayoutPreview from './LayoutPreview.vue'
import {galleryLayouts as layoutLibrary,libraryGroups,equalMetricSample,type LayoutEntry,type DiagramData} from './layout-library-model'
const query=ref(''),group=ref('전체'),original=ref<LayoutEntry>(),dialog=ref<HTMLDialogElement>(),notice=ref('')
const alternate=ref(false), showReference=ref(false)
const copyStatus=ref('')
const manualCopy=ref('')
const recipes=[
 ['scenic-cover','표지'],['course-agenda','전체 목차'],['chapter-divider','장 간지'],['tiered-performance','목표 계층'],
 ['manuscript-branch','역할 분기'],['manuscript-match','전후 대사'],['manuscript-milestone','마일스톤'],
 ['manuscript-sum','결과 합산'],['manuscript-binder','자료 취합'],['key-metrics','핵심 수치'],['manuscript-quarter','분기 총괄'],['manuscript-capacity','정현원 비교'],['manuscript-controls','보안 증빙'],['manuscript-benchmark','성능 시험'],['manuscript-layers','데이터 구조'],['manuscript-custody','종결 확인서'],['manuscript-practice','역할별 실습'],['manuscript-handover','운영 인계'],['manuscript-orbit','교육 순환'],['manuscript-tiers','성과 계층'],['manuscript-systems','시스템 지도'],['manuscript-merge','병행 합류'],['manuscript-transition','전환 단계'],['manuscript-clause','조항 추적'],['manuscript-response','회신 처리']]
const featuredIds=['manuscript-orbit','manuscript-tiers','manuscript-systems','manuscript-merge']
const featured=featuredIds.map(id=>layoutLibrary.find(entry=>entry.id===id)!)
const quickRecipes=recipes.filter(([id])=>!featuredIds.includes(id))
function openRecipe(id:string,event:Event){
 const entry=layoutLibrary.find(item=>item.id===id)
 if(entry) open(entry,event)
}
async function copyPrompt(value:string){
 manualCopy.value=''
 try { await navigator.clipboard.writeText(value);copyStatus.value='프롬프트를 복사했습니다.' }
 catch { manualCopy.value=value;copyStatus.value='아래 프롬프트를 선택해 복사하세요.' }
}
function entryPrompt(entry:LayoutEntry){
 return [entry.name+' 형식으로 아래 원문을 발표 장표 한 장으로 구현해 주세요.',
 '레이아웃 ID '+entry.id,'사용 기준 '+entry.purpose,'필수 입력 '+entry.required.join(' · '),
 ...entry.rules,'다음 예시의 필드 구조를 유지하고 예시 내용은 주어진 원문으로 교체하세요.',
 JSON.stringify(entry.props,null,2),'발표 원문: [여기에 입력]'].join('\n\n')
}
const enlarged = ref(false)
const metricMode=ref<'primary'|'equal'>('primary')
const supportMode = ref<'cards' | 'rows' | 'none'>('none')
const sourceData = computed(() => original.value?.props.data as DiagramData | undefined)
const supportExamples: Partial<Record<DiagramData['kind'], string[]>> = {
  evidence:['자료 출처', '적용 범위', '확인 시점'],
  metrics:['지표 정의', '집계 기간', '산출 근거'],
  risk:['관찰 신호', '대응 담당', '확인 주기'],
  table:['비교 기준', '판단 근거', '선택 조건'],
  trace:['요구사항 원문', '설계 산출물', '검증 기록'],
  architecture:['구성 범위', '연결 조건', '운영 책임'],
}
const supportItems = computed(() => {
  const data = sourceData.value
  if (!data) return undefined
  return data.support?.items ?? supportExamples[data.kind]?.map((title,index) => ({
    title, text: ['검토할 대상을 명시합니다.', '판단에 사용한 자료를 연결합니다.', '담당자와 확인 일자를 기록합니다.'][index],
  }))
})
const selected = computed(() => {
  const entry = original.value
  if(entry && alternate.value && alternateSheets[entry.id]) return {...entry,props:{...entry.props,sheet:alternateSheets[entry.id]}}
  const data = sourceData.value
  if (!entry || !data) return entry
  const equalMetrics = entry.id==='key-metrics' && metricMode.value==='equal'
  if (!supportItems.value && !equalMetrics) return entry
  const support = supportMode.value==='none' || !supportItems.value
    ? undefined : {items:supportItems.value,variant:supportMode.value}
  const content = equalMetrics ? {
    ...data, metricVariant:'equal', items:equalMetricSample,
    title:'서비스 운영 기준', subtitle:'성능·보안·보관 기준 예시', takeaway:'',
  } : data
  return {...entry, props:{...entry.props, data:{...content,support}}}
})
const results=computed(()=>layoutLibrary.filter(e=>(group.value==='전체'||e.group===group.value||(group.value==='원문 템플릿'&&recipes.some(([id])=>id===e.id)))&&`${e.name} ${e.id} ${e.relation} ${e.purpose} ${e.required.join(' ')}`.toLowerCase().includes(query.value.toLowerCase().trim())))
let opener:HTMLElement|null=null
async function open(entry:LayoutEntry,event:Event){opener=event.currentTarget as HTMLElement;alternate.value=showReference.value=false;copyStatus.value=manualCopy.value='';original.value=entry;enlarged.value=false;metricMode.value='primary';supportMode.value=sourceData.value?.support?.variant ?? 'none';notice.value='';await nextTick();dialog.value?.showModal();dialog.value?.scrollTo(0,0)}
function close(){dialog.value?.close()}
function download(){if(!selected.value)return;const entry=selected.value;const blob=new Blob([JSON.stringify({schemaVersion:1,layoutId:entry.id,renderer:entry.renderer,canvas:{width:1040,height:entry.height},props:entry.props},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`${entry.id}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notice.value='예시 JSON을 내려받았습니다. 실제 근거와 내용으로 교체해 사용하세요.'}
onBeforeUnmount(()=>dialog.value?.close())
</script>
<template>
 <main class="layout-library">
  <header class="library-header"><img class="library-scenery" :src="presentationAssetUrl('/presentation/samples/proposal-journal.webp')" alt=""/><div><h1>발표 레이아웃 라이브러리</h1></div><nav class="library-resources" aria-label="제작 자료"><a :href="presentationAssetUrl('/presentation/pdf-designer-prompt.md')" download="pdf-designer-prompt.md">디자인 프롬프트 받기</a><a href="./?path=/story/presentation-asset-library--gallery" target="_top">입체 아이콘 에셋</a></nav></header>
  <section class="manuscript-guide" aria-labelledby="guide-title">
   <div class="guide-head"><div><h2 id="guide-title">발표 원문으로 장표 만들기</h2><p>프롬프트에 원문 파일과 발표 대상을 넣으세요. 아래 유형에서 입력 항목과 완성 예시를 확인할 수 있습니다.</p></div><div class="guide-actions"><button @click="copyPrompt(masterPrompt)">전체 제작 프롬프트 복사</button><a :href="masterPromptUrl" download="발표원문-제작프롬프트.md">파일 받기</a></div></div>
      <nav class="diagram-showcase" aria-label="도식 템플릿 컬렉션">
    <button v-for="entry in featured" :key="entry.id" :aria-label="entry.name+' 미리보기'" @click="open(entry,$event)">
     <div class="showcase-window" aria-hidden="true" inert><LayoutPreview :entry="entry"/></div>
     <div class="showcase-name"><strong>{{entry.name}}</strong><span aria-hidden="true">↗</span></div>
    </button>
   </nav>
   <nav aria-label="원문 관계별 템플릿"><button v-for="[id,label] in quickRecipes" :key="id" @click="openRecipe(id,$event)">{{label}}</button></nav>
   <p v-if="!dialog?.open && copyStatus" role="status">{{copyStatus}}</p><textarea v-if="!dialog?.open && manualCopy" aria-label="직접 복사할 전체 프롬프트" readonly :value="manualCopy" @focus="($event.target as HTMLTextAreaElement).select()"></textarea>
  </section>
  <div class="library-toolbar"><nav aria-label="레이아웃 분류"><button v-for="category in ['전체',...libraryGroups]" :key="category" :class="{active:group===category}" :aria-pressed="group===category" @click="group=category">{{category}}</button></nav><label><span class="sr-only">레이아웃 검색</span><input v-model="query" type="search" placeholder="이름·용도·구조 검색"/></label></div>
  <p class="library-count" role="status">전체 {{layoutLibrary.length}}개 중 {{results.length}}개 표시</p>
  <div class="library-grid" :class="{'manuscript-grid':group==='원문 템플릿'}"><article v-for="entry in results" :key="entry.id" class="library-card" :class="{'manuscript-card':entry.renderer==='manuscript'}"><div class="library-thumb" aria-hidden="true" inert><LayoutPreview :entry="entry"/></div><div class="library-card-body"><div><span>{{entry.group}} · {{entry.relation}}</span><h2>{{entry.name}}</h2><p>{{entry.capacity}}</p></div><button :aria-label="`${entry.name} 미리보기`" @click="open(entry,$event)">미리보기</button></div></article></div>
  <div v-if="!results.length" class="library-empty"><h2>일치하는 레이아웃이 없습니다.</h2><p>검색어를 바꾸거나 다른 분류를 선택하세요.</p><button @click="query='';group='전체'">전체 보기</button></div>
  <footer class="library-footer">장표별 예시와 출처는 미리보기에서 확인할 수 있습니다.</footer>
  <dialog ref="dialog" class="library-dialog" aria-labelledby="layout-dialog-title" @click="($event.target===dialog)&&close()" @close="copyStatus=manualCopy='';opener?.focus()">
   <template v-if="selected"><header><div><span>{{selected.group}} / {{selected.relation}}</span><h2 id="layout-dialog-title">{{selected.name}}</h2></div><button autofocus aria-label="미리보기 닫기" @click="close">닫기</button></header><div class="library-detail"><div class="library-large">
     <button v-if="originalSlideIds[selected.id]" class="library-zoom" :aria-pressed="showReference" @click="showReference=!showReference">{{showReference ? '템플릿으로 돌아가기' : '제주 발표 원본 대조'}}</button> <button v-if="!showReference" class="library-zoom" :aria-pressed="enlarged" @click="enlarged=!enlarged">{{enlarged ? '화면에 맞추기' : '원본 크기로 보기'}}</button>
     <JdcBatdamDeck v-if="showReference" :page-index="deck.findIndex(s=>s.id===originalSlideIds[selected.id])" /><div v-else class="library-viewport" :class="{enlarged}" :tabindex="enlarged ? 0 : undefined" role="region" aria-label="장표 미리보기"><LayoutPreview :entry="selected"/></div><p>{{selected.purpose}}</p><span>텍스트·표·도식은 HTML 컴포넌트, 배경·입체 아이콘은 이미지 자산입니다.</span></div><aside>
        <label v-if="original?.renderer==='manuscript'" class="support-choice">적용 원문<select v-model="alternate" @change="showReference=false;notice=copyStatus=manualCopy=''"><option :value="false">JDC 제주 밭담</option><option :value="true">타 사업 가상 예시</option></select></label>
    <button class="library-download" @click="copyPrompt(entryPrompt(selected))">이 장표 프롬프트 복사</button><p role="status">{{copyStatus}}</p><textarea v-if="manualCopy" aria-label="직접 복사할 장표 프롬프트" readonly :value="manualCopy" @focus="($event.target as HTMLTextAreaElement).select()"></textarea>
    <label v-if="original?.id==='key-metrics'" class="support-choice">지표 배치<select v-model="metricMode"><option value="primary">대표 지표 강조</option><option value="equal">동등 지표 나란히</option></select></label>
    <label v-if="supportItems" class="support-choice">하단 보조 영역
     <select v-model="supportMode" @change="notice=''"><option value="cards">카드</option><option value="rows">번호 행</option><option value="none">없음</option></select>
    </label><h3>사용 범위</h3><p>{{selected.capacity}}</p><h3>필수 입력</h3><ul><li v-for="field in selected.required" :key="field">{{field}}</li></ul><h3>선택 입력</h3><p>{{selected.optional.join(' · ')}}</p><h3>사용 규칙</h3><ul><li v-for="rule in selected.rules" :key="rule">{{rule}}</li></ul><p class="library-output">HTML·브라우저 PDF용<br>이 레이아웃의 PPTX 변환은 연결하지 않았습니다.</p><button class="library-download" @click="download">예시 JSON 내려받기</button><p role="status">{{notice}}</p><details><summary>입력 데이터 보기</summary><pre>{{JSON.stringify(selected.props,null,2)}}</pre></details></aside></div></template>
  </dialog>
 </main>
</template>
<style scoped>
.layout-library,.layout-library *{box-sizing:border-box}.layout-library{min-height:100vh;padding:42px 32px;background:#f5f8fb;font-family:var(--presentation-font);color:#092e49}.library-header{display:flex;justify-content:space-between;align-items:center;gap:20px;max-width:1500px;margin:auto}.library-header h1{font-size:var(--type-step);letter-spacing:-1px;margin:0 0 12px}.library-header a{font-size:var(--type-micro);color:#006fbd;text-decoration:none;border:1px solid #bdd7e9;border-radius:8px;padding:12px 18px;background:white}.library-toolbar{max-width:1500px;margin:auto;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.library-toolbar nav{display:flex;gap:8px;flex-wrap:wrap}.layout-library button{font:inherit;cursor:pointer}.library-toolbar button{border:1px solid #d4e3ee;border-radius:30px;background:white;color:#526c7e;padding:10px 18px;font-size:var(--type-micro)}.library-toolbar button.active{color:white;background:#006fbd;border-color:#006fbd}.library-toolbar input{border:1px solid #bfd6e6;border-radius:8px;background:white;font:inherit;padding:11px 14px;width:235px;font-size:var(--type-micro)}.library-count{max-width:1500px;margin:20px auto 14px;font-size:var(--type-source);color:#526c7e}.library-grid{max-width:1500px;margin:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:20px}.library-card{background:white;border:1px solid #d9e7f1;border-radius:12px;overflow:hidden;box-shadow:0 5px 18px #092e4905}.library-thumb{padding:7px;background:#e9f2f8;aspect-ratio:1040/720;display:flex;align-items:center;overflow:hidden}.library-card-body{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px}.library-card-body span{font-size:var(--type-source);color:#526c7e}.library-card-body h2{font-size:var(--type-label);margin:6px 0}.library-card-body p{font-size:var(--type-source);color:#526c7e;margin:0}.library-card-body button{border:1px solid #bed8ef;background:white;color:#006fbd;border-radius:8px;font-size:var(--type-source);padding:10px;white-space:nowrap}.library-card:hover{border-color:#76b1e1}.library-empty{padding:70px;text-align:center}.library-empty button{padding:12px 20px;border:0;background:#006fbd;color:white;border-radius:8px}.library-footer{max-width:1500px;margin:30px auto 0;font-size:var(--type-source);color:#526c7e}.library-dialog{width:min(1500px,96vw);max-width:none;max-height:94vh;padding:0;border:0;border-radius:16px;color:#092e49;background:#f5f9fc;box-shadow:0 20px 100px #0005}.library-dialog::backdrop{background:#092e49bb}.library-dialog>header{position:sticky;top:0;z-index:2;background:white;border-bottom:1px solid #d9e7f1;padding:20px 26px;display:flex;justify-content:space-between;align-items:center}.library-dialog header span{font-size:var(--type-source);color:#526c7e}.library-dialog h2{font-size:var(--type-body);margin:5px 0 0}.library-dialog header button{border:1px solid #c7dce9;background:white;padding:10px 18px;border-radius:8px;color:#092e49}.library-detail{padding:24px;display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:24px}.library-large{min-width:0}.library-large>p{font-size:var(--type-detail);margin:20px 0 8px}.library-large>span{font-size:var(--type-source);color:#526c7e}.library-detail aside{background:white;border:1px solid #d9e7f1;padding:20px;border-radius:12px;min-width:0;font-size:var(--type-source);line-height:1.65}.library-detail h3{font-size:var(--type-micro);margin:16px 0 6px}.library-detail h3:first-child{margin-top:0}.library-detail aside p{margin:0 0 10px}.library-detail ul{padding-left:18px;margin:0}.library-detail li{margin-bottom:6px}.library-output{margin-top:20px!important;font-size:var(--type-source);color:#526c7e;padding-top:15px;border-top:1px solid #d9e7f1}.library-download{background:#006fbd;border:0;color:white;border-radius:8px;width:100%;padding:12px;margin:8px 0}.library-detail pre{white-space:pre-wrap;word-break:break-all;font-size:var(--type-source);max-height:320px;overflow:auto;background:#f1f6fa;padding:10px}.library-detail summary{cursor:pointer;color:#006fbd}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}button:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #f58220;outline-offset:3px}@media(max-width:1050px){.library-detail{grid-template-columns:minmax(0,1fr)}.library-detail aside{display:block}}@media(max-width:650px){.layout-library{padding:24px 14px}.library-grid{grid-template-columns:1fr}.library-header{display:block}.library-header a{display:inline-block;margin-top:18px}.library-header h1{font-size:var(--type-heading)}.library-toolbar input{width:100%}.library-toolbar label{width:100%}}
.support-choice{display:grid;gap:6px;font-weight:700}.support-choice select{font:inherit;color:inherit;background:white;border:1px solid #bfd6e6;border-radius:6px;padding:8px}

.library-header{margin-bottom:24px}
.library-header h1{margin:0}
.library-card{position:relative}
.library-card button::after{content:'';position:absolute;inset:0}
.library-card:focus-within{outline:3px solid #006fbd;outline-offset:2px}
.library-card-body{display:grid;grid-template-columns:1fr auto;align-items:end}
.library-card-body h2,.library-dialog h2{word-break:keep-all;overflow-wrap:anywhere}
.library-dialog{margin:auto;overscroll-behavior:contain}
.library-dialog>header{gap:16px}
.library-dialog header button{flex:none;white-space:nowrap}
.library-viewport{overflow:auto}
.library-viewport.enlarged{max-height:65vh}
.library-viewport.enlarged>.layout-preview{width:1040px}
.library-zoom{display:block;margin:0 0 8px auto;border:1px solid #bfd6e6;border-radius:6px;padding:6px 12px;color:#075788;background:white}
.library-detail aside{font-size:14px}
.library-count{font-size:14px}
@media(max-width:650px){
 .library-header{display:flex;align-items:center;gap:12px;margin-bottom:16px}
 .library-header a{margin:0;flex:none;padding:8px;font-size:12px}
 .library-header h1{font-size:22px;word-break:keep-all}
 .library-toolbar{gap:10px}
 .library-toolbar nav{gap:6px}
 .library-toolbar button{padding:7px 12px}
 .library-count{margin:14px auto 8px}
 .library-dialog>header,.library-detail{padding:14px}
 .library-dialog h2{font-size:20px}
 .library-dialog header button{padding:8px 12px}
 .library-card-body{padding:12px}
 .library-empty{padding:32px 12px}
}
.manuscript-guide{max-width:1500px;margin:0 auto 22px;border-left:5px solid #347969;padding:18px 24px;background:#fffefa;border-radius:8px;box-shadow:0 2px 10px #193f4c10}.guide-head,.guide-actions,.manuscript-guide nav{display:flex;gap:12px;align-items:center}.guide-head{justify-content:space-between;flex-wrap:wrap}.manuscript-guide h2{font-size:23px;margin:0;color:#153d43}.manuscript-guide p{margin:6px 0;color:#405e63;font-size:15px;line-height:1.5}.guide-actions button,.guide-actions a,.manuscript-guide nav button{border:1px solid #a8c8be;border-radius:6px;background:white;padding:8px 12px;color:#164f4c;text-decoration:none;font-size:14px}.guide-actions button{background:#19584f;color:white}.manuscript-guide nav{margin-top:14px;gap:6px;flex-wrap:wrap}.layout-library textarea{width:100%;min-height:100px}.library-dialog aside .support-choice{margin-bottom:12px}
.library-grid.manuscript-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,385px),1fr))}.manuscript-card .library-thumb{aspect-ratio:1040/605;background:#e9f0ee}
.manuscript-guide .diagram-showcase{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}.diagram-showcase button{display:grid;grid-template-rows:1fr auto;text-align:left;min-width:0;overflow:hidden;isolation:isolate}.manuscript-guide .diagram-showcase button{padding:0;background:#193f40;border:1px solid #8ea99d;border-radius:12px 4px 12px 4px;box-shadow:0 3px 0 #bdcbbf;transition:transform .15s ease,box-shadow .15s ease}.manuscript-guide .diagram-showcase button:hover{transform:translateY(-2px);box-shadow:0 5px 12px #153e3828}.showcase-window{background:#fbfbf1;min-width:0}.showcase-name{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;color:#fff9e9;background:linear-gradient(110deg,#153f40,#235a54)}.showcase-name strong{font-size:15px}.showcase-name span{color:#f6d29b}
@media(max-width:950px){.manuscript-guide .diagram-showcase{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:520px){.diagram-showcase .showcase-name{padding:7px}.showcase-name strong{font-size:13px}.manuscript-guide .diagram-showcase{gap:8px}}
@media(prefers-reduced-motion:reduce){.manuscript-guide .diagram-showcase button{transition:none}}
</style>

<style scoped>
.layout-library .library-header{position:relative;isolation:isolate;overflow:hidden;border-radius:16px;background:#092e49;color:white;padding:clamp(20px,4vw,52px);min-height:clamp(200px,25vw,340px);box-sizing:border-box;border:0}
.library-resources{display:flex;flex-wrap:wrap;gap:8px}
.library-header .library-scenery{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 53%;z-index:-2}
.library-header::before{position:absolute;content:'';inset:0;background:transparent;z-index:-1}
.layout-library .library-header h1{color:#152645;background:#faf5ebed;padding:12px 16px;box-shadow:-4px 0 #2a46a9;font-weight:800;letter-spacing:-.05em}
.layout-library .library-header a{color:white;background:#123453;padding:8px 14px;border-radius:20px;border:1px solid #b3cbd5}
.library-card:focus-within,.library-card:hover{outline:2px solid #0a6680;outline-offset:2px}
@media(max-width:640px){.layout-library .library-header{align-items:flex-start;gap:12px;flex-direction:column}}
.manuscript-guide{max-width:1500px;margin:0 auto 22px;border-left:5px solid #347969;padding:18px 24px;background:#fffefa;border-radius:8px;box-shadow:0 2px 10px #193f4c10}.guide-head,.guide-actions,.manuscript-guide nav{display:flex;gap:12px;align-items:center}.guide-head{justify-content:space-between;flex-wrap:wrap}.manuscript-guide h2{font-size:23px;margin:0;color:#153d43}.manuscript-guide p{margin:6px 0;color:#405e63;font-size:15px;line-height:1.5}.guide-actions button,.guide-actions a,.manuscript-guide nav button{border:1px solid #a8c8be;border-radius:6px;background:white;padding:8px 12px;color:#164f4c;text-decoration:none;font-size:14px}.guide-actions button{background:#19584f;color:white}.manuscript-guide nav{margin-top:14px;gap:6px;flex-wrap:wrap}.layout-library textarea{width:100%;min-height:100px}.library-dialog aside .support-choice{margin-bottom:12px}
.library-grid.manuscript-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,385px),1fr))}.manuscript-card .library-thumb{aspect-ratio:1040/605;background:#e9f0ee}
</style>










