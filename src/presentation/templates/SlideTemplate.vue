<script setup lang="ts">
/**
 * 한 장짜리 표지·목차 템플릿 (1280×720).
 * 글자는 바로 눌러 고칠 수 있고(contenteditable), 배경·사진·아이콘·색은 props로 바꾼다.
 * 색은 부모가 준 --sk-* 변수(themeStyle)를 따른다.
 */
import {computed} from 'vue'
import PartIcon from '../sections/PartIcon.vue'
import {presentationAssetUrl} from '../system/asset-url'
import type {IllustrationId} from '../system/illustration-assets'
import type {ClosingData, CoverData, SlideBg, TocData} from './slide-templates'

const props = withDefaults(defineProps<{
  template: string
  cover?: CoverData
  toc?: TocData
  closing?: ClosingData
  bg: SlideBg
  photos?: string[]
  icon?: IllustrationId
  /** 배경 사진을 하얗게 바랜 느낌으로 */
  wash?: boolean
}>(), {photos: () => [], icon: 'growth-chart', wash: false})

const uid = 'st' + Math.random().toString(36).slice(2, 8)
const dark = computed(() => props.bg === 'deep')
const src = (p?: string) => !p ? '' : p.startsWith('blob:') || p.startsWith('data:') || p.startsWith('http') ? p : presentationAssetUrl(p)
const photo = (i: number) => src(props.photos[i] ?? props.photos[0])
const split = (line: string) => {
  const a = props.cover?.accent
  if (!a || !line.includes(a)) return [{t: line, h: false}]
  const [x, y] = line.split(a)
  return [{t: x, h: false}, {t: a, h: true}, {t: y, h: false}]
}
const splitBy = (line: string, a?: string) => {
  if (!a || !line.includes(a)) return [{t: line, h: false}]
  const [x, y] = line.split(a)
  return [{t: x, h: false}, {t: a, h: true}, {t: y, h: false}]
}
/** 반원 목차: 항목을 원호(중심 120,360 · 반지름 470) 위에 고르게 놓는다 */
const ARC = {cx: 120, cy: 360, r: 470}
const arcPos = (i: number, n: number) => {
  const spread = Math.min(32, 8 * (n - 1)) * Math.PI / 180
  const t = n === 1 ? 0 : -spread + (2 * spread * i) / (n - 1)
  return {x: ARC.cx + ARC.r * Math.cos(t), y: ARC.cy + ARC.r * Math.sin(t)}
}
const num = (i: number) => String(i + 1).padStart(2, '0')
const ringIcons: IllustrationId[] = ['standards-book', 'system-settings', 'data-server', 'operations-support']
const gridIcons: IllustrationId[] = ['system-settings', 'portal-dashboard', 'collaboration']
</script>

