<script setup lang="ts">
/** 한 장 템플릿 고르기 · 고치기 — 글자는 장표에서 바로, 배경·사진·아이콘·색은 오른쪽에서. */
import {computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch} from 'vue'
import {sectionThemes, themeStyle} from '../sections/section-catalog'
import {presentationAssetUrl} from '../system/asset-url'
import {illustrationAssets, illustrationUrl, type IllustrationId} from '../system/illustration-assets'
import SlideTemplate from './SlideTemplate.vue'
import {closingTemplates, coverTemplates, defaultSlideIcon, isFeaturedIconToc, extraTocItems, sampleArrowToc, sampleClosing, samplePhotos, sampleCover, sampleStairToc, sampleToc, slideBgs, tocTemplates, type SlideBg, type TemplateKind, type TocData} from './slide-templates'

const props = defineProps<{kind: TemplateKind}>()
const list = computed(() => props.kind === 'cover' ? coverTemplates : props.kind === 'toc' ? tocTemplates : closingTemplates)
const heading = computed(() => ({cover: '표지 템플릿', toc: '목차 템플릿', closing: '마무리 템플릿'})[props.kind])
const current = ref(list.value[0].id)
const def = computed(() => list.value.find(t => t.id === current.value) ?? list.value[0])
const themeIndex = ref(0)
const bg = ref<SlideBg>(def.value.bg)
const photos = ref<string[]>([samplePhotos[0], samplePhotos[1]])
const photoSlot = ref(0)
const sharedIcon = ref<IllustrationId>()
const featuredTocIcon = ref<IllustrationId>()
const iconSelection = (id: string) => isFeaturedIconToc(id) ? featuredTocIcon : sharedIcon
const iconFor = (id: string) => iconSelection(id).value ?? defaultSlideIcon(id)
const icon = computed({
  get: () => iconFor(current.value),
  set: (value: IllustrationId) => { iconSelection(current.value).value = value },
})
const wash = ref(false)
const scale = ref(0.78)
watch(def, d => { bg.value = d.bg; wash.value = !!d.wash; if (d.photo) { const next = [...photos.value]; next[0] = d.photo; photos.value = next; photoSlot.value = 0 } }, {immediate: true})
watch(() => props.kind, () => { current.value = list.value[0].id })

const theme = computed(() => sectionThemes[themeIndex.value])
const style = computed(() => themeStyle(theme.value))
provide('sk-icon-theme', computed(() => theme.value.icons))
const icons = illustrationAssets.filter(a => a.set === 'matte' || a.set === 'soft')
const upload = (e: Event) => {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (!f) return
  const next = [...photos.value]; next[photoSlot.value] = URL.createObjectURL(f); photos.value = next
}
/** 썸네일 줄 좌우 넘기기 */
const rail = ref<HTMLElement>()
const atStart = ref(true), atEnd = ref(false)
const syncEdges = () => {
  const el = rail.value
  if (!el) return
  atStart.value = el.scrollLeft <= 2
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
}
const slide = (dir: -1 | 1) => rail.value?.scrollBy({left: dir * Math.max(240, rail.value.clientWidth * .8), behavior: 'smooth'})
const choose = (id: string, e: MouseEvent) => {
  current.value = id
  ;(e.currentTarget as HTMLElement).scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'})
}
let ro: ResizeObserver | undefined
onMounted(() => { syncEdges(); ro = new ResizeObserver(syncEdges); if (rail.value) ro.observe(rail.value) })
onBeforeUnmount(() => ro?.disconnect())
watch(() => props.kind, () => nextTick(() => { rail.value?.scrollTo({left: 0}); syncEdges() }))
/** 목차 항목 수 (itemRange가 있는 템플릿만) */
const tocExamples: Partial<Record<string, TocData>> = {'toc-arrow': sampleArrowToc, 'toc-icon-right': sampleArrowToc, 'toc-arrow-v2': sampleArrowToc, 'toc-stair': sampleStairToc}
const tocExample = (id: string) => tocExamples[id] ?? sampleToc
const allItems = [...sampleToc.items, ...extraTocItems]
const itemCount = ref(sampleToc.items.length)
const toc = computed(() => def.value.itemRange ? {...sampleToc, items: allItems.slice(0, itemCount.value)} : tocExample(current.value))
const setCount = (d: number) => { const [lo, hi] = def.value.itemRange!; itemCount.value = Math.min(hi, Math.max(lo, itemCount.value + d)) }
const pick = (p: string) => { const next = [...photos.value]; next[photoSlot.value] = p; photos.value = next }
</script>

