<script setup lang="ts">
import {computed, ref} from 'vue'
import JdcProposalBody from './JdcProposalBody.vue'
import {agenda, deck} from './jdc-deck'
import {presentationAssetUrl as asset} from './asset-url'

const props = defineProps<{ pageIndex?: number }>()
const presenting = ref(false)
const singlePage = computed(() => props.pageIndex !== undefined && !presenting.value)
const index = ref(props.pageIndex ?? 0)
const stage = ref<HTMLElement>()
const notes = ref(false)
const slide = computed(() => deck[singlePage.value ? props.pageIndex! : index.value])
const agendaDetails = ['재구축 배경과 네 가지 과제','다섯 전략과 과제의 연결','평가 일정을 고려한 전환','직무 제도를 설계에 반영','현행 평가 이력의 이전과 대사','직원의 인사·근태·경력 관리','전사에서 개인까지 성과 연결','품질·보안·계약 이행 검증','안정화 제안과 운영 역량']
const covers = deck.filter(s => s.mode === 'cover')
const scenes = ['illustrated/jeju-batdam-jdc.png','samples/jeju-village.webp','samples/jeju-coastal-walk.webp','samples/jeju-evening.webp','samples/jeju-sunset.webp','samples/jeju-sea-trail.webp','samples/jeju-ridge.webp','samples/jeju-coastal-walk.webp','illustrated/jeju-batdam-jdc.png']
const scene = computed(() => asset('/presentation/' + (scenes[Number(slide.value.chapter)-1] ?? scenes[0])))
function go(n:number) {
  index.value = Math.min(Math.max(0,n),deck.length-1)
  notes.value = false
}
function key(event:KeyboardEvent) {
  if (singlePage.value) return
  if ((event.target as HTMLElement).closest('select,summary,textarea,input')) return
  if (!['ArrowRight','ArrowLeft'].includes(event.key)) return
  event.preventDefault()
  go(index.value + (event.key === 'ArrowRight' ? 1 : -1))
}
async function expand() {
  if(document.fullscreenElement) await document.exitFullscreen()
  else {
    if (props.pageIndex !== undefined) index.value = props.pageIndex
    await stage.value?.requestFullscreen()
  }
  stage.value?.focus()
}
</script>
<template>
<section ref="stage" class="batdam" tabindex="0" aria-label="제주 밭담 제안발표" @keydown="key" @fullscreenchange="presenting = !!stage && stage === stage.ownerDocument.fullscreenElement">
 <div class="deck-mast"><strong><i></i>제주 밭담</strong><span>JDC 인사포털 · 통합성과관리시스템 제안발표</span><span v-if="singlePage" class="sheet-number">{{ (pageIndex ?? 0) + 1 }} / {{ deck.length }}</span><button @click="expand" aria-label="전체 화면 전환">⛶ 전체 화면</button></div>
 <div class="slide-frame">
 <article :key="slide.id" class="sheet" :class="slide.mode" :data-slide="slide.id" :style="{'--scenery':'url('+scene+')','--count':slide.items.length}">
  <template v-if="slide.mode==='opening'">
   <div class="opening-picture"></div><div class="opening-ink"></div>
   <div class="opening-brand">제주국제자유도시개발센터 <b>JDC</b></div>
   <div class="opening-type"><p>인사포털 · 통합성과관리시스템 재구축 제안발표</p><h2>제주 밭담</h2><strong>일한 기록을 차곡차곡 쌓다</strong></div>
   <div class="opening-sign">이즈파크</div>
  </template>
  <template v-else-if="slide.mode==='agenda'">
   <div class="agenda-spread">
    <header class="agenda-cover"><small>전체 목차</small><h2>제주 밭담을<br>쌓는 아홉 장</h2><div><b>{{String(agenda.length).padStart(2,'0')}}</b><span>발표 구성</span></div></header>
    <ol class="agenda-list"><li v-for="([layer,name],i) in agenda" :key="name"><em>{{String(i+1).padStart(2,'0')}}</em><div><small>{{layer}}</small><strong>{{name}}</strong><p>{{agendaDetails[i]}}</p></div></li></ol>
   </div>
  </template>
  <template v-else-if="slide.mode==='cover'">
   <div class="cover-image"></div><div class="cover-shade"></div>
   <div class="cover-top"><span>제주국제자유도시개발센터</span><span>JDC &nbsp; / &nbsp; 제안발표</span></div>
   <div class="cover-copy"><div class="chapter-mark"><b>{{slide.chapter}}</b><span>{{slide.layer}} &nbsp; / &nbsp; {{slide.subject}}</span></div>
   <h2>{{slide.title}}</h2><p>{{slide.subtitle}}</p></div>
   <div v-if="slide.id==='01-01'" class="foundation"><span v-for="task in deck.find(s=>s.id==='01-02')?.items[2]?.phrases" :key="task">{{task}}</span></div>
   <div class="cover-base"><em>밑돌</em><span v-for="c in covers" :key="c.id" :class="{lit:c.chapter===slide.chapter}"></span><em>{{covers[covers.length-1].layer}}</em></div>
  </template>
  <template v-else>
   <div class="body-scenery" aria-hidden="true" :style="{'--header-landscape':'url('+asset('/presentation/illustrated/jeju-batdam-jdc.png')+')'}"></div><div class="folio"><span>{{slide.chapter}} &nbsp; / &nbsp; {{slide.subject}}</span><span>{{slide.topic}}</span></div>
   <h2>{{slide.title}}</h2>
   <JdcProposalBody :slide="slide" />
   <div v-if="slide.conclusion" class="takeaway"><i></i><strong>{{slide.conclusion}}</strong></div>
  </template>
 </article>
 </div>
 <nav v-if="!singlePage" class="controls" aria-label="장표 이동">
  <select aria-label="장표 선택" :value="index" @change="go(Number(($event.target as HTMLSelectElement).value))">
   <optgroup label="발표 안내"><option :value="0">발표 표지</option><option :value="1">전체 목차</option></optgroup>
   <optgroup v-for="c in covers" :key="c.id" :label="c.chapter+'장 · '+c.subject">
   <option v-for="s in deck.filter(x=>x.chapter===c.chapter)" :key="s.id" :value="deck.indexOf(s)">{{s.id}}　{{s.title}}</option></optgroup>
  </select>
  <button :aria-expanded="notes" @click="notes=!notes">장표 원문</button>
  <div class="pager"><button aria-label="이전 장표" :disabled="index===0" @click="go(index-1)">←</button><span aria-live="polite">{{index+1}} / {{deck.length}}</span><button aria-label="다음 장표" :disabled="index===deck.length-1" @click="go(index+1)">→</button></div>
 </nav>
 <details v-if="singlePage" class="sheet-notes"><summary>장표 원문</summary><pre class="source">{{slide.raw}}</pre></details>
 <pre v-if="notes && !singlePage" class="source">{{slide.raw}}</pre>
</section>
</template>
<style scoped src="./jdc-deck.css"></style>


