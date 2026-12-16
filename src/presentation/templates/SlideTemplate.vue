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
import type {CoverData, SlideBg, TocData} from './slide-templates'

const props = withDefaults(defineProps<{
  template: string
  cover?: CoverData
  toc?: TocData
  bg: SlideBg
  photos?: string[]
  icon?: IllustrationId
}>(), {photos: () => [], icon: 'growth-chart'})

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
            <PartIcon v-if="k === 2" :name="gridIcons[0]" :size="70" />
            <PartIcon v-else-if="k === 6" :name="gridIcons[1]" :size="70" />
            <PartIcon v-else-if="k === 9" :name="gridIcons[2]" :size="70" />
            <span v-else-if="k === 5" class="st__pie" />
            <PartIcon v-else-if="k === 3" :name="icon" :size="110" class="st__cell-big" />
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
          <h1 contenteditable="true" class="st__h-lg"><span v-for="(l, i) in cover.title" :key="i" class="st__line st__line--box">{{ l }}</span></h1>
          <p class="st__rule" contenteditable="true"><span />{{ cover.english }}</p>
        </div>
        <p class="st__foot" contenteditable="true">{{ cover.presenter }} · {{ cover.date }}</p>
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
.bg--photo .st__bg::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.97) 0%,rgba(255,255,255,.9) 42%,rgba(255,255,255,0) 75%)}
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
.st__grid9{right:90px;top:110px;width:470px;height:470px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.st__cell{display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-surface) 92%,var(--sk-secondary)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 10%,white)}
.st__cell.k3{border-radius:22px 50% 22px 22px;background:var(--g-hero);box-shadow:var(--shadow);transform:translate(16px,-16px) scale(1.08)}
.st__cell.k1,.st__cell.k7{opacity:.55}
.st__pie{width:76px;height:76px;border-radius:50%;background:conic-gradient(var(--sk-deep) 0 28%,transparent 28% 100%),color-mix(in srgb,var(--sk-primary) 55%,white)}
.st__band{left:80px;right:80px;bottom:46px;display:flex;gap:56px;padding:18px 32px;border-radius:14px;background:var(--g-hero);color:#fff;font-size:15px;font-weight:700;letter-spacing:.02em;box-shadow:var(--shadow)}

/* ═════ 목차 ═════ */
.st__contents{font-size:64px!important;font-weight:900!important}
.st__toc-head{left:80px;top:150px;width:440px;display:grid;gap:14px}
.st__toc-head p{font-size:17px;line-height:1.6;color:var(--sk-muted)}
.st--toc-panel .st__toc-head{top:0;bottom:0;align-content:center;width:420px}
.st__toc-head--top{top:120px;width:auto;right:80px;display:flex;align-items:baseline;gap:28px}
.st__toc-head--top h1{font-size:52px}
.st__count{margin-top:18px!important;font-size:13px!important;font-weight:800;letter-spacing:.24em;color:var(--sk-secondary)!important}
.st__side-photo{right:0;top:0;bottom:0;width:470px;overflow:hidden;border-radius:36px 0 0 36px;background:color-mix(in srgb,var(--sk-surface) 80%,var(--sk-secondary))}
.st__side-photo img{width:100%;height:100%;object-fit:cover}
.st__side-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-deep) 45%,transparent),transparent 60%)}
.st__panel{right:250px;top:50%;transform:translateY(-50%);width:520px;padding:18px 22px;border-radius:24px;background:rgba(255,255,255,.96);box-shadow:0 40px 70px -30px color-mix(in srgb,var(--sk-deep) 70%,transparent),0 0 0 1px color-mix(in srgb,var(--sk-primary) 8%,white);backdrop-filter:blur(8px);display:grid}
.st__panel li{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:16px;padding:14px 12px;border-radius:14px}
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

.st__rows{left:80px;right:80px;top:230px;display:grid}
.st__rows li{display:grid;grid-template-columns:120px 1fr auto 80px;align-items:center;gap:20px;padding:20px 0;border-bottom:1px solid var(--sk-line)}
.st__rows .n{font-size:56px;font-weight:900;line-height:1;letter-spacing:-.04em;background:var(--g-hero);-webkit-background-clip:text;background-clip:text;color:transparent}
.st__rows li:first-child .n{background:var(--g-accent);-webkit-background-clip:text;background-clip:text}
.st__rows b{font-size:26px}
.st__rows .chips{display:flex;gap:8px}
.st__rows .chips span{padding:6px 14px;border-radius:999px;background:color-mix(in srgb,var(--sk-surface) 85%,white);color:var(--sk-primary);font-size:14px;font-weight:700}
.st__rows .p{text-align:right;font-size:16px;font-weight:700;color:var(--sk-muted)}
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