<template>
  <div class="ts" :style="style">
    <header class="ts__head">
      <p>발표 디자인 시스템 / 한 장 템플릿 (시험)</p>
      <h1>{{ heading }}</h1>
      <p>장표 위 글자는 눌러서 바로 고칩니다. 배경 · 사진 · 아이콘 · 색은 오른쪽에서 바꿉니다.</p>
    </header>

    <div class="ts__rail">
      <button type="button" class="ts__nav prev" aria-label="이전 템플릿 보기" :disabled="atStart" @click="slide(-1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
    <div ref="rail" class="ts__thumbs" @scroll.passive="syncEdges">
      <button v-for="t in list" :key="t.id" type="button" :class="{on: t.id === current}" @click="choose(t.id, $event)">
        <span class="ts__thumb"><span class="ts__thumb-in"><SlideTemplate :template="t.id" :cover="sampleCover" :toc="tocExample(t.id)" :closing="sampleClosing" :bg="t.bg" :photos="t.photo ? [t.photo] : photos" :icon="iconFor(t.id)" :wash="!!t.wash" /></span></span>
        <b>{{ t.name }}</b>
      </button>
    </div>
      <button type="button" class="ts__nav next" aria-label="다음 템플릿 보기" :disabled="atEnd" @click="slide(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
    </div>

    <div class="ts__work">
      <div class="ts__stage" :style="{width: 1280 * scale + 'px', height: 720 * scale + 'px'}">
        <div class="ts__stage-in" :style="{transform: `scale(${scale})`}">
          <SlideTemplate :key="current + kind" :template="current" :cover="sampleCover" :toc="toc" :closing="sampleClosing" :bg="bg" :photos="photos" :icon="icon" :wash="wash" />
        </div>
      </div>

      <aside class="ts__panel">
        <h2>{{ def.name }} <code>{{ def.id }}</code></h2>
        <p class="ts__note">{{ def.note }}</p>

        <template v-if="def.itemRange">
          <h3>항목 수</h3>
          <div class="ts__count"><button type="button" aria-label="항목 빼기" :disabled="itemCount <= def.itemRange[0]" @click="setCount(-1)">−</button><b>{{ itemCount }}개</b><button type="button" aria-label="항목 더하기" :disabled="itemCount >= def.itemRange[1]" @click="setCount(1)">＋</button><small>{{ def.itemRange[0] }}~{{ def.itemRange[1] }}개</small></div>
        </template>

        <h3>색</h3>
        <div class="ts__colors">
          <button v-for="(t, i) in sectionThemes" :key="t.name" type="button" :class="{on: themeIndex === i}" :title="t.name" @click="themeIndex = i">
            <i :style="{background: `linear-gradient(135deg, ${t.deep}, ${t.primary} 60%, ${t.secondary})`}" />{{ t.name.split(' · ')[0] }}
          </button>
        </div>

        <h3>배경</h3>
        <div class="ts__chips"><button v-for="b in slideBgs" :key="b.id" type="button" :class="{on: bg === b.id}" @click="bg = b.id">{{ b.name }}</button></div>

        <template v-if="def.photos || bg === 'photo'">
          <h3>사진 <span v-if="def.photos > 1" class="ts__slots"><button v-for="k in def.photos" :key="k" type="button" :class="{on: photoSlot === k - 1}" @click="photoSlot = k - 1">{{ k }}번 칸</button></span></h3>
          <div class="ts__photos">
            <button v-for="p in samplePhotos" :key="p" type="button" :class="{on: photos[photoSlot] === p}" @click="pick(p)"><img :src="presentationAssetUrl(p)" alt="" /></button>
            <label class="ts__upload">＋ 내 사진<input type="file" accept="image/*" @change="upload" /></label>
          </div>
          <label v-if="def.wash !== undefined" class="ts__toggle"><input v-model="wash" type="checkbox" /> 사진을 흰 느낌으로 (흑백 · 밝게)</label>
        </template>

        <template v-if="def.usesIcon">
          <h3>대표 아이콘</h3>
          <div class="ts__icons">
            <button v-for="a in icons" :key="a.id" type="button" :class="{on: icon === a.id}" :title="a.label" @click="icon = a.id"><img :src="illustrationUrl(a.id)" alt="" /></button>
          </div>
        </template>

        <h3>보기 배율</h3>
        <input v-model.number="scale" type="range" min="0.4" max="1" step="0.02" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.ts{padding:32px;background:#f3f6f9;color:#092e49;font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif);min-height:100vh;box-sizing:border-box}
.ts__head p{margin:0;color:#52647d}
.ts__head h1{margin:8px 0;font-size:30px}
.ts__rail{position:relative;margin:22px 0}
.ts__thumbs{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 10px;scroll-padding:0 60px;scrollbar-width:none}
.ts__thumbs::-webkit-scrollbar{display:none}
.ts__nav{position:absolute;top:calc(50% - 8px);z-index:2;display:grid;place-items:center;width:44px;height:44px;margin-top:-22px;padding:0;border:1px solid #d6e2ea;border-radius:50%;background:#fff;color:#092e49;cursor:pointer;box-shadow:0 8px 20px -8px rgba(9,46,73,.35);transition:opacity .15s,background .15s}
.ts__nav:hover{background:#092e49;color:#fff;border-color:#092e49}
.ts__nav:disabled{opacity:0;pointer-events:none}
.ts__nav.prev{left:-14px}
.ts__nav.next{right:-14px}
.ts__nav svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.ts__thumbs > button{flex:none;display:grid;gap:8px;padding:8px;border:2px solid transparent;border-radius:12px;background:#fff;cursor:pointer;font:inherit;color:#092e49;font-size:13.5px;box-shadow:0 2px 8px -4px rgba(9,46,73,.25)}
.ts__thumbs > button.on{border-color:#092e49}
.ts__thumb{position:relative;display:block;width:224px;height:126px;overflow:hidden;border-radius:6px;pointer-events:none}
.ts__thumb-in{position:absolute;left:0;top:0;transform:scale(.175);transform-origin:top left}
.ts__work{display:flex;gap:24px;align-items:flex-start}
.ts__stage{position:relative;flex:none;border-radius:10px;overflow:hidden;box-shadow:0 24px 50px -24px rgba(9,46,73,.45)}
.ts__stage-in{position:absolute;left:0;top:0;transform-origin:top left}
.ts__panel{flex:1;min-width:280px;max-width:380px;padding:20px 22px;border-radius:14px;background:#fff;box-shadow:0 2px 10px -4px rgba(9,46,73,.2)}
.ts__panel h2{margin:0;font-size:19px}
.ts__panel code{font-size:12px;color:#52647d;background:#f0f4f7;padding:2px 6px;border-radius:4px;font-weight:400}
.ts__note{margin:6px 0 4px;font-size:13.5px;color:#52647d}
.ts__panel h3{display:flex;align-items:center;gap:8px;margin:18px 0 8px;font-size:14px}
.ts__colors,.ts__chips{display:flex;flex-wrap:wrap;gap:6px}
.ts__colors button,.ts__chips button,.ts__slots button{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid #d6e2ea;background:#fff;font:inherit;font-size:13px;color:#092e49;cursor:pointer}
.ts__colors i{width:14px;height:14px;border-radius:50%}
.ts__colors button.on,.ts__chips button.on,.ts__slots button.on{border-color:#092e49;background:#092e49;color:#fff}
.ts__slots{display:flex;gap:4px}
.ts__count{display:flex;align-items:center;gap:10px}
.ts__count button{width:34px;height:34px;border-radius:50%;border:1px solid #d6e2ea;background:#fff;font:inherit;font-size:18px;color:#092e49;cursor:pointer}
.ts__count button:hover:not(:disabled){background:#092e49;color:#fff;border-color:#092e49}
.ts__count button:disabled{opacity:.35;cursor:default}
.ts__count b{min-width:40px;text-align:center;font-size:15px}
.ts__count small{color:#52647d;font-size:12.5px}
.ts__slots button{padding:2px 10px;font-size:12px}
.ts__photos{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.ts__photos button{padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;cursor:pointer;aspect-ratio:4/3;background:#eee}
.ts__photos button.on{border-color:#092e49}
.ts__photos img{width:100%;height:100%;object-fit:cover;display:block}
.ts__upload{display:grid;place-items:center;border:1.5px dashed #9fb6c7;border-radius:8px;font-size:12px;color:#52647d;cursor:pointer;aspect-ratio:4/3}
.ts__upload input{display:none}
.ts__toggle{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13.5px;cursor:pointer}
.ts__icons{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;max-height:220px;overflow:auto}
.ts__icons button{padding:2px;border:2px solid transparent;border-radius:8px;background:#f7f9fb;cursor:pointer}
.ts__icons button.on{border-color:#092e49}
.ts__icons img{width:100%;display:block}
.ts__panel input[type=range]{width:100%}
</style>