<template>
  <div class="st" :class="[`st--${template}`, `bg--${bg}`, {dark}]">
    <!-- ───── 배경 ───── -->
    <div class="st__bg" aria-hidden="true">
      <img v-if="bg === 'photo' && photo(0)" :src="photo(0)" alt="" class="st__bg-photo" />
      <svg v-if="bg === 'wave'" class="st__wave" viewBox="0 0 1280 720" preserveAspectRatio="none">
        <defs><linearGradient :id="`${uid}-w`" x1="0" x2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity="0" /><stop offset=".5" style="stop-color:var(--sk-secondary)" stop-opacity=".55" /><stop offset="1" style="stop-color:var(--sk-primary)" stop-opacity=".2" /></linearGradient></defs>
        <path v-for="k in 9" :key="k" :d="`M-40,${470 + k * 9} C260,${330 + k * 14} 560,${640 - k * 6} 860,${430 + k * 8} S1180,${300 + k * 12} 1340,${380 + k * 10}`" fill="none" :stroke="`url(#${uid}-w)`" :stroke-width="k % 3 ? 1.2 : 2.4" />
      </svg>
      <svg v-if="bg === 'geo' || bg === 'deep'" class="st__geo" viewBox="0 0 1280 720" preserveAspectRatio="xMaxYMid slice">
        <g fill="none" :style="{stroke: dark ? 'rgba(255,255,255,.28)' : 'var(--sk-secondary)'}" :stroke-opacity="dark ? 1 : .45" stroke-width="2">
          <path d="M1010 120 l110 -60 l110 60 v126 l-110 60 l-110 -60 z M1010 120 l110 60 l110 -60 M1120 180 v126" />
          <path d="M1060 470 l80 -44 l80 44 v92 l-80 44 l-80 -44 z M1060 470 l80 44 l80 -44 M1140 514 v92" />
          <path d="M900 600 l50 -28 l50 28 v58 l-50 28 l-50 -28 z" />
        </g>
        <g v-if="dark" stroke="rgba(255,255,255,.08)"><line v-for="k in 8" :key="k" :x1="k * 160" :x2="k * 160" y1="0" y2="720" /><line v-for="k in 4" :key="'h' + k" x1="0" x2="1280" :y1="k * 160" :y2="k * 160" /></g>
      </svg>
    </div>

    <!-- ═════════ 표지 ═════════ -->
    <template v-if="cover && template.startsWith('cover')">
      <p class="st__org" contenteditable="true"><span class="st__logo" aria-hidden="true"><i /><i /></span>{{ cover.org }}</p>

      <!-- 사진 타일형 -->
      <template v-if="template === 'cover-tiles'">
        <span class="st__topline" aria-hidden="true"><i /></span>
        <div class="st__main st__main--left">
          <p v-if="cover.eyebrow" class="st__eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__pill" contenteditable="true">{{ cover.presenter }}</p>
        </div>
        <div class="st__tiles">
          <div class="st__tile st__tile--photo a"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
          <div class="st__tile st__tile--soft b"><small contenteditable="true">{{ cover.english }}</small></div>
          <div class="st__tile st__tile--deep c"><small contenteditable="true">PROPOSAL<br>{{ cover.date }}</small></div>
          <div class="st__tile st__tile--photo d"><img v-if="photo(1)" :src="photo(1)" alt="" /></div>
        </div>
      </template>

      <!-- 대표 아이콘형 -->
      <template v-else-if="template === 'cover-hero-icon'">
        <div class="st__main st__main--left st__main--wide">
          <h1 contenteditable="true" class="st__h-xl"><span v-for="(l, i) in cover.title" :key="i" class="st__line" :class="{grad: i === 0}">{{ l }}</span></h1>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__pill st__pill--glow" contenteditable="true">{{ cover.presenter }}<span>|</span>{{ cover.date }}</p>
        </div>
        <div class="st__hero"><span class="st__plinth" aria-hidden="true" /><PartIcon :name="icon" :size="380" /></div>
      </template>

      <!-- 큰 영문형 -->
      <template v-else-if="template === 'cover-big-word'">
        <p class="st__meta-r" contenteditable="true">{{ cover.date }}</p>
        <div class="st__main st__main--left st__main--wide">
          <p class="st__kicker" contenteditable="true">{{ cover.eyebrow }}</p>
          <p class="st__word" contenteditable="true">PROPOSAL</p>
          <h1 contenteditable="true" class="st__h-md">{{ cover.title.join(' ') }}</h1>
          <p class="st__pill st__pill--accent" contenteditable="true">{{ cover.tags?.[0] ?? 'FOR JDC' }} · {{ cover.tags?.[1] ?? '' }}</p>
        </div>
        <ul class="st__contacts"><li v-for="(c, i) in [cover.presenter, ...(cover.contacts ?? [])]" :key="i" contenteditable="true"><i aria-hidden="true">→</i>{{ c }}</li></ul>
        <div class="st__float"><span class="st__float-a"><PartIcon :name="icon" :size="300" /></span><span class="st__float-b" aria-hidden="true" /><span class="st__float-c" aria-hidden="true" /></div>
      </template>

      <!-- 물결 라인형 -->
      <template v-else-if="template === 'cover-wave'">
        <p class="st__meta-r st__chip" contenteditable="true">{{ cover.date }}</p>
        <div class="st__main st__main--left st__main--wide">
          <h1 contenteditable="true" class="st__h-lg"><span v-for="(l, i) in cover.title" :key="i" class="st__line" :class="{prim: i === 0}">{{ l }}</span></h1>
          <p class="st__rule" contenteditable="true"><span />{{ cover.english }}</p>
        </div>
        <ul class="st__contacts st__contacts--row"><li v-for="(c, i) in [cover.presenter, ...(cover.contacts ?? [])]" :key="i" contenteditable="true"><i aria-hidden="true">{{ ['◆', '@', '☎'][i] ?? '·' }}</i>{{ c }}</li></ul>
      </template>

      <!-- 링 궤도형 -->
      <template v-else-if="template === 'cover-ring'">
        <div class="st__main st__main--left">
          <p class="st__year" contenteditable="true">{{ cover.date }}</p>
          <h1 contenteditable="true" class="st__h-lg"><span v-for="(l, i) in cover.title" :key="i" class="st__line">{{ l }}</span></h1>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
        </div>
        <div class="st__ring">
          <svg viewBox="0 0 520 520" aria-hidden="true">
            <circle cx="260" cy="260" r="230" fill="none" style="stroke:var(--sk-secondary)" stroke-opacity=".35" stroke-width="2" stroke-dasharray="2 8" />
            <circle cx="260" cy="260" r="176" fill="none" style="stroke:var(--sk-primary)" stroke-width="26" stroke-opacity=".9" />
            <circle cx="260" cy="260" r="176" fill="none" style="stroke:var(--sk-secondary)" stroke-width="26" stroke-dasharray="160 946" stroke-linecap="round" transform="rotate(-60 260 260)" />
          </svg>
          <div class="st__ring-photo"><img v-if="photo(0)" :src="photo(0)" alt="" /><PartIcon v-else :name="icon" :size="180" /></div>
          <span v-for="(t, i) in (cover.tags ?? []).slice(0, 4)" :key="i" class="st__ring-node" :class="`n${i}`">
            <span class="st__ring-icon"><PartIcon :name="ringIcons[i]" :size="44" /></span><b contenteditable="true">{{ t }}</b>
          </span>
        </div>
        <p class="st__foot" contenteditable="true">{{ cover.presenter }} · {{ (cover.contacts ?? []).join(' · ') }}</p>
      </template>

      <!-- 아이콘 격자형 -->
      <template v-else-if="template === 'cover-icon-grid'">
        <div class="st__main st__main--left">
          <p class="st__kicker" contenteditable="true">[{{ cover.eyebrow }}]</p>
          <h1 contenteditable="true" class="st__h-lg"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
        </div>
        <div class="st__grid9">
          <span v-for="k in 9" :key="k" class="st__cell" :class="`k${k}`">
            <PartIcon v-if="k === 2" :name="gridIcons[0]" :size="84" />
            <PartIcon v-else-if="k === 6" :name="gridIcons[1]" :size="84" />
            <PartIcon v-else-if="k === 9" :name="gridIcons[2]" :size="84" />
            <span v-else-if="k === 5" class="st__pie" />
            <PartIcon v-else-if="k === 3" :name="icon" :size="86" class="st__cell-big" />
          </span>
        </div>
        <div class="st__band"><span contenteditable="true">{{ cover.presenter }}</span><span v-for="(c, i) in cover.contacts" :key="i" contenteditable="true">{{ c }}</span></div>
      </template>

      <!-- 아이콘 원형 (오른쪽 큰 원 안 아이콘만 바꿔 주제에 맞춘다) -->
      <template v-else-if="template === 'cover-icon-circle'">
        <div class="st__ic-art" aria-hidden="true">
          <span class="st__ic-ghost top"><PartIcon name="goal-target" :size="150" /></span>
          <span class="st__ic-ghost bottom"><PartIcon name="growth-chart" :size="150" /></span>
          <span class="st__ic-halo" />
          <span class="st__ic-circle"><span class="st__ic-disc"><PartIcon :name="icon" :size="240" /></span></span>
        </div>
        <div class="st__ic-head">
          <p v-if="cover.eyebrow" class="st__ic-kicker" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line">{{ l }}</span></h1>
        </div>
        <dl class="st__ic-meta">
          <div><dt>제안</dt><dd contenteditable="true">{{ cover.presenter }}</dd></div>
          <div><dt>일자</dt><dd contenteditable="true">{{ cover.date }}</dd></div>
        </dl>
      </template>

      <!-- 왼쪽 사진형 (색 판 위에 사진 카드가 걸친다 · 사진 바꿀 수 있음) -->
      <template v-else-if="template === 'cover-split'">
        <span class="st__sp-panel" aria-hidden="true" />
        <div class="st__sp-card"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <span class="st__sp-badge" aria-hidden="true"><PartIcon :name="icon" :size="58" /></span>
        <div class="st__sp-main">
          <p v-if="cover.eyebrow" class="st__sp-eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p class="st__sp-english" contenteditable="true">{{ cover.english }}</p>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__sp-pill" contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</p>
        </div>
        <span class="st__sp-leaf" aria-hidden="true" />
      </template>

      <!-- 사선 분할형 (진한 바탕 + 사선 사진) -->
      <template v-else-if="template === 'cover-diagonal'">
        <div class="st__dg-dark" aria-hidden="true"><img v-if="photos[1]" :src="photo(1)" alt="" /></div>
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-dc`"><polygon points="790,0 1380,0 1380,720 540,720" /></clipPath>
          </defs>
          <!-- 표지·목차 공통 사선 그림: 사진 → 삼각형(띠 아래로 겹침) → 띠 순서로 그려 틈이 없다 -->
          <g>
            <rect v-if="!photo(0)" x="540" y="0" width="840" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-dc)`" />
            <image v-else :href="photo(0)" x="540" y="0" width="840" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-dc)`" />
            <polygon points="530,720 660.6,344 812,720" :fill="`url(#${uid}-dp)`" opacity=".94" />
            <polygon points="756,0 796,0 546,720 506,720" :fill="`url(#${uid}-da)`" />
          </g>
          <polygon points="1120,0 1280,0 1280,160" :fill="`url(#${uid}-da)`" />
        </svg>
        <div class="st__dg-main">
          <p v-if="cover.eyebrow" class="st__dg-eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p v-if="cover.subtitle" class="st__dg-sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__dg-meta"><span class="st__dg-dots" aria-hidden="true"><i /><i /><i /></span><span contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</span></p>
        </div>
      </template>

      <!-- 계단 사선형 (진한 바탕 + 사선 사진 + 계단처럼 넓어지는 포인트 띠) -->
      <template v-else-if="template === 'cover-stair'">
        <div class="st__dg-dark" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-sc`"><polygon points="800,0 1280,0 1280,720 470,720" /></clipPath>
          </defs>
          <!-- 포인트 띠: 사진 경계를 따라 중간부터 아래 끝까지 한 줄 (사진 밑으로 살짝 넣어 틈 없음) -->
          <polygon points="695.2,150 734.2,150 473,720 434,720" class="st__stb-strip" />
          <rect v-if="!photo(0)" x="470" y="0" width="810" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-sc)`" />
          <image v-else :href="photo(0)" x="470" y="0" width="810" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-sc)`" />
          <polygon points="0,0 120,0 0,200" class="st__stb-strip" />
        </svg>
        <div class="st__dg-main">
          <p v-if="cover.eyebrow" class="st__dg-eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p v-if="cover.subtitle" class="st__dg-sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__dg-meta"><span class="st__dg-dots" aria-hidden="true"><i /><i /><i /></span><span contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</span></p>
        </div>
      </template>

      <!-- 원형 패널형 (배경 사진 + 큰 원 패널 · 사진은 바꿀 수 있음) -->
      <template v-else-if="template === 'cover-circle'">
        <div v-if="bg === 'photo'" class="st__cp-photo" :class="{wash}" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <span class="st__cp-circle" aria-hidden="true" />
        <span class="st__cp-dot" aria-hidden="true" />
        <svg class="st__cp-chev" viewBox="0 0 96 28" aria-hidden="true"><path v-for="k in 3" :key="k" :d="`M${k * 30 - 4} 2 L${k * 30 - 26} 14 L${k * 30 - 4} 26 Z`" /></svg>
        <div class="st__cp-main">
          <p v-if="cover.eyebrow" class="st__cp-eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <span class="st__cp-rule" aria-hidden="true" />
          <p v-if="cover.subtitle" class="st__cp-sub" contenteditable="true">{{ cover.subtitle }}</p>
          <p class="st__cp-meta" contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</p>
        </div>
      </template>

      <!-- 사선 액자형 (왼쪽 흰 테 사선 사진 · 오른쪽 진한 판 · 오른쪽 정렬 제목) -->
      <template v-else-if="template === 'cover-frame'">
        <svg class="st__fr-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs><clipPath :id="`${uid}-fc`"><polygon points="0,74 662,74 566,654 0,654" /></clipPath></defs>
          <!-- 진한 판은 위 여백만 두고 아래 끝까지 -->
          <polygon points="480,30 1280,30 1280,720 360,720" class="st__fr-panel" />
          <g class="st__fr-lines"><path v-for="k in 6" :key="k" :d="`M${700 + k * 90},30 L${590 + k * 90},720`" /></g>
          <polygon points="110,0 300,0 262,150 72,150" class="st__fr-soft" />
          <!-- 사진: 왼쪽 끝에 붙고, 흰 테는 얇게(4px) -->
          <g class="st__fr-photo" :class="{wash}">
            <polygon points="0,70 668,70 569,658 0,658" fill="#fff" />
            <rect v-if="!photo(0)" x="0" y="74" width="662" height="580" class="st__dg-empty" :clip-path="`url(#${uid}-fc)`" />
            <image v-else :href="photo(0)" x="0" y="74" width="662" height="580" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-fc)`" />
          </g>
        </svg>
        <div class="st__fr-main">
          <p v-if="cover.eyebrow" class="st__fr-eyebrow" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p class="st__fr-pill" contenteditable="true">{{ cover.contacts?.[0] }}</p>
        </div>
        <dl class="st__fr-meta">
          <div><dt>일자</dt><dd contenteditable="true">{{ cover.date }}</dd></div>
          <div><dt>제안</dt><dd contenteditable="true">{{ cover.presenter }}</dd></div>
        </dl>
      </template>

      <!-- 상승 화살표형 (진한 바탕 · 막대 그래프 실루엣 · 입체 상승 화살표) -->
      <template v-else-if="template === 'cover-arrow'">
        <div class="st__ar-bg" aria-hidden="true" />
        <svg class="st__ar-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-arb`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".2" /><stop offset="1" style="stop-color:var(--sk-secondary)" stop-opacity="0" /></linearGradient>
            <linearGradient :id="`${uid}-arf`" gradientUnits="userSpaceOnUse" x1="330" y1="760" x2="1200" y2="200"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk-secondary) 55%,white)" /><stop offset="1" style="stop-color:color-mix(in srgb,var(--sk-secondary) 80%,white)" /></linearGradient>
            <radialGradient :id="`${uid}-arg`" cx=".5" cy="1" r=".6"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".32" /><stop offset="1" style="stop-color:var(--sk-secondary)" stop-opacity="0" /></radialGradient>
          </defs>
          <rect x="0" y="380" width="1280" height="340" :fill="`url(#${uid}-arg)`" />
          <g :fill="`url(#${uid}-arb)`"><rect x="20" y="548" width="44" height="172" /><rect x="108" y="592" width="44" height="128" /><rect x="196" y="529" width="44" height="191" /><rect x="284" y="464" width="44" height="256" /><rect x="372" y="618" width="44" height="102" /><rect x="460" y="612" width="44" height="108" /><rect x="548" y="420" width="44" height="300" /><rect x="636" y="493" width="44" height="227" /><rect x="724" y="606" width="44" height="114" /><rect x="812" y="537" width="44" height="183" /><rect x="900" y="481" width="44" height="239" /><rect x="988" y="616" width="44" height="104" /><rect x="1076" y="398" width="44" height="322" /><rect x="1164" y="501" width="44" height="219" /><rect x="1252" y="576" width="44" height="144" /></g>
          <g transform=""><g class="st__ar-arrow">
            <g transform="translate(14 16)" class="st__ar-side"><polyline points="330,760 560,540 660,620 900,360 985,450 1120,250" /><polygon points="1178,289.2 1173.1,171.3 1062,210.8" /></g>
            <g class="st__ar-face"><polyline points="330,760 560,540 660,620 900,360 985,450 1120,250" :stroke="`url(#${uid}-arf)`" /><polygon points="1178,289.2 1173.1,171.3 1062,210.8" :fill="`url(#${uid}-arf)`" /></g>
          </g></g>
        </svg>
        <p class="st__ar-date" contenteditable="true">{{ cover.date }}</p>
        <div class="st__ar-main">
          <h1 contenteditable="true"><span class="st__line st__ar-l1">{{ cover.title[0] }}</span><span v-for="(l, i) in cover.title.slice(1)" :key="i" class="st__line st__ar-l2">{{ l }}</span></h1>
          <p v-if="cover.subtitle" class="st__ar-sub" contenteditable="true">{{ cover.subtitle }}</p>
        </div>
        <div class="st__ar-foot"><span class="st__ar-dot" aria-hidden="true" /><p><span contenteditable="true">{{ cover.presenter }}</span><small contenteditable="true">{{ cover.contacts?.[0] }}</small></p></div>
      </template>

      <!-- 진한 바탕형 -->
      <template v-else-if="template === 'cover-solid'">
        <div class="st__main st__main--left st__main--wide">
          <p class="st__word st__word--light" contenteditable="true">PROPOSAL</p>
          <h1 contenteditable="true" class="st__h-lg st__h-thin">{{ cover.title.join(' ') }}</h1>
          <p class="st__sub" contenteditable="true">{{ cover.eyebrow }}  |  {{ cover.contacts?.[0] }}</p>
        </div>
        <p class="st__foot" contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</p>
      </template>

      <!-- 사진 배경형 -->
      <template v-else>
        <div class="st__main st__main--left st__main--wide">
          <p class="st__eyebrow st__eyebrow--chip" contenteditable="true">{{ cover.eyebrow }}</p>
          <h1 contenteditable="true" class="st__h-lg"><span v-for="(l, i) in cover.title" :key="i" class="st__line"><template v-for="(p, j) in split(l)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></h1>
          <p class="st__rule" contenteditable="true"><span />{{ cover.english }}</p>
          <p v-if="cover.subtitle" class="st__sub" contenteditable="true">{{ cover.subtitle }}</p>
        </div>
        <p class="st__foot" contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</p>
      </template>
    </template>

    <!-- ═════════ 마무리 ═════════ -->
    <template v-else-if="closing && template.startsWith('closing')">
      <p class="st__org" contenteditable="true"><span class="st__logo" aria-hidden="true"><i /><i /></span>{{ closing.org }}</p>

      <!-- Thank You 사선형 -->
      <template v-if="template === 'closing-diagonal'">
        <div class="st__dg-dark" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-dc`"><polygon :points="'700,0 1280,0 1280,720 430,720'" /></clipPath>
          </defs>
          <rect v-if="!photo(0)" x="430" y="0" width="850" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-dc)`" />
          <image v-else :href="photo(0)" x="430" y="0" width="850" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-dc)`" />
          <polygon points="650,0 716,0 446,720 380,720" :fill="`url(#${uid}-da)`" />
          <polygon points="1130,0 1280,0 1280,150" :fill="`url(#${uid}-dp)`" opacity=".94" />
        </svg>
        <div class="st__dg-main st__dg-main--thanks">
          <p class="st__dg-thanks" contenteditable="true">{{ closing.thanks }}</p>
          <p class="st__dg-thanks-ko" contenteditable="true">{{ closing.thanksKo }}</p>
          <p v-if="closing.line" class="st__dg-sub" contenteditable="true">{{ closing.line }}</p>
          <p class="st__dg-meta"><span class="st__dg-dots" aria-hidden="true"><i /><i /><i /></span><span contenteditable="true">{{ closing.presenter }}</span><span v-for="(c, i) in closing.contacts" :key="i" contenteditable="true">{{ c }}</span></p>
        </div>
      </template>

      <!-- 계단 사선형 Thank You -->
      <template v-else-if="template === 'closing-stair'">
        <div class="st__dg-dark" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-sc`"><polygon points="770,0 1280,0 1280,720 440,720" /></clipPath>
          </defs>
          <!-- 포인트 띠: 사진 경계를 따라 중간부터 아래 끝까지 한 줄 (사진 밑으로 살짝 넣어 틈 없음) -->
          <polygon points="674.4,130 713.4,130 443,720 404,720" class="st__stb-strip" />
          <rect v-if="!photo(0)" x="440" y="0" width="840" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-sc)`" />
          <image v-else :href="photo(0)" x="440" y="0" width="840" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-sc)`" />
          <polygon points="0,0 120,0 0,200" class="st__stb-strip" />
        </svg>
        <div class="st__dg-main st__dg-main--thanks">
          <p class="st__stb-thanks" contenteditable="true">{{ closing.thanks }}</p>
          <p class="st__dg-thanks-ko" contenteditable="true">{{ closing.thanksKo }}</p>
          <p v-if="closing.line" class="st__dg-sub" contenteditable="true">{{ closing.line }}</p>
          <p class="st__dg-meta"><span class="st__dg-dots" aria-hidden="true"><i /><i /><i /></span><span contenteditable="true">{{ closing.presenter }}</span><span v-for="(c, i) in closing.contacts" :key="i" contenteditable="true">{{ c }}</span></p>
        </div>
      </template>

      <!-- 원형 패널형 마무리 -->
      <template v-else-if="template === 'closing-circle'">
        <div v-if="bg === 'photo'" class="st__cp-photo" :class="{wash}" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <span class="st__cp-circle" aria-hidden="true" />
        <span class="st__cp-dot" aria-hidden="true" />
        <svg class="st__cp-chev" viewBox="0 0 96 28" aria-hidden="true"><path v-for="k in 3" :key="k" :d="`M${k * 30 - 4} 2 L${k * 30 - 26} 14 L${k * 30 - 4} 26 Z`" /></svg>
        <div class="st__cp-main">
          <p class="st__cp-thanks" contenteditable="true">{{ closing.thanks }}</p>
          <p class="st__cp-thanks-ko" contenteditable="true">{{ closing.thanksKo }}</p>
          <span class="st__cp-rule" aria-hidden="true" />
          <p v-if="closing.line" class="st__cp-sub" contenteditable="true">{{ closing.line }}</p>
          <p class="st__cp-meta"><span contenteditable="true">{{ closing.presenter }}</span><span v-for="(c, i) in closing.contacts" :key="i" contenteditable="true">{{ c }}</span></p>
        </div>
      </template>

      <!-- 마치며 메시지형 -->
      <template v-else-if="template === 'closing-message'">
        <div class="st__cm-photo" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <div class="st__cm-top">
          <p v-if="closing.label" class="st__cm-label" contenteditable="true">{{ closing.label }}</p>
          <p v-if="closing.heading" class="st__cm-heading" contenteditable="true">{{ closing.heading }}</p>
        </div>
        <div class="st__cm-mid">
          <ul v-if="closing.points?.length" class="st__cm-points"><li v-for="(pt, i) in closing.points" :key="i" contenteditable="true">{{ pt }}</li></ul>
          <p class="st__cm-message" contenteditable="true"><span v-for="(l, i) in closing.message" :key="i" class="st__line"><template v-for="(p, j) in splitBy(l, closing.accent)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></span></p>
        </div>
        <p v-if="closing.quote?.length" class="st__cm-quote" contenteditable="true"><span v-for="(l, i) in closing.quote" :key="i" class="st__line">{{ l }}</span></p>
      </template>

      <!-- 감사합니다 중앙형 -->
      <template v-else>
        <span class="st__ct-glow a" aria-hidden="true" /><span class="st__ct-glow b" aria-hidden="true" />
        <div class="st__ct">
          <span class="st__ct-disc"><PartIcon :name="icon" :size="118" /></span>
          <p class="st__ct-en" contenteditable="true">{{ closing.thanks }}</p>
          <p class="st__ct-ko" contenteditable="true">{{ closing.thanksKo }}</p>
          <p v-if="closing.line" class="st__ct-line" contenteditable="true">{{ closing.line }}</p>
          <p class="st__ct-pills"><span contenteditable="true">{{ closing.presenter }}</span><span v-for="(c, i) in closing.contacts" :key="i" contenteditable="true">{{ c }}</span></p>
        </div>
      </template>
    </template>

    <!-- ═════════ 목차 ═════════ -->
    <template v-else-if="toc">
      <p class="st__org" contenteditable="true"><span class="st__logo" aria-hidden="true"><i /><i /></span>{{ toc.org }}</p>

      <!-- 떠 있는 패널형 -->
      <template v-if="template === 'toc-panel'">
        <div class="st__toc-head"><h1 contenteditable="true" class="st__contents"><em>{{ toc.heading.slice(0, 1) }}</em>{{ toc.heading.slice(1) }}</h1><p contenteditable="true">{{ toc.desc }}</p><p class="st__count">{{ toc.items.length }} CHAPTERS</p></div>
        <div class="st__side-photo"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <ol class="st__panel">
          <li v-for="(it, i) in toc.items" :key="i"><span class="n">{{ num(i) }}</span><span class="t"><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></span><span class="p" contenteditable="true">{{ it.page }}</span></li>
        </ol>
      </template>

      <!-- 인덱스 2단형 -->
      <template v-else-if="template === 'toc-index'">
        <div class="st__col">
          <h1 contenteditable="true">Index<em>.</em></h1>
          <p contenteditable="true">{{ toc.desc }}</p>
          <svg viewBox="0 0 200 200" class="st__col-geo" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"><path d="M60 70 l50 -28 l50 28 v58 l-50 28 l-50 -28 z M60 70 l50 28 l50 -28 M110 98 v58" /></g></svg>
        </div>
        <ol class="st__index" :style="{'--rows': Math.ceil(toc.items.length / 2)}">
          <li v-for="(it, i) in toc.items" :key="i"><span class="n">{{ num(i) }}</span><div><b contenteditable="true">{{ it.title }}</b><small v-for="(s, j) in it.sub" :key="j" contenteditable="true">· {{ s }}</small></div></li>
        </ol>
      </template>

      <!-- 아이콘 카드형 -->
      <template v-else-if="template === 'toc-cards'">
        <div class="st__toc-center"><h1 contenteditable="true">{{ toc.heading }}</h1><p contenteditable="true">{{ toc.desc }}</p></div>
        <ol class="st__cards" :style="{'--n': toc.items.length}">
          <li v-for="(it, i) in toc.items" :key="i" :class="{on: i === 0}">
            <span class="st__disc"><PartIcon v-if="it.icon" :name="it.icon" :size="62" /></span>
            <span class="n">{{ num(i) }}</span>
            <b contenteditable="true">{{ it.title }}</b>
            <small v-for="(s, j) in it.sub" :key="j" contenteditable="true">{{ s }}</small>
          </li>
        </ol>
      </template>

      <!-- 세로 타임라인형 -->
      <template v-else-if="template === 'toc-timeline'">
        <div class="st__tl-left"><h1 contenteditable="true" class="st__contents"><em>{{ toc.heading.slice(0, 1) }}</em>{{ toc.heading.slice(1) }}</h1><p contenteditable="true">{{ toc.desc }}</p><span class="st__tl-icon"><span class="st__plinth" aria-hidden="true" /><PartIcon :name="icon" :size="250" /></span></div>
        <ol class="st__tl">
          <li v-for="(it, i) in toc.items" :key="i"><span class="dot">{{ num(i) }}</span><div><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></div><span class="p" contenteditable="true">{{ it.page }}</span></li>
        </ol>
      </template>

      <!-- 왼쪽 사진형 (색 판 위 사진 카드 · 사진 바꿀 수 있음) -->
      <template v-else-if="template === 'toc-split'">
        <span class="st__sp-panel st__sp-panel--toc" aria-hidden="true" />
        <div class="st__sp-card st__sp-card--toc"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <span class="st__sp-badge st__sp-badge--toc" aria-hidden="true"><PartIcon :name="icon" :size="50" /></span>
        <div class="st__sp-right">
          <div class="st__sp-toc-head"><h1 contenteditable="true" class="st__contents">{{ toc.heading }}<em>.</em></h1><p contenteditable="true">{{ toc.desc }}</p></div>
          <ol class="st__sp-list">
            <li v-for="(it, i) in toc.items" :key="i" :class="{on: i === 0}"><span class="n">{{ num(i) }}</span><span class="t"><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></span><span class="p" contenteditable="true">{{ it.page }}</span></li>
          </ol>
        </div>
        <span class="st__sp-leaf" aria-hidden="true" />
      </template>

      <!-- 사선 분할형 -->
      <template v-else-if="template === 'toc-diagonal'">
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-dc`"><polygon points="790,0 1380,0 1380,720 540,720" /></clipPath>
          </defs>
          <!-- 표지·목차 공통 사선 그림: 사진 → 삼각형(띠 아래로 겹침) → 띠 순서로 그려 틈이 없다 -->
          <g transform="translate(110 0)">
            <rect v-if="!photo(0)" x="540" y="0" width="840" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-dc)`" />
            <image v-else :href="photo(0)" x="540" y="0" width="840" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-dc)`" />
            <polygon points="530,720 660.6,344 812,720" :fill="`url(#${uid}-dp)`" opacity=".94" />
            <polygon points="756,0 796,0 546,720 506,720" :fill="`url(#${uid}-da)`" />
          </g>
          <polygon points="1120,0 1280,0 1280,160" :fill="`url(#${uid}-da)`" />
        </svg>
        <div class="st__dg-toc">
          <div class="st__dg-toc-head"><h1 contenteditable="true" class="st__contents">{{ toc.heading }}<em>.</em></h1><p contenteditable="true">{{ toc.desc }}</p></div>
          <ol class="st__dg-list">
            <li v-for="(it, i) in toc.items" :key="i" :class="{alt: i % 2 === 1}"><span class="n">{{ num(i) }}</span><span class="t"><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></span><span class="p" contenteditable="true">{{ it.page }}</span></li>
          </ol>
        </div>
      </template>

      <!-- 계단 사선형 (위 제목 · 오른쪽 사선 사진 · 가로 색 띠 속 번호 칸) -->
      <template v-else-if="template === 'toc-stair'">
        <svg class="st__dg-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-da`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-accent)" /><stop offset="1" style="stop-color:var(--sk-accent-2,#ffd27a)" /></linearGradient>
            <linearGradient :id="`${uid}-dp`" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--sk-deep)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient>
            <clipPath :id="`${uid}-sc`"><polygon points="870,0 1280,0 1280,720 570,720" /></clipPath>
          </defs>
          <!-- 포인트 띠: 사진 경계를 따라 중간부터 아래 끝까지 한 줄 (사진 밑으로 살짝 넣어 틈 없음) -->
          <rect v-if="!photo(0)" x="570" y="0" width="710" height="720" class="st__dg-empty" :clip-path="`url(#${uid}-sc)`" />
          <image v-else :href="photo(0)" x="570" y="0" width="710" height="720" preserveAspectRatio="xMidYMid slice" :clip-path="`url(#${uid}-sc)`" />
          <polygon points="0,380 1222,380 1113,640 0,640" class="st__stb-band" />
        </svg>
        <div class="st__stb-head"><h1 contenteditable="true" class="st__contents">{{ toc.heading }}<em>.</em></h1><p contenteditable="true">{{ toc.desc }}</p></div>
        <ol class="st__stb-cols" :style="{'--n': toc.items.length}">
          <li v-for="(it, i) in toc.items" :key="i"><span class="n">{{ num(i) }}</span><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small><span class="p" contenteditable="true">p.{{ it.page }}</span></li>
        </ol>
      </template>

      <!-- 반원 목차형 (왼쪽 반원 속 사진 위로 메인 색 · 원호를 따라 번호 원 · 항목 3~6개) -->
      <template v-else-if="template === 'toc-arc'">
        <div class="st__arc-panel" aria-hidden="true"><img v-if="photo(0)" :src="photo(0)" alt="" /></div>
        <div class="st__arc-head"><h1 contenteditable="true" class="st__contents">{{ toc.heading }}</h1><p contenteditable="true">{{ toc.desc }}</p><p class="st__arc-count">{{ toc.items.length }} CHAPTERS</p></div>
        <template v-for="(it, i) in toc.items" :key="i">
          <span class="st__arc-badge" :class="{on: i === 0, sm: toc.items.length > 5}" :style="{left: arcPos(i, toc.items.length).x + 'px', top: arcPos(i, toc.items.length).y + 'px'}">{{ num(i) }}</span>
          <div class="st__arc-row" :class="{sm: toc.items.length > 5}" :style="{left: arcPos(i, toc.items.length).x + (toc.items.length > 5 ? 52 : 62) + 'px', top: arcPos(i, toc.items.length).y + 'px'}">
            <span class="t"><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></span>
            <span class="p" contenteditable="true">{{ it.page }}</span>
          </div>
        </template>
        <svg class="st__cp-chev st__cp-chev--br" viewBox="0 0 96 28" aria-hidden="true"><path v-for="k in 3" :key="k" :d="`M${k * 30 - 4} 2 L${k * 30 - 26} 14 L${k * 30 - 4} 26 Z`" /></svg>
      </template>

      <!-- 상승 화살표형 목차 (진한 바탕 · 왼쪽 아래 작은 화살표 · 오른쪽 번호 격자) -->
      <template v-else-if="template === 'toc-arrow'">
        <div class="st__ar-bg" aria-hidden="true" />
        <svg class="st__ar-art" viewBox="0 0 1280 720" aria-hidden="true">
          <defs>
            <linearGradient :id="`${uid}-arb`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".2" /><stop offset="1" style="stop-color:var(--sk-secondary)" stop-opacity="0" /></linearGradient>
            <linearGradient :id="`${uid}-arf`" gradientUnits="userSpaceOnUse" x1="330" y1="760" x2="1200" y2="200"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk-secondary) 55%,white)" /><stop offset="1" style="stop-color:color-mix(in srgb,var(--sk-secondary) 80%,white)" /></linearGradient>
            <radialGradient :id="`${uid}-arg`" cx=".5" cy="1" r=".6"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".32" /><stop offset="1" style="stop-color:var(--sk-secondary)" stop-opacity="0" /></radialGradient>
          </defs>
          <rect x="0" y="380" width="1280" height="340" :fill="`url(#${uid}-arg)`" />
          <g :fill="`url(#${uid}-arb)`"><rect x="20" y="548" width="44" height="172" /><rect x="108" y="592" width="44" height="128" /><rect x="196" y="529" width="44" height="191" /><rect x="284" y="464" width="44" height="256" /><rect x="372" y="618" width="44" height="102" /><rect x="460" y="612" width="44" height="108" /><rect x="548" y="420" width="44" height="300" /><rect x="636" y="493" width="44" height="227" /><rect x="724" y="606" width="44" height="114" /><rect x="812" y="537" width="44" height="183" /><rect x="900" y="481" width="44" height="239" /><rect x="988" y="616" width="44" height="104" /><rect x="1076" y="398" width="44" height="322" /><rect x="1164" y="501" width="44" height="219" /><rect x="1252" y="576" width="44" height="144" /></g>
          <g transform="translate(-110 340) scale(.5)"><g class="st__ar-arrow">
            <g transform="translate(14 16)" class="st__ar-side"><polyline points="330,760 560,540 660,620 900,360 985,450 1120,250" /><polygon points="1178,289.2 1173.1,171.3 1062,210.8" /></g>
            <g class="st__ar-face"><polyline points="330,760 560,540 660,620 900,360 985,450 1120,250" :stroke="`url(#${uid}-arf)`" /><polygon points="1178,289.2 1173.1,171.3 1062,210.8" :fill="`url(#${uid}-arf)`" /></g>
          </g></g>
        </svg>
        <div class="st__ar-toc-head"><h1 contenteditable="true">{{ toc.heading }}</h1><p contenteditable="true">{{ toc.desc }}</p></div>
        <ol class="st__ar-grid">
          <li v-for="(it, i) in toc.items" :key="i"><span class="n">{{ num(i) }}</span><b contenteditable="true">{{ it.title }}</b><small contenteditable="true">{{ it.sub?.join(' · ') }}</small></li>
        </ol>
      </template>

      <!-- 큰 번호 행형 -->
      <template v-else>
        <div class="st__toc-head st__toc-head--top"><h1 contenteditable="true">{{ toc.heading }}</h1><p contenteditable="true">{{ toc.desc }}</p></div>
        <ol class="st__rows">
          <li v-for="(it, i) in toc.items" :key="i"><span class="n">{{ num(i) }}</span><b contenteditable="true">{{ it.title }}</b><span class="chips"><span v-for="(s, j) in it.sub" :key="j" contenteditable="true">{{ s }}</span></span><span class="p" contenteditable="true">{{ it.page }}</span></li>
        </ol>
      </template>
    </template>
  </div>
