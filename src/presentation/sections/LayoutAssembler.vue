<script setup lang="ts">
/**
 * 레이아웃 조립 — 레이아웃 초안의 틀(제목 · ① · ② · ③)에 부품을 골라 끼운다.
 * 틀은 STEP07 자동 레이아웃 초안과 같은 칸 구성을 쓰고, 칸마다 부품만 바꾼다.
 */
import {computed, provide, reactive, ref} from 'vue'
import {presentationAssetUrl} from '../system/asset-url'
import DeckTitle from './DeckTitle.vue'
import SectionTemplate from './SectionTemplate.vue'
import {sectionCatalog, sectionThemes, themeStyle, titleVariants, type SectionData, type TitleVariant} from './section-catalog'

type Frame = 'single' | 'two-col' | 'side-closing' | 'stacked'
const frames: {id: Frame; name: string; note: string}[] = [
  {id: 'single', name: '① 한 칸 + ③', note: '본문 한 덩어리, 아래 결론'},
  {id: 'two-col', name: '① ② 좌우 + ③', note: '좌우 두 블록, 아래 결론'},
  {id: 'side-closing', name: '① 왼쪽 | ② + ③ 오른쪽', note: 'ST-05처럼 결론이 오른쪽 아래'},
  {id: 'stacked', name: '① ② 위아래 + ③', note: '넓은 도식 두 개를 위아래로'},
]
const body = sectionCatalog.filter(e => e.slot === 'body')
const closing = sectionCatalog.filter(e => e.slot === 'closing')
const sample = (id: string) => structuredClone(sectionCatalog.find(e => e.id === id)!.sample) as SectionData

const state = reactive({
  frame: 'side-closing' as Frame, theme: 0, bg: true, titleVariant: 'stack' as TitleVariant,
  path: 'ST-05 · 고객 가치', meta: '전략 01 · 제도 컨설팅과 시스템 반영', chapterNumber: '1', chapterLabel: '제도 컨설팅과 시스템 반영',
  title: '경영평가부터 개인성과까지 하나의 성과체계로 연결',
  subtitle: '경영평가 지표를 부서의 이행 과제와 개인 목표에 연결해 각자의 업무가 어떤 조직 목표에 기여하는지 보여 줍니다.',
  h1: '성과 기준의 연결', h2: '사용자별 변화',
  p1: 'cascade', p2: 'table', p3: 'closing-soft',
  d1: {kind: 'cascade', levels: [
    {icon: 'strategy-compass', title: '경영전략', body: '기관이 달성할 전략목표'},
    {icon: 'goal-target', title: '경영평가', body: '목표 달성 여부를 판단할 지표'},
    {icon: 'organization-chart', title: '내부성과', body: '지표를 담당할 조직과 이행 과제'},
    {icon: 'people-matte', title: '개인성과', body: '개인이 맡을 목표와 기여 범위'},
  ]} as SectionData,
  d2: sample('table'),
  d3: sample('closing-soft'),
})
const style = computed(() => themeStyle(sectionThemes[state.theme]))
provide('sk-icon-theme', computed(() => sectionThemes[state.theme].icons))
const bg = presentationAssetUrl('/presentation/illustrated/jeju-background.png')
const twoBodies = computed(() => state.frame !== 'single')
function pick(slot: 1 | 2 | 3, id: string) {
  const st = state as any
  st[`p${slot}`] = id
  st[`d${slot}`] = id ? sample(id) : undefined
}
const presets = [
  {name: 'ST-05 초안 재현', apply: () => Object.assign(state, {frame: 'side-closing', titleVariant: 'stack'}) && (pick(1, 'cascade'), pick(2, 'table'), pick(3, 'closing-soft'))},
  {name: '흐름 + 결론 띠', apply: () => Object.assign(state, {frame: 'single', titleVariant: 'course'}) && (pick(1, 'step-flow'), pick(3, 'takeaway-band'))},
  {name: '비교 + 효과 3칸', apply: () => Object.assign(state, {frame: 'single', titleVariant: 'number'}) && (pick(1, 'asis-tobe'), pick(3, 'closing-effects'))},
  {name: '일정 위 · 수치 아래', apply: () => Object.assign(state, {frame: 'stacked', titleVariant: 'chip'}) && (pick(1, 'dual-track'), pick(2, 'big-metrics'), pick(3, 'closing-quote'))},
]
const zoom = ref(0.9)
</script>

