<script setup lang="ts">
/** 부품 모음 — 제목 / 본문 구조 / 하단 결론을 따로 모아 본다. 부품만 보여 주고 장표로 합치지 않는다. */
import {computed, onBeforeUnmount, onMounted, provide, ref} from 'vue'
import UiAlert from '../../components/ui/UiAlert.vue'
import UiButton from '../../components/ui/UiButton.vue'
import UiTab from '../../components/ui/UiTab.vue'
import DeckTitle from './DeckTitle.vue'
import SectionTemplate from './SectionTemplate.vue'
import {partSlots, sectionCatalog, sectionShapes, sectionThemes, themeStyle, titleVariants, type PartSlot} from './section-catalog'
const props = defineProps<{part: PartSlot}>()
const info = computed(() => partSlots.find(p => p.id === props.part)!)
const themeIndex = ref(0), shape = ref('전체')
const style = computed(() => themeStyle(sectionThemes[themeIndex.value]))
provide('sk-icon-theme', computed(() => sectionThemes[themeIndex.value].icons))
/** 「새로 추가」 탭: 최근에 추가·수정한 파츠만. 오래된 건 빼서 탭을 가볍게 유지 */
const recent = new Set(['decider-card', 'role-card', 'scene-card', 'kpi-text', 'profile-cards', 'decision-triangle', 'story-wave', 'relay-rows', 'icon-rows', 'gantt-results', 'hero-number', 'photo-split', 'stack-layers', 'reason-split', 'icon-feature', 'circle-flow', 'numbered-list', 'venn-overlap', 'formula-cards', 'closing-number', 'closing-next', 'closing-keywords', 'closing-standard', 'st-tabs', 'condition-pills', 'evidence-tags', 'timeline-rows'])
const filtered = computed(() => sectionCatalog.filter(e => e.slot === props.part && (shape.value === '전체' || (shape.value === '새로 추가' ? recent.has(e.id) : e.shape === shape.value))))
/** 기본 색(파랑)은 모든 파츠, 다른 색은 형식별 대표 1개씩만 맛보기로 */
const preview = computed(() => themeIndex.value !== 0 && props.part === 'body')
const entries = computed(() => preview.value ? filtered.value.filter((e, i, a) => a.findIndex(x => x.shape === e.shape) === i) : filtered.value)
const zoomed = ref<typeof sectionCatalog[number]>()
const vw = ref(1600), vh = ref(900)
const zoomScale = computed(() => zoomed.value ? Math.min(1, (vw.value - 160) / (W + BLEED * 2), (vh.value - 170) / (zoomed.value.height + BLEED * 2)) : 1)
const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') zoomed.value = undefined }
const onResize = () => { vw.value = window.innerWidth; vh.value = window.innerHeight }
/** 종류 탭 — 탭마다 해당 파츠 수를 함께 보여 준다 */
const shapeTabs = computed(() => ['전체', '새로 추가', ...(props.part === 'body' ? usedShapes.value : [])].map(v => ({value: v, label: v, count: sectionCatalog.filter(e => e.slot === props.part && (v === '전체' || (v === '새로 추가' ? recent.has(e.id) : e.shape === v))).length})))
const usedShapes = computed(() => sectionShapes.filter(s => sectionCatalog.some(e => e.slot === 'body' && e.shape === s)))
/** BLEED: 파츠 둘레 여유 — 그림자·테두리·튀어나온 장식이 잘리지 않게 */
const W = 944, COLS = 3, GAP = 20, PAD = 36, BLEED = 24
const grid = ref<HTMLElement>()
const gridW = ref(1400)
let ro: ResizeObserver | undefined
onMounted(() => { onResize(); window.addEventListener('resize', onResize); window.addEventListener('keydown', onKey); ro = new ResizeObserver(([e]) => { gridW.value = e.contentRect.width }); if (grid.value) ro.observe(grid.value) })
onBeforeUnmount(() => { ro?.disconnect(); window.removeEventListener('resize', onResize); window.removeEventListener('keydown', onKey) })
const scale = computed(() => Math.max(.3, ((gridW.value - GAP * (COLS - 1)) / COLS - PAD) / (W + BLEED * 2)))
</script>