</template>

<style scoped>
.st{word-break:keep-all;position:relative;width:1280px;height:720px;overflow:hidden;background:#fff;color:var(--sk-ink);font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif);
  --g-hero:linear-gradient(135deg,var(--sk-deep) 0%,var(--sk-primary) 62%,color-mix(in srgb,var(--sk-primary) 65%,var(--sk-secondary)) 100%);
  --g-accent:linear-gradient(135deg,var(--sk-accent),color-mix(in srgb,var(--sk-accent) 70%,var(--sk-accent-2,#ffd27a)));
  --shadow:0 24px 44px -24px color-mix(in srgb,var(--sk-deep) 60%,transparent),0 3px 8px -3px color-mix(in srgb,var(--sk-deep) 12%,transparent)}
.st [contenteditable]{outline:none}
.st [contenteditable]:hover{box-shadow:0 0 0 1px color-mix(in srgb,var(--sk-primary) 35%,transparent);border-radius:4px}
.st :where(h1,p,ol,ul){margin:0}
.st :where(ol,ul){padding:0;list-style:none}
.st em{font-style:normal;color:var(--sk-primary)}

/* 배경 */
.st__bg{position:absolute;inset:0;z-index:0}
.bg--soft .st__bg{background:radial-gradient(90% 90% at 85% 20%,color-mix(in srgb,var(--sk-secondary) 22%,white),transparent 60%),linear-gradient(160deg,#fff 30%,color-mix(in srgb,var(--sk-surface) 90%,white))}
.bg--dots .st__bg{background:radial-gradient(color-mix(in srgb,var(--sk-primary) 16%,transparent) 1.4px,transparent 1.6px) 0 0/22px 22px,linear-gradient(180deg,#fafbfc,#eef1f4)}
.bg--geo .st__bg{background:linear-gradient(160deg,#fff,color-mix(in srgb,var(--sk-surface) 70%,white))}
.bg--deep .st__bg{background:var(--g-hero)}
.bg--wave .st__bg{background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 60%,white))}
.st__bg-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bg--photo .st__bg::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.94) 30%,rgba(255,255,255,.72) 46%,rgba(255,255,255,.32) 60%,rgba(255,255,255,0) 74%),radial-gradient(70% 90% at 0% 50%,color-mix(in srgb,var(--sk-surface) 70%,transparent),transparent 70%)}
.st--cover-photo .st__sub{max-width:520px}
.st__wave,.st__geo{position:absolute;inset:0;width:100%;height:100%}
.st > *:not(.st__bg){position:absolute;z-index:1}
.dark{color:#fff}
.dark em{color:color-mix(in srgb,var(--sk-accent) 45%,#ffe08a)}

/* 공통 */
.st__org{z-index:3!important;left:80px;top:56px;display:flex;align-items:center;gap:10px;font-size:18px;font-weight:900;letter-spacing:.02em;color:var(--sk-deep)}
.dark .st__org{color:#fff}
.st__logo{position:relative;width:26px;height:20px}
.st__logo i{position:absolute;bottom:0;width:13px;height:20px;border-radius:2px 10px 2px 10px;background:var(--g-hero);transform:skewX(-14deg)}
.st__logo i + i{left:11px;background:var(--sk-secondary)}
.dark .st__logo i{background:#fff}.dark .st__logo i + i{background:var(--sk-secondary)}
.st__main{left:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:22px;width:600px}
.st--cover-ring .st__main{width:520px}
.st__main--wide{width:760px}
.st h1{font-size:62px;line-height:1.22;font-weight:800;letter-spacing:-.035em}
.st__h-xl{font-size:74px!important}
.st__h-lg{font-size:58px!important}
.st__h-md{font-size:34px!important;letter-spacing:-.02em!important}
.st__h-thin{font-weight:300!important}
.st__line{display:block}
.st__line.prim{color:var(--sk-primary)}
.st__line.grad{background:linear-gradient(100deg,var(--sk-secondary),var(--sk-primary) 60%,var(--sk-deep));-webkit-background-clip:text;background-clip:text;color:transparent}
.st__line--box{display:table;margin-bottom:8px;padding:2px 16px;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-ink) 14%,white),color-mix(in srgb,var(--sk-ink) 6%,white));box-shadow:0 8px 20px -8px color-mix(in srgb,var(--sk-ink) 40%,transparent);border-radius:4px}
.st__eyebrow{font-size:19px;font-weight:700;color:var(--sk-muted)}
.st__eyebrow--chip{align-self:flex-start;padding:8px 18px;border-radius:999px;background:var(--g-hero);color:#fff;font-size:16px}
.st__kicker{font-size:22px;font-weight:700;color:var(--sk-ink);opacity:.85}
.st__sub{font-size:19px;line-height:1.6;color:var(--sk-muted);max-width:560px}
.dark .st__sub{color:rgba(255,255,255,.8)}
.st__pill{align-self:flex-start;margin-top:18px!important;padding:14px 30px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 55%,white);color:#fff;font-size:19px;font-weight:800;box-shadow:var(--shadow)}
.st__pill--glow{background:var(--g-hero);box-shadow:0 14px 30px -12px var(--sk-primary)}
.st__pill--glow span{margin:0 12px;opacity:.5}
.st__pill--accent{background:var(--g-accent);margin-top:4px!important;padding:10px 26px;font-size:17px}
.st__meta-r{right:80px;top:56px;font-size:15px;font-weight:700;color:var(--sk-muted)}
.st__chip{padding:6px 16px;border-radius:999px;background:var(--g-hero);color:#fff!important}
.st__foot{left:80px;bottom:52px;font-size:15px;color:var(--sk-muted)}
.dark .st__foot{color:rgba(255,255,255,.7)}
.st__rule{display:flex;align-items:center;gap:18px;font-size:15px;letter-spacing:.22em;color:var(--sk-muted)}
.st__rule span{width:56px;height:2px;background:var(--sk-primary)}
.st__plinth{position:absolute;left:50%;bottom:6%;width:80%;height:16%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--sk-deep) 26%,transparent),transparent);filter:blur(2px)}

/* cover-tiles */
.st__topline{left:80px;right:80px;top:30px;height:2px;background:color-mix(in srgb,var(--sk-primary) 25%,white)}
.st__topline i{display:block;width:90px;height:4px;margin-top:-1px;background:var(--sk-primary)}
.st__tiles{right:80px;top:90px;width:520px;height:560px;display:grid;grid-template-columns:1.6fr 1fr;grid-template-rows:1fr .8fr 1.4fr;gap:16px}
.st__tile{border-radius:20px;overflow:hidden;box-shadow:var(--shadow);position:relative}
.st__tile img{width:100%;height:100%;object-fit:cover;display:block}
.st__tile small{position:absolute;left:22px;top:22px;font-size:14px;font-weight:800;line-height:1.4;letter-spacing:.04em;color:#fff}
.st__tile.a{grid-row:1;grid-column:1}
.st__tile.b{grid-row:2;grid-column:1;background:color-mix(in srgb,var(--sk-primary) 50%,white)}
.st__tile.c{grid-row:1 / 3;grid-column:2;background:var(--g-hero)}
.st__tile.d{grid-row:3;grid-column:1 / 3}
.st__tile--photo{background:color-mix(in srgb,var(--sk-surface) 90%,var(--sk-secondary))}

/* cover-hero-icon */
.st__hero{right:60px;top:110px;width:520px;height:520px;display:grid;place-items:center}
.st__hero :deep(.sk-icon){position:relative;filter:drop-shadow(0 30px 40px color-mix(in srgb,var(--sk-deep) 35%,transparent))}

/* cover-big-word */
.st__word{white-space:nowrap;font-size:124px;line-height:.95;font-weight:900;letter-spacing:-.05em;color:color-mix(in srgb,var(--sk-ink) 88%,white)}
.st__word--light{font-size:130px;color:#fff;font-weight:900}
.st__contacts{left:80px;bottom:60px;display:grid;gap:10px;font-size:16px;font-weight:600;color:var(--sk-muted)}
.st__contacts li{display:flex;align-items:center;gap:10px}
.st__contacts i{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;border:1.5px solid currentColor;font-style:normal;font-size:12px}
.st__contacts--row{display:flex;gap:36px}
.st__contacts--row i{border:0;background:var(--g-hero);color:#fff}
.st__float{right:40px;top:90px;width:560px;height:560px}
.st__float > span{position:absolute;display:grid;place-items:center}
.st__float-a{right:40px;top:110px;filter:drop-shadow(0 30px 40px color-mix(in srgb,var(--sk-deep) 30%,transparent))}
.st__float-b,.st__float-c{border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff,color-mix(in srgb,var(--sk-surface) 70%,var(--sk-secondary)) 70%,color-mix(in srgb,var(--sk-secondary) 50%,white));box-shadow:0 18px 30px -14px var(--sk-deep)}
.st__float-b{width:110px;height:110px;left:40px;top:40px}
.st__float-c{width:64px;height:64px;left:120px;bottom:60px}

/* cover-ring */
.st__year{font-size:72px;font-weight:300;letter-spacing:-.02em;color:var(--sk-primary);line-height:1}
.st__ring{right:150px;top:100px;width:520px;height:520px}
.st__ring svg{position:absolute;inset:0;width:100%;height:100%}
.st__ring-photo{position:absolute;left:50%;top:50%;width:300px;height:300px;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary)));box-shadow:inset 0 0 0 8px rgba(255,255,255,.7)}
.st__ring-photo img{width:100%;height:100%;object-fit:cover}
.st__ring-node{position:absolute;display:flex;align-items:center;gap:10px}
.st__ring-icon{display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px color-mix(in srgb,var(--sk-secondary) 30%,white),var(--shadow)}
.st__ring-node b{padding:7px 18px;border-radius:999px;background:#fff;border:1.5px solid var(--sk-secondary);font-size:16px;color:var(--sk-deep);box-shadow:var(--shadow)}
.st__ring-node.n0{left:-40px;top:70px}
.st__ring-node.n1{right:-60px;top:10px;flex-direction:row-reverse}
.st__ring-node.n2{right:-70px;bottom:90px;flex-direction:row-reverse}
.st__ring-node.n3{left:-10px;bottom:20px}

/* cover-icon-grid */
.st__grid9{right:120px;top:150px;width:380px;height:380px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:16px}
.st__cell{aspect-ratio:1;min-width:0;min-height:0;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 92%,var(--sk-secondary)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 10%,white)}
.st__cell.k3{border-radius:22px 50% 22px 22px;background:var(--g-hero);box-shadow:var(--shadow);transform:translate(26px,-26px) scale(1.4)}
.st__cell.k1,.st__cell.k7{opacity:.55}
.st__pie{width:72px;height:72px;border-radius:50%;background:conic-gradient(var(--sk-deep) 0 28%,transparent 28% 100%),color-mix(in srgb,var(--sk-primary) 55%,white)}
.st__band{left:80px;right:80px;bottom:46px;display:flex;gap:56px;padding:18px 32px;border-radius:14px;background:var(--g-hero);color:#fff;font-size:15px;font-weight:700;letter-spacing:.02em;box-shadow:var(--shadow)}

/* cover-split · toc-split (왼쪽 사진형) — 색 판 + 걸친 사진 카드 + 포인트 원 배지 */
.st__sp-panel{left:0;top:0;bottom:0;width:340px;border-radius:0 0 72px 0;background:var(--g-hero)}
.st__sp-card{left:110px;top:150px;width:440px;height:420px;overflow:hidden;border-radius:28px;background:color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary));box-shadow:0 30px 50px -26px color-mix(in srgb,var(--sk-deep) 75%,transparent),0 0 0 8px #fff}
.st__sp-card img{width:100%;height:100%;object-fit:cover;display:block}
.st__sp-badge{left:500px;top:108px;z-index:2!important;display:grid;place-items:center;width:92px;height:92px;border-radius:50%;background:var(--g-accent);box-shadow:0 0 0 7px #fff,0 18px 30px -14px color-mix(in srgb,var(--sk-accent) 80%,transparent)}
.st__sp-badge :deep(img){filter:drop-shadow(0 4px 6px rgba(0,0,0,.18))}
.st--cover-split .st__org,.st--toc-split .st__org{color:#fff}
.st--cover-split .st__logo i,.st--toc-split .st__logo i{background:#fff}
.st--cover-split .st__logo i + i,.st--toc-split .st__logo i + i{background:var(--sk-secondary)}
.st__sp-main{left:640px;right:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:20px}
.st__sp-main h1{font-size:56px}
.st__sp-eyebrow{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:700;color:var(--sk-muted)}
.st__sp-eyebrow::before{content:'';width:10px;height:10px;border-radius:50%;background:var(--g-accent)}
.st__sp-english{font-size:15px;font-weight:800;letter-spacing:.22em;color:var(--sk-primary)}
.st__sp-main .st__sub{font-size:18px}
.st__sp-pill{align-self:flex-start;margin-top:10px!important;padding:12px 28px;border-radius:999px;background:var(--g-hero);color:#fff;font-size:16px;font-weight:700;box-shadow:0 14px 26px -14px var(--sk-primary)}
.st__sp-leaf{right:44px;bottom:40px;width:38px;height:38px;border-radius:4px 50% 50% 50%;background:var(--g-accent);transform:rotate(180deg);opacity:.9}
.st__sp-panel--toc{width:300px}
.st__sp-card--toc{left:90px;top:160px;width:380px;height:400px}
.st__sp-badge--toc{left:420px;top:120px;width:80px;height:80px}
.st__sp-right{left:570px;right:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:26px}
.st__sp-toc-head{display:grid;gap:10px}
.st__sp-toc-head p{font-size:17px;color:var(--sk-muted)}
.st__sp-list li{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:20px;padding:14px 0;border-bottom:1px solid var(--sk-line)}
.st__sp-list li:last-child{border-bottom:0}
.st__sp-list .n{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 85%,var(--sk-secondary)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 14%,white);font-size:17px;font-weight:800;color:var(--sk-primary)}
.st__sp-list li.on .n{background:var(--g-hero);color:#fff;box-shadow:0 12px 22px -10px var(--sk-primary)}
.st__sp-list .t{display:grid;gap:4px}
.st__sp-list b{font-size:23px;font-weight:800;letter-spacing:-.02em}
.st__sp-list small{font-size:14.5px;color:var(--sk-muted)}
.st__sp-list .p{font-size:16px;font-weight:700;color:var(--sk-muted)}

/* 사선 분할형 (cover-diagonal · toc-diagonal · closing-diagonal) */
.st__dg-dark{inset:0;overflow:hidden;background:linear-gradient(120deg,color-mix(in srgb,var(--sk-deep) 45%,#05080f),color-mix(in srgb,var(--sk-deep) 75%,#05080f))}
.st__dg-dark img{width:100%;height:100%;object-fit:cover;opacity:.16;filter:grayscale(.6)}
.st__dg-art{inset:0;width:1280px;height:720px}
.st__dg-empty{fill:color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary))}
.st--cover-diagonal .st__org,.st--closing-diagonal .st__org,.st--closing-message .st__org{color:#fff}
.st--cover-diagonal .st__logo i,.st--closing-diagonal .st__logo i,.st--closing-message .st__logo i{background:#fff}
.st--cover-diagonal .st__logo i + i,.st--closing-diagonal .st__logo i + i,.st--closing-message .st__logo i + i{background:var(--sk-accent)}
.st__dg-main{left:80px;top:0;bottom:0;width:500px;display:flex;flex-direction:column;justify-content:center;gap:22px;color:#fff}
.st__dg-main h1{font-size:52px;color:#fff}
.st__dg-main em{background:var(--g-accent);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__dg-eyebrow{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700;color:color-mix(in srgb,var(--sk-accent) 55%,white)}
.st__dg-eyebrow::before{content:'';width:28px;height:3px;border-radius:2px;background:var(--g-accent)}
.st__dg-sub{font-size:17px;line-height:1.65;color:rgba(255,255,255,.72);max-width:440px}
.st__dg-meta{display:flex;align-items:center;gap:18px;margin-top:8px!important;font-size:15px;font-weight:700;color:rgba(255,255,255,.86)}
.st__dg-dots{display:flex;gap:6px}
.st__dg-dots i{width:10px;height:10px;border-radius:50%;background:var(--g-accent)}
.st__dg-dots i + i{background:rgba(255,255,255,.55)}
.st__dg-dots i + i + i{background:rgba(255,255,255,.25)}
.st__dg-toc{left:80px;top:110px;bottom:30px;width:480px;display:flex;flex-direction:column;justify-content:center;gap:28px}
.st__dg-toc-head{display:grid;gap:10px}
.st__dg-toc-head p{font-size:17px;color:var(--sk-muted)}
.st__dg-list li{display:grid;grid-template-columns:50px 1fr auto;align-items:center;gap:20px;padding:13px 0;border-bottom:1px solid var(--sk-line)}
.st__dg-list li:last-child{border-bottom:0}
.st__dg-list .n{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--g-accent);color:#fff;font-size:16px;font-weight:800;box-shadow:0 10px 18px -10px var(--sk-accent)}
.st__dg-list li.alt .n{background:linear-gradient(135deg,var(--sk-deep),color-mix(in srgb,var(--sk-deep) 70%,var(--sk-primary)));box-shadow:0 10px 18px -10px var(--sk-deep)}
.st__dg-list .t{display:grid;gap:4px}
.st__dg-list b{font-size:22px;font-weight:800;letter-spacing:-.02em}
.st__dg-list small{font-size:14.5px;color:var(--sk-muted)}
.st__dg-list .p{font-size:16px;font-weight:700;color:var(--sk-muted)}
.st__dg-main--thanks{width:470px;gap:16px}
.st__dg-main--thanks .st__dg-sub{max-width:360px}
.st__dg-thanks{align-self:flex-start;white-space:nowrap;font-size:72px;font-weight:900;line-height:1;letter-spacing:-.01em;background:var(--g-accent);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__dg-thanks-ko{font-size:34px;font-weight:800;letter-spacing:-.02em;color:#fff}
.st__dg-main--thanks .st__dg-meta{flex-wrap:wrap;gap:8px 18px;margin-top:18px!important}

/* 마치며 메시지형 */
.st__cm-photo{inset:0;overflow:hidden;background:var(--g-hero)}
.st__cm-photo img{width:100%;height:100%;object-fit:cover}
.st__cm-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-deep) 92%,transparent) 0%,color-mix(in srgb,var(--sk-deep) 78%,transparent) 36%,color-mix(in srgb,var(--sk-deep) 20%,transparent) 62%,transparent 80%)}
.st--closing-message .st__org{left:auto;right:80px}
.st__cm-top{left:80px;top:56px;display:grid;gap:22px;justify-items:start;color:#fff}
.st__cm-label{padding:7px 22px;border-radius:999px;background:var(--g-accent);font-size:16px;font-weight:800;color:#fff;box-shadow:0 10px 22px -12px var(--sk-accent)}
.st__cm-heading{font-size:28px;font-weight:700;letter-spacing:-.02em}
.st__cm-mid{left:80px;top:226px;width:660px;display:grid;gap:36px;color:#fff}
.st__cm-points{display:grid;gap:14px}
.st__cm-points li{display:flex;align-items:center;gap:20px;font-size:34px;font-weight:800;letter-spacing:-.03em}
.st__cm-points li::before{content:'';flex:none;width:12px;height:12px;border-radius:3px;background:var(--g-accent)}
.st__cm-message{font-size:40px;line-height:1.3;font-weight:800;letter-spacing:-.03em}
.st__cm-message em{background:var(--g-accent);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__cm-quote{left:80px;bottom:54px;padding-left:34px;font-size:19px;line-height:1.6;color:rgba(255,255,255,.78)}
.st__cm-quote::before{content:'\201C';position:absolute;left:0;top:-14px;font-size:54px;font-weight:900;line-height:1;background:var(--g-accent);-webkit-background-clip:text;background-clip:text;color:transparent}

/* 감사합니다 중앙형 */
.st__ct-glow{border-radius:50%;filter:blur(2px)}
.st__ct-glow.a{left:-160px;top:-200px;width:560px;height:560px;background:radial-gradient(circle,color-mix(in srgb,var(--sk-secondary) 30%,transparent),transparent 68%)}
.st__ct-glow.b{right:-180px;bottom:-240px;width:640px;height:640px;background:radial-gradient(circle,color-mix(in srgb,var(--sk-primary) 22%,transparent),transparent 68%)}
.st--closing-thanks .st__org{left:50%;transform:translateX(-50%)}
.st__ct{left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.st__ct-disc{display:grid;place-items:center;width:168px;height:168px;margin-bottom:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 82%,var(--sk-secondary)));box-shadow:0 26px 40px -24px color-mix(in srgb,var(--sk-deep) 60%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 12%,white)}
.st__ct-en{font-size:18px;font-weight:800;letter-spacing:.42em;margin-right:-.42em!important;color:var(--sk-primary)}
.st__ct-ko{margin-top:6px!important;font-size:104px;font-weight:900;line-height:1.15;letter-spacing:-.04em;background:linear-gradient(100deg,var(--sk-deep),var(--sk-primary) 55%,var(--sk-secondary));-webkit-background-clip:text;background-clip:text;color:transparent}
.st__ct-line{margin-top:14px!important;font-size:19px;color:var(--sk-muted)}
.st__ct-pills{display:flex;gap:10px;margin-top:40px!important}
.st__ct-pills span{padding:10px 22px;border-radius:999px;background:#fff;box-shadow:0 8px 20px -12px color-mix(in srgb,var(--sk-deep) 50%,transparent),inset 0 0 0 1px var(--sk-line);font-size:15px;font-weight:700;color:var(--sk-ink)}
.st__ct-pills span:first-child{background:var(--g-hero);color:#fff;box-shadow:0 12px 22px -12px var(--sk-primary)}

/* 계단 사선형 (cover-stair · toc-stair · closing-stair) */
.st--cover-stair .st__org,.st--closing-stair .st__org{color:#fff;left:150px}
.st--cover-stair .st__logo i,.st--closing-stair .st__logo i{background:#fff}
.st--cover-stair .st__logo i + i,.st--closing-stair .st__logo i + i{background:var(--sk-accent)}
.st--toc-stair .st__org{left:80px}
.st__stb-head{left:80px;top:130px;width:600px;display:grid;gap:12px}
.st__stb-head p{font-size:17px;color:var(--sk-muted)}
.st__stb-cols{left:80px;top:380px;width:980px;height:260px;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:22px;align-content:center;color:#fff}
.st__stb-cols li{display:grid;gap:6px;align-content:start}
.st__stb-cols .n{font-size:38px;font-weight:900;line-height:1;margin-bottom:6px;color:#fff}
.st__stb-cols b{font-size:19px;font-weight:800;letter-spacing:-.02em;line-height:1.3}
.st__stb-cols small{font-size:13.5px;line-height:1.5;color:rgba(255,255,255,.88)}
.st__stb-cols .p{margin-top:6px;font-size:13px;font-weight:700;color:rgba(255,255,255,.75)}
.st__stb-strip{fill:var(--sk-accent)}
.st__stb-band{fill:var(--sk-accent)}
.st__stb-thanks{align-self:flex-start;white-space:nowrap;font-size:76px;font-weight:900;line-height:1;letter-spacing:-.02em;color:#fff}

/* 원형 패널형 (cover-circle · closing-circle) */
.st__cp-photo{inset:0;overflow:hidden;background:color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary))}
.st__cp-photo img{width:100%;height:100%;object-fit:cover;object-position:right center}
.st__cp-photo.wash img{filter:grayscale(.9) brightness(1.4) contrast(.78)}
.st__cp-photo.wash::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.42)}
.st__cp-circle{left:-160px;top:-500px;width:1120px;height:1120px;border-radius:50%;background:var(--sk-deep);box-shadow:0 18px 40px -26px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.st__cp-dot{right:-115px;bottom:-220px;width:420px;height:420px;border-radius:50%;background:var(--sk-accent);box-shadow:0 -6px 30px -18px color-mix(in srgb,var(--sk-accent) 45%,transparent)}
.st__cp-chev{right:96px;top:72px;width:96px;height:28px}
.st__cp-chev path{fill:var(--sk-accent)}
.st__cp-chev--br{top:auto;bottom:30px;right:80px}
.st--cover-circle .st__org,.st--closing-circle .st__org{color:#fff}
.st--cover-circle .st__logo i,.st--closing-circle .st__logo i{background:#fff}
.st--cover-circle .st__logo i + i,.st--closing-circle .st__logo i + i{background:var(--sk-accent)}
.st__cp-main{left:90px;top:130px;width:600px;display:flex;flex-direction:column;gap:20px;color:#fff}
.st__cp-main h1{font-size:58px;color:#fff}
.st__cp-main em{color:color-mix(in srgb,var(--sk-accent) 55%,#fff3c4)}
.st__cp-eyebrow{font-size:17px;font-weight:700;color:rgba(255,255,255,.78)}
.st__cp-rule{width:300px;height:1px;margin:8px 0;background:rgba(255,255,255,.55)}
.st__cp-sub{font-size:17px;line-height:1.65;color:rgba(255,255,255,.82);max-width:500px}
.st__cp-meta{display:flex;flex-wrap:wrap;gap:6px 20px;margin-top:6px!important;font-size:15px;font-weight:700;color:#fff}
.st__cp-thanks{font-size:84px;font-weight:900;font-style:italic;line-height:1;letter-spacing:-.01em;color:#fff}
.st__cp-thanks-ko{font-size:36px;font-weight:800;letter-spacing:-.02em;color:color-mix(in srgb,var(--sk-accent) 55%,#fff3c4)}
.st--closing-circle .st__cp-main{top:150px}

/* 반원 목차형 (toc-arc) */
.st__arc-panel{left:-350px;top:-110px;width:940px;height:940px;border-radius:50%;overflow:hidden;background:var(--sk-deep)}
.st__arc-panel img{position:absolute;left:350px;top:110px;width:600px;height:720px;object-fit:cover}
.st__arc-panel::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,color-mix(in srgb,var(--sk-deep) 92%,transparent),color-mix(in srgb,var(--sk-primary) 82%,transparent))}
.st--toc-arc .st__org{color:#fff}
.st--toc-arc .st__logo i{background:#fff}
.st--toc-arc .st__logo i + i{background:var(--sk-accent)}
.st__arc-head{left:80px;top:0;bottom:0;width:330px;display:flex;flex-direction:column;justify-content:center;gap:14px;color:#fff}
.st__arc-head .st__contents{font-size:58px!important;color:#fff}
.st__arc-head p{font-size:16px;line-height:1.6;color:rgba(255,255,255,.8)}
.st__arc-count{margin-top:6px!important;font-size:13px!important;font-weight:800;letter-spacing:.2em;color:color-mix(in srgb,var(--sk-accent) 55%,#fff3c4)!important}
.st__arc-badge{z-index:2!important;display:grid;place-items:center;width:78px;height:78px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 80%,white));box-shadow:0 14px 26px -14px color-mix(in srgb,var(--sk-deep) 80%,transparent);font-size:22px;font-weight:900;color:var(--sk-primary)}
.st__arc-badge.on{background:var(--g-accent);color:#fff;box-shadow:0 0 0 6px #fff,0 14px 26px -12px var(--sk-accent)}
.st__arc-badge.sm{width:64px;height:64px;font-size:19px}
.st__arc-row{right:96px;display:flex;align-items:center;gap:18px;transform:translateY(-50%);padding-bottom:12px;border-bottom:1px solid var(--sk-line)}
.st__arc-row .t{flex:1;display:grid;gap:4px}
.st__arc-row b{font-size:23px;font-weight:800;letter-spacing:-.02em}
.st__arc-row small{font-size:14.5px;color:var(--sk-muted)}
.st__arc-row .p{font-size:16px;font-weight:800;color:color-mix(in srgb,var(--sk-primary) 55%,white)}
.st__arc-row.sm b{font-size:20px}
.st__arc-row.sm{padding-bottom:8px}

/* 사선 액자형 (cover-frame) */
.st__fr-art{inset:0;width:1280px;height:720px}
.st__fr-panel{fill:var(--sk-deep)}
.st__fr-lines path{stroke:rgba(255,255,255,.05);stroke-width:1.5}
.st__fr-soft{fill:color-mix(in srgb,var(--sk-secondary) 38%,white)}
.st__fr-photo{filter:drop-shadow(0 14px 22px color-mix(in srgb,var(--sk-deep) 28%,transparent))}
.st__fr-photo.wash image{filter:grayscale(1) contrast(1.05)}
.st--cover-frame .st__org{left:auto;right:96px;top:80px;color:#fff}
.st--cover-frame .st__logo i{background:#fff}
.st--cover-frame .st__logo i + i{background:var(--sk-secondary)}
.st__fr-main{right:96px;top:0;bottom:0;width:520px;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;text-align:right;gap:22px;color:#fff}
.st__fr-main h1{font-size:56px;color:#fff}
.st__fr-main em{color:color-mix(in srgb,var(--sk-secondary) 60%,white)}
.st__fr-eyebrow{font-size:16px;font-weight:700;color:rgba(255,255,255,.72)}
.st__fr-pill{margin-top:6px!important;padding:12px 34px;border-radius:4px;background:color-mix(in srgb,var(--sk-secondary) 40%,white);color:var(--sk-deep);font-size:16px;font-weight:800}
.st__fr-meta{right:96px;bottom:60px;display:flex;gap:36px;margin:0;font-size:15px;color:#fff}
.st__fr-meta div{display:flex;gap:8px}
.st__fr-meta dt{font-weight:800}
.st__fr-meta dd{margin:0;color:rgba(255,255,255,.82)}

/* 상승 화살표형 (cover-arrow · toc-arrow) */
.st__ar-bg{inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--sk-deep) 35%,#04070d),color-mix(in srgb,var(--sk-deep) 55%,#04070d))}
.st__ar-art{inset:0;width:1280px;height:720px}
.st__ar-side polyline{fill:none;stroke:color-mix(in srgb,var(--sk-secondary) 45%,var(--sk-deep));stroke-width:56;stroke-linejoin:miter}
.st__ar-side polygon{fill:color-mix(in srgb,var(--sk-secondary) 45%,var(--sk-deep))}
.st__ar-face polyline{fill:none;stroke-width:56;stroke-linejoin:miter}
.st__ar-arrow{filter:drop-shadow(0 20px 30px rgba(0,0,0,.35))}
.st--cover-arrow .st__org,.st--toc-arrow .st__org{color:#fff}
.st--cover-arrow .st__logo i,.st--toc-arrow .st__logo i{background:#fff}
.st--cover-arrow .st__logo i + i,.st--toc-arrow .st__logo i + i{background:var(--sk-secondary)}
.st__ar-date{right:80px;top:58px;font-size:17px;font-weight:600;color:rgba(255,255,255,.78)}
.st__ar-main{left:80px;top:150px;width:820px;display:grid;gap:26px;color:#fff}
.st__ar-main h1{font-size:68px;line-height:1.18;color:#fff}
.st__ar-l1{font-weight:300;letter-spacing:-.03em}
.st__ar-l2{font-weight:800;color:color-mix(in srgb,var(--sk-secondary) 65%,white)}
.st__ar-sub{font-size:22px;font-weight:600;color:rgba(255,255,255,.66);max-width:620px;line-height:1.5}
.st__ar-foot{left:80px;bottom:64px;display:flex;align-items:center;gap:14px;color:#fff}
.st__ar-dot{width:10px;height:10px;border-radius:50%;background:var(--sk-secondary);box-shadow:0 0 0 5px color-mix(in srgb,var(--sk-secondary) 25%,transparent)}
.st__ar-foot p{display:grid;gap:4px;font-size:16px;font-weight:700}
.st__ar-foot small{font-size:14px;font-weight:500;color:rgba(255,255,255,.6)}
.st__ar-toc-head{left:80px;top:130px;width:460px;display:grid;gap:12px;color:#fff}
.st__ar-toc-head h1{font-size:60px;color:#fff}
.st__ar-toc-head p{font-size:16px;line-height:1.6;color:rgba(255,255,255,.66)}
.st__ar-grid{left:600px;right:80px;top:0;bottom:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:center;gap:48px 36px;color:#fff}
.st__ar-grid li{display:grid;gap:8px;align-content:start}
.st__ar-grid .n{font-size:34px;font-weight:800;line-height:1;color:color-mix(in srgb,var(--sk-secondary) 65%,white)}
.st__ar-grid b{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.3}
.st__ar-grid small{font-size:14px;line-height:1.5;color:rgba(255,255,255,.6)}

/* ═════ 목차 ═════ */
.st__contents{font-size:64px!important;font-weight:900!important}
.st__toc-head{left:80px;top:150px;width:440px;display:grid;gap:14px}
.st__toc-head p{font-size:17px;line-height:1.6;color:var(--sk-muted)}
.st--toc-panel .st__toc-head{top:0;bottom:0;align-content:center;width:420px}
.st__toc-head--top{top:112px;width:auto;right:80px;display:flex;align-items:baseline;gap:28px}
.st__toc-head--top h1{font-size:52px}
.st__count{margin-top:18px!important;font-size:13px!important;font-weight:800;letter-spacing:.24em;color:var(--sk-secondary)!important}
.st__side-photo{right:0;top:0;bottom:0;width:470px;overflow:hidden;border-radius:36px 0 0 36px;background:color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary))}
.st__side-photo img{width:100%;height:100%;object-fit:cover}
.st__side-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-deep) 45%,transparent),transparent 60%)}
.st__panel{right:250px;top:50%;transform:translateY(-50%);width:520px;padding:18px 22px;border-radius:24px;background:rgba(255,255,255,.96);box-shadow:0 40px 70px -30px color-mix(in srgb,var(--sk-deep) 70%,transparent),0 0 0 1px color-mix(in srgb,var(--sk-primary) 8%,white);backdrop-filter:blur(8px);display:grid}
.st__panel li{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:16px;padding:14px 12px}
.st__panel li + li{border-top:1px solid color-mix(in srgb,var(--sk-line) 70%,white)}
.st__panel li:first-child{background:var(--g-hero);color:#fff;border-radius:16px;box-shadow:0 14px 24px -14px var(--sk-deep)}
.st__panel li:first-child + li{border-top:0}
.st__panel .n{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:color-mix(in srgb,var(--sk-primary) 10%,white);color:var(--sk-primary);font-size:16px;font-weight:900}
.st__panel li:first-child .n{background:rgba(255,255,255,.18);color:#fff}
.st__panel .t{display:grid;gap:2px}
.st__panel b{font-size:20px;letter-spacing:-.01em}
.st__panel small{font-size:13.5px;color:var(--sk-muted)}
.st__panel li:first-child small{color:rgba(255,255,255,.78)}
.st__panel .p{font-size:15px;font-weight:800;color:color-mix(in srgb,var(--sk-primary) 45%,white)}
.st__panel li:first-child .p{color:rgba(255,255,255,.8)}
.st__col{left:0;top:0;bottom:0;width:400px;padding:200px 60px 0;box-sizing:border-box;background:var(--g-hero);color:#fff}
.st__col h1{font-size:76px;font-weight:900}
.st__col h1 em{color:var(--sk-accent)}
.st__col p{margin-top:24px!important;font-size:16px;line-height:1.65;opacity:.8}
.st__col-geo{position:absolute;left:40px;bottom:30px;width:180px}
.bg--plain .st__col ~ .st__org,.st__col + .st__org{color:#fff}
.st--toc-index .st__org{color:#fff}
.st--toc-index .st__org .st__logo i{background:#fff}
.st__index{left:480px;right:80px;top:150px;bottom:110px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(var(--rows),1fr);gap:20px 46px}
.st__index li{display:flex;gap:22px;align-items:flex-start;padding-top:18px;border-top:1px solid var(--sk-line)}
.st__index .n{font-size:44px;font-weight:900;line-height:1;background:var(--g-hero);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__index b{display:block;font-size:22px;margin-bottom:8px}
.st__index small{display:block;font-size:15px;line-height:1.6;color:var(--sk-muted)}

.st__toc-center{left:0;right:0;top:110px;text-align:center;display:grid;gap:12px}
.st__toc-center h1{font-size:54px}
.st__toc-center p{font-size:17px;color:var(--sk-muted)}
.st__cards{left:80px;right:80px;top:290px;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px}
.st__cards li{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:30px 14px 26px;border-radius:20px;background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 70%,white));border:1px solid color-mix(in srgb,var(--sk-primary) 12%,white);box-shadow:var(--shadow)}
.st__cards li.on{background:var(--g-hero);color:#fff}
.st__disc{display:grid;place-items:center;width:104px;height:104px;margin-bottom:6px;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fff,color-mix(in srgb,var(--sk-surface) 70%,white) 50%,color-mix(in srgb,var(--sk-secondary) 32%,white));box-shadow:0 0 0 4px rgba(255,255,255,.9),0 12px 22px -10px var(--sk-deep)}
.st__cards .n{font-size:15px;font-weight:900;color:var(--sk-accent)}
.st__cards b{font-size:20px}
.st__cards small{font-size:14px;color:var(--sk-muted)}
.st__cards li.on small{color:rgba(255,255,255,.8)}

.st__tl-left{left:80px;top:130px;width:420px;display:grid;gap:14px}
.st__tl-left p{font-size:17px;color:var(--sk-muted)}
.st__tl-icon{position:relative;display:grid;place-items:center;height:300px;margin-top:20px}
.st__tl-icon :deep(.sk-icon){position:relative;filter:drop-shadow(0 26px 34px color-mix(in srgb,var(--sk-deep) 30%,transparent))}
.st__tl{left:600px;right:80px;top:110px;bottom:90px;display:grid;align-content:space-between;padding-left:28px}
.st__tl::before{content:'';position:absolute;left:28px;top:30px;bottom:30px;width:3px;border-radius:2px;background:linear-gradient(var(--sk-secondary),var(--sk-primary))}
.st__tl li{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;gap:16px;margin-left:44px;padding:18px 24px;border-radius:16px;background:#fff;border:1px solid color-mix(in srgb,var(--sk-primary) 12%,white);box-shadow:var(--shadow)}
.st__tl .dot{position:absolute;left:-62px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--g-hero);color:#fff;font-size:13px;font-weight:800;box-shadow:0 0 0 5px #fff}
.st__tl b{display:block;font-size:22px}
.st__tl small{font-size:14.5px;color:var(--sk-muted)}
.st__tl .p{font-size:26px;font-weight:900;color:color-mix(in srgb,var(--sk-primary) 35%,white)}

.st__rows{left:80px;right:80px;top:212px;bottom:64px;display:grid;grid-template-rows:repeat(auto-fit,minmax(0,1fr));align-content:center}
.st__rows li{display:grid;grid-template-columns:96px 340px 1fr 64px;align-items:center;gap:24px;padding:0 4px;min-height:86px;border-top:1px solid var(--sk-line)}
.st__rows li:last-child{border-bottom:1px solid var(--sk-line)}
.st__rows .n{font-size:48px;font-weight:900;line-height:1;letter-spacing:-.04em;background:var(--g-hero);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__rows li:first-child .n{background:var(--g-accent);-webkit-background-clip:text;background-clip:text}
.st__rows b{font-size:25px;letter-spacing:-.02em}
.st__rows .chips{display:flex;flex-wrap:wrap;gap:8px}
.st__rows .chips span{padding:6px 14px;border-radius:999px;background:color-mix(in srgb,var(--sk-surface) 85%,white);color:var(--sk-primary);font-size:14px;font-weight:700}
.st__rows .p{text-align:right;font-size:16px;font-weight:800;color:color-mix(in srgb,var(--sk-primary) 50%,white)}
/* 아이콘 원형 */
.st--cover-icon-circle .st__bg{background:radial-gradient(70% 90% at 78% 50%,color-mix(in srgb,var(--sk-surface) 90%,white),#fff 70%)}
.st__ic-art{inset:0;z-index:0!important;pointer-events:none}
.st__ic-art > span{position:absolute}
.st__ic-ghost{left:790px;display:grid;place-items:center;width:308px;height:308px;border-radius:50%;background:color-mix(in srgb,var(--sk-secondary) 18%,white)}
.st__ic-ghost :deep(img){opacity:.32;filter:saturate(.6)}
.st__ic-ghost.top{top:-185px}.st__ic-ghost.top :deep(img){margin-top:135px}
.st__ic-ghost.bottom{bottom:-185px}.st__ic-ghost.bottom :deep(img){margin-bottom:135px}
.st__ic-halo{left:738px;top:138px;width:443px;height:443px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--sk-secondary) 22%,white) 78%,color-mix(in srgb,var(--sk-secondary) 10%,white) 92%,transparent)}
.st__ic-circle{left:775px;top:175px;display:grid;place-items:center;width:369px;height:369px;border-radius:50%;background:radial-gradient(circle at 32% 26%,color-mix(in srgb,var(--sk-secondary) 80%,white),var(--sk-primary) 55%,var(--sk-deep));box-shadow:0 36px 60px -34px var(--sk-deep)}
.st__ic-disc{display:grid;place-items:center;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,color-mix(in srgb,var(--sk-surface) 80%,white) 60%,color-mix(in srgb,var(--sk-secondary) 26%,white));box-shadow:inset 0 -10px 22px -10px color-mix(in srgb,var(--sk-deep) 35%,transparent)}
.st__ic-head{left:98px;top:208px;max-width:680px}
.st__ic-kicker{margin-bottom:14px!important;font-size:34px;font-weight:600;letter-spacing:-.02em;color:color-mix(in srgb,var(--sk-primary) 80%,var(--sk-secondary))}
.st__ic-head h1{font-size:74px;line-height:1.18;font-weight:900;letter-spacing:-.035em}
.st__ic-head .st__line{display:block}
.st__ic-meta{left:98px;bottom:78px;display:grid;gap:12px;margin:0}
.st__ic-meta div{display:flex;align-items:center;gap:16px}
.st__ic-meta dt{min-width:72px;padding:6px 18px;border-radius:999px;background:linear-gradient(135deg,var(--sk-primary),color-mix(in srgb,var(--sk-primary) 60%,var(--sk-secondary)));color:#fff;font-size:17px;font-weight:800;text-align:center;box-shadow:0 8px 14px -10px var(--sk-deep)}
.st__ic-meta dd{margin:0;font-size:19px;font-weight:600}
</style>