<template>
  <div class="la">
    <aside class="la__panel">
      <h1>레이아웃 조립 <small>(시험)</small></h1>
      <p class="la__hint">레이아웃 초안의 칸에 부품을 골라 끼웁니다. 글자는 장표에서 바로 눌러 고칩니다.</p>
      <div class="la__presets"><button v-for="p in presets" :key="p.name" type="button" @click="p.apply()">{{ p.name }}</button></div>
      <label>틀<select v-model="state.frame"><option v-for="f in frames" :key="f.id" :value="f.id">{{ f.name }}</option></select></label>
      <label>제목 파츠<select v-model="state.titleVariant"><option v-for="v in titleVariants" :key="v.id" :value="v.id">{{ v.name }}</option></select></label>
      <label>① 본문<select :value="state.p1" @change="pick(1, ($event.target as HTMLSelectElement).value)"><option v-for="e in body" :key="e.id" :value="e.id">{{ e.shape }} · {{ e.name }}{{ twoBodies && state.frame !== 'stacked' && !e.fitsHalf ? ' (넓은 칸용)' : '' }}</option></select></label>
      <label v-if="twoBodies">② 본문<select :value="state.p2" @change="pick(2, ($event.target as HTMLSelectElement).value)"><option v-for="e in body" :key="e.id" :value="e.id">{{ e.shape }} · {{ e.name }}{{ state.frame !== 'stacked' && !e.fitsHalf ? ' (넓은 칸용)' : '' }}</option></select></label>
      <label>③ 하단 결론<select :value="state.p3" @change="pick(3, ($event.target as HTMLSelectElement).value)"><option value="">없음</option><option v-for="e in closing" :key="e.id" :value="e.id">{{ e.name }}</option></select></label>
      <label>디자인 색<select v-model="state.theme"><option v-for="(t, i) in sectionThemes" :key="t.name" :value="i">{{ t.name }}</option></select></label>
      <label class="la__check"><input v-model="state.bg" type="checkbox" /> 오른쪽 위 배경</label>
      <label>보기 배율<input v-model.number="zoom" type="range" min="0.5" max="1" step="0.05" /></label>
    </aside>

    <div class="la__stage" :style="{width: 1040 * zoom + 'px', height: 720 * zoom + 'px'}">
      <section class="la__slide" :class="`la__slide--${state.frame}`" :style="[style, {transform: `scale(${zoom})`}]">
        <div v-if="state.bg && state.titleVariant !== 'scenery'" class="la__bg" :style="{backgroundImage: `url(${bg})`}" aria-hidden="true" />
        <DeckTitle class="la__title" :variant="state.titleVariant" :chapter-number="state.chapterNumber" :chapter-label="state.chapterLabel"
          :title="state.title" :subtitle="state.subtitle" :path="state.path" :meta="state.meta" icon="strategy-compass" />
        <div class="la__body">
          <div class="la__slot la__slot--1"><h2 contenteditable="true"><span>①</span>{{ state.h1 }}</h2><SectionTemplate :data="state.d1" /></div>
          <div v-if="twoBodies" class="la__slot la__slot--2"><h2 contenteditable="true"><span>②</span>{{ state.h2 }}</h2><SectionTemplate :data="state.d2" /></div>
          <div v-if="state.p3" class="la__slot la__slot--3"><SectionTemplate :data="state.d3" /></div>
        </div>
        <footer class="la__footer"><span>JDC 인사포털 및 성과관리시스템 재구축</span><span>9</span></footer>
      </section>
    </div>
  </div>
</template>

<style scoped>
.la{display:flex;gap:28px;align-items:flex-start;padding:24px;background:#dce6ee;min-height:100vh;box-sizing:border-box;font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif);color:#092e49}
.la__panel{flex:none;width:280px;display:grid;gap:12px;padding:20px;background:#fff;border-radius:12px;position:sticky;top:24px}
.la__panel h1{margin:0;font-size:20px}
.la__panel small{font-size:13px;color:#52647d;font-weight:500}
.la__hint{margin:0;font-size:13px;color:#52647d;line-height:1.5}
.la__presets{display:flex;flex-wrap:wrap;gap:6px}
.la__presets button{padding:6px 10px;border-radius:999px;border:1px solid #bbd2e1;background:#f5f8fb;font:inherit;font-size:12.5px;color:#092e49;cursor:pointer}
.la__panel label{display:grid;gap:5px;font-size:13px;font-weight:700}
.la__panel select{padding:7px 8px;border:1px solid #bbd2e1;border-radius:6px;font:inherit;font-size:13px;font-weight:400}
.la__check{display:flex!important;align-items:center;gap:6px}
.la__stage{flex:none;position:relative}
.la__slide{position:absolute;left:0;top:0;transform-origin:top left;width:1040px;height:720px;padding:36px 48px 40px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;background:#fff;overflow:hidden;box-shadow:0 8px 30px rgba(9,46,73,.12)}
.la__bg{position:absolute;right:0;top:0;width:58%;height:46%;background-size:cover;background-position:right top;opacity:.45;
  -webkit-mask-image:radial-gradient(120% 110% at 100% 0%,#000 25%,transparent 70%);mask-image:radial-gradient(120% 110% at 100% 0%,#000 25%,transparent 70%)}
.la__title{position:relative}
/* 풍경 머리형: 풍경은 장표 위쪽 끝까지, 글자는 다른 제목 파츠와 같은 자리 */
.la__title.sk-title--scenery{position:static;padding:0;background:none;overflow:visible}
.la__title.sk-title--scenery :deep(.sk-title__scene){inset:0 0 auto;height:270px}
.la__body{position:relative;flex:1;min-height:0;display:grid;gap:16px 28px}
.la__slot{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:10px;container-type:inline-size}
.la__slot h2{margin:0;font-size:17px;font-weight:800;color:var(--sk-ink);outline:none}
.la__slot h2 span{color:var(--sk-accent);margin-right:6px}
.la__slide--single .la__body{grid-template-rows:1fr auto}
.la__slide--two-col .la__body{grid-template-columns:1fr 1fr;grid-template-rows:1fr auto}
.la__slide--two-col .la__slot--3{grid-column:1 / -1}
.la__slide--side-closing .la__body{grid-template-columns:1fr 1fr;grid-template-rows:1fr auto}
.la__slide--side-closing .la__slot--1{grid-row:1 / span 2}
.la__slide--side-closing .la__slot--1{justify-content:flex-start}
.la__slide--stacked .la__body{grid-template-rows:1fr 1fr auto}
.la__footer{position:absolute;left:48px;right:48px;bottom:14px;display:flex;justify-content:space-between;font-size:11px;color:var(--sk-muted)}
</style>