<template>
  <div class="pl" :style="style">
    <header>
      <p>발표 디자인 시스템 / 부품 (시험)</p>
      <h1>{{ info.name }}</h1>
      <p>{{ info.note }}</p>
    </header>
    <div class="pl__bar">
      <UiTab v-if="part === 'body' || part === 'closing'" v-model="shape" class="pl__tabs" :tabs="shapeTabs" variant="line" size="md" align="left" aria-label="파츠 종류" />
      <div class="pl__colors" role="radiogroup" aria-label="디자인 색">
        <button v-for="(t, i) in sectionThemes" :key="t.name" type="button" role="radio" :title="t.name" :aria-label="t.name" :aria-checked="themeIndex === i" :class="{on: themeIndex === i}" @click="themeIndex = i">
          <i :style="{background: `linear-gradient(135deg, ${t.deep}, ${t.primary} 60%, ${t.secondary})`}" /><i :style="{background: t.accent}" /><span>{{ t.name }}</span>
        </button>
      </div>
    </div>
    <UiAlert v-if="preview" class="pl__note" variant="info" title="색 맛보기" :description="`형식별 대표 파츠 ${entries.length}개만 보여 줍니다. 전체 파츠는 파랑에서 볼 수 있습니다.`">
      <template #actions><UiButton size="sm" variant="outline" @click="themeIndex = 0">파랑으로 전체 보기</UiButton></template>
    </UiAlert>

<div v-if="part === 'title'" class="pl__list">
      <article v-for="v in titleVariants" :key="v.id" class="pl__card pl__card--title">
        <template v-if="v.id === 'scenery'">
          <div v-for="sub in ['직무기반 인사관리 컨설팅의 원저자가 참여하는 유일한 제안', undefined]" :key="sub ?? 'none'" class="pl__stage pl__stage--scene">
            <DeckTitle variant="scenery" chapter-number="2" chapter-label="컨설팅과 제도의 반영" meta="자사 강점" title="보고서를 해석하지 않습니다, 그 보고서를 썼습니다" :subtitle="sub" />
            <small>{{ sub ? '소제목 있음' : '소제목 없음' }}</small>
          </div>
        </template>
        <div v-else class="pl__stage pl__stage--title">
          <DeckTitle :variant="v.id" chapter-number="2" chapter-label="컨설팅과 제도의 반영" title="보고서를 해석하지 않습니다, 그 보고서를 썼습니다"
            subtitle="직무기반 인사관리 컨설팅의 원저자가 참여하는 유일한 제안" accent="그 보고서를 썼습니다" icon="standards-book" path="ST-04 · 업무 전문성" meta="전략 02 · 컨설팅과 제도의 반영"
            brand="JDC 인사포털 재구축" doc-title="기술 제안서 · 2. 컨설팅과 제도의 반영" page="04" />
        </div>
        <div class="pl__meta"><h2>{{ v.name }} <code>{{ v.id }}</code></h2></div>
      </article>
    </div>

    <div v-else ref="grid" class="pl__grid">
      <article v-for="e in entries" :key="e.id" class="pl__card">
        <button type="button" class="pl__frame" :aria-label="`${e.name} 크게 보기`" @click="zoomed = e">
          <div class="pl__stage" :style="{width: (W + BLEED * 2) * scale + 'px', height: (e.height + BLEED * 2) * scale + 'px'}">
            <div class="pl__inner" :style="{left: BLEED * scale + 'px', top: BLEED * scale + 'px', width: W + 'px', height: e.height + 'px', transform: `scale(${scale})`}">
              <SectionTemplate :data="e.sample" />
            </div>
          </div>
        </button>
        <div class="pl__meta">
          <p class="pl__shape">{{ e.shape }}<span v-if="e.fitsHalf"> · 반쪽 칸 가능</span></p>
          <h2>{{ e.name }} <code>{{ e.id }}</code></h2>
        </div>
      </article>
    </div>

    <div v-if="zoomed" class="pl__modal" role="dialog" aria-modal="true" :aria-label="zoomed.name" @click.self="zoomed = undefined">
      <div class="pl__modal-box">
        <header class="pl__modal-head">
          <p class="pl__shape">{{ zoomed.shape }}</p>
          <h2>{{ zoomed.name }} <code>{{ zoomed.id }}</code></h2>
          <button type="button" class="pl__close" aria-label="닫기" @click="zoomed = undefined">✕</button>
        </header>
        <div class="pl__stage pl__stage--zoom" :style="{width: (W + BLEED * 2) * zoomScale + 'px', height: (zoomed.height + BLEED * 2) * zoomScale + 'px'}">
          <div class="pl__inner" :style="{left: BLEED * zoomScale + 'px', top: BLEED * zoomScale + 'px', width: W + 'px', height: zoomed.height + 'px', transform: `scale(${zoomScale})`}">
            <SectionTemplate :data="zoomed.sample" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pl{padding:32px;background:#f5f8fb;color:#092e49;font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif);min-height:100vh;box-sizing:border-box}
.pl header p{margin:0;color:#52647d}
.pl h1{margin:10px 0;font-size:30px}
/* 탭·색 고르기 줄은 스크롤해도 위에 붙어 있게. 좌우는 페이지 안쪽 여백(32px)까지 넓혀 배경을 채운다 */
.pl__bar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:nowrap;gap:24px;align-items:flex-end;margin:10px -32px 22px;padding:10px 32px 0;background:rgba(245,248,251,.94);backdrop-filter:blur(8px);border-bottom:1px solid #e3ebf2}
.pl__chips{display:flex;flex-wrap:wrap;gap:8px}
.pl__chips button{padding:8px 16px;border-radius:999px;border:1px solid #bbd2e1;background:#fff;color:#092e49;font:inherit;font-size:14px;cursor:pointer}
.pl__chips button.on{background:#092e49;border-color:#092e49;color:#fff}
.pl__bar label{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700}
/* 탭 자체 밑줄은 끄고 줄의 아래 구분선 하나만 쓴다 — 고른 탭의 밑줄이 그 선 위에 겹친다 */
.pl__tabs{flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;margin-bottom:-1px}
.pl__tabs:deep(.ui-tab),.pl__tabs.ui-tab{border-bottom:0}
/* 색: 한 줄에 들어가게 이름은 숨기고 견본만. 고른 색만 이름을 보인다 */
.pl__colors{flex:none;display:flex;flex-wrap:nowrap;gap:6px;margin-left:auto;align-self:center;margin-bottom:10px}
.pl__colors button:not(.on) span{display:none}
.pl__colors button:not(.on){padding:6px 6px 6px 8px}
.pl__colors button{display:flex;align-items:center;gap:4px;padding:6px 14px 6px 8px;border-radius:999px;border:1px solid #d6e2ea;background:#fff;color:#092e49;font:inherit;font-size:13.5px;cursor:pointer}
.pl__colors button i{width:16px;height:16px;border-radius:50%}
.pl__colors button i + i{width:8px;height:8px;margin:0 4px 0 -2px}
.pl__colors button.on{border-color:#092e49;box-shadow:0 0 0 1px #092e49;font-weight:700}
.pl__list{display:grid;gap:18px;max-width:1040px}
.pl__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.pl__card{background:#fff;border:1px solid #dbe6ee;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.pl__frame{flex:1;display:flex;align-items:center;justify-content:center;padding:0;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:zoom-in}
.pl__frame:focus-visible{outline:2px solid #092e49;outline-offset:-4px;border-radius:10px}
.pl__note{margin:-6px 0 20px}
.pl__modal{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(9,22,38,.55);padding:24px}
.pl__modal-box{background:#fff;border-radius:16px;padding:20px 28px 28px;box-shadow:0 24px 60px rgba(9,22,38,.3);max-width:100%;max-height:100%;overflow:auto}
.pl__modal-head{position:relative;padding-right:48px;margin-bottom:12px}
.pl__modal-head h2{margin:4px 0 0;font-size:20px}
.pl__modal-head code{font-size:12px;color:#52647d;background:#f0f4f7;padding:2px 6px;border-radius:4px;font-weight:400}
.pl__close{position:absolute;right:0;top:0;width:36px;height:36px;border-radius:50%;border:1px solid #d6e2ea;background:#fff;color:#092e49;font-size:16px;cursor:pointer}
.pl__close:hover{background:#f0f4f7}
.pl__stage--zoom{margin:0}
.pl__stage{margin:10px 10px 0;overflow:hidden;position:relative}
/* 제목 예시는 넘침 감추기(overflow:hidden) 안쪽에 여유를 둬서 아이콘·배지 그림자가 잘리지 않게. 글자 위치는 그대로(바깥 여백+안쪽 여백 = 이전 28px 36px) */
.pl__stage--scene{position:relative;border-bottom:1px solid #e3eaf2}
.pl__stage--scene small{position:absolute;right:14px;bottom:10px;font-size:12px;color:#5b6e82}
.pl__stage--title{margin:12px 16px 0;padding:16px 20px 20px}
.pl__inner{transform-origin:top left;position:absolute;left:0;top:0;display:flex;flex-direction:column;justify-content:center;container-type:inline-size}
.pl__meta{padding:6px 20px 18px}
.pl__meta h2{margin:4px 0 8px;font-size:18px}
.pl__meta code{font-size:12px;color:#52647d;background:#f0f4f7;padding:2px 6px;border-radius:4px;font-weight:400}
.pl__meta > p{margin:0;font-size:14px;color:#52647d}
.pl__shape{margin:0;font-size:13px;font-weight:700;color:#c85a1e}
.pl__shape span{color:#3b7a57}
.pl__meta dl{display:grid;grid-template-columns:76px 1fr;gap:4px 10px;margin:0;font-size:13.5px}
.pl__meta dt{color:#52647d}
.pl__meta dd{margin:0}
</style>
