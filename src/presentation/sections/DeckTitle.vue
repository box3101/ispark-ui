<script setup lang="ts">
/** 덱 공통 타이틀 — 한 덱은 variant 하나로 통일하고 글자만 장마다 바꾼다. */
import {computed} from 'vue'
import IllustrationIcon from '../system/IllustrationIcon.vue'
import PartIcon from './PartIcon.vue'
import {presentationAssetUrl} from '../system/asset-url'
import type {IllustrationId} from '../system/illustration-assets'
import type {TitleVariant} from './section-catalog'
const props = withDefaults(defineProps<{
  variant?: TitleVariant
  chapterNumber: string
  chapterLabel: string
  title: string
  subtitle?: string
  path?: string
  /** scenery: 상단 배경 풍경. 같은 장(챕터)은 같은 사진 */
  photo?: string
  /** stack: 오른쪽 위 보조 경로 · scenery: 장 이름 옆 장표 유형 */
  meta?: string
  icon?: IllustrationId
  tagline?: string
  /** 제목에서 강조할 말 */
  accent?: string
  english?: string
  /** bar: 상단 띠 왼쪽 회사·사업명, 오른쪽 문서명과 쪽 번호 */
  brand?: string
  docTitle?: string
  page?: string
  /** navtabs·progress: 덱 전체 장 이름(순서대로). 지금 장은 chapterNumber 번째 */
  chapters?: string[]
  /** crumb: 경로 맨 앞 큰 부문 (예: Ⅲ. 기술 부문) */
  part?: string
}>(), {photo: '/presentation/samples/photo-jeju-olle.webp', english: 'STRATEGY & SYSTEM', variant: 'course', tagline: 'A NEW PATH FOR A BETTER TOMORROW',
  chapters: () => ['사업 이해', '컨설팅과 제도의 반영', '시스템 구축', '데이터 이관', '수행 관리'], part: 'Ⅲ. 기술 부문'})
const parts = computed(() => {
  const a = props.accent
  if (!a || !props.title.includes(a)) return [{t: props.title, h: false}]
  const [x, y] = props.title.split(a)
  return [{t: x, h: false}, {t: a, h: true}, {t: y, h: false}]
})
const n2 = computed(() => props.chapterNumber.padStart(2, '0'))
const cur = computed(() => Math.max(0, (parseInt(props.chapterNumber, 10) || 1) - 1))
/** 장 탭: 지금 장 자리는 이 장의 이름(chapterLabel)으로 맞춘다 */
const navChapters = computed(() => props.chapters.map((c, i) => i === cur.value ? props.chapterLabel : c))
const ghostWord = computed(() => props.english.split(/[\s&]+/)[0] || 'STRATEGY')
</script>

<template>
  <header class="sk-title" :class="`sk-title--${variant}`">
    <template v-if="variant === 'scenery'">
      <span class="sk-title__scene" :style="{backgroundImage: `url(${presentationAssetUrl(photo)})`}" aria-hidden="true" />
      <p class="sk-title__scene-path"><b>{{ n2 }}</b><b>{{ chapterLabel }}</b><span v-if="meta">{{ meta }}</span></p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'eyebrow'">
      <p class="sk-title__en">{{ english }}</p>
      <h1 contenteditable="true"><template v-for="(p, i) in parts" :key="i"><em v-if="p.h" class="sk-title__em">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'badge'">
      <div class="sk-title__badge-row">
        <span class="sk-title__badge">{{ n2 }}</span>
        <div>
          <p class="sk-title__small">{{ chapterLabel }}</p>
          <h1 contenteditable="true">{{ title }}</h1>
        </div>
      </div>
      <p v-if="subtitle" class="sk-title__sub sk-title__sub--in" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'center'">
      <p class="sk-title__pill-c">{{ n2 }} · {{ chapterLabel }}</p>
      <h1 contenteditable="true"><template v-for="(p, i) in parts" :key="i"><em v-if="p.h" class="sk-title__em">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'side'">
      <div class="sk-title__side">
        <div class="sk-title__block"><span>CHAPTER</span><b>{{ n2 }}</b></div>
        <div class="sk-title__side-txt"><p class="sk-title__small sk-title__small--pri">{{ chapterLabel }}</p><h1 contenteditable="true">{{ title }}</h1><p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p></div>
      </div>
    </template>
    <template v-else-if="variant === 'keyword'">
      <p class="sk-title__small sk-title__small--pri">{{ chapterLabel }}</p>
      <h1 contenteditable="true"><template v-for="(p, i) in parts" :key="i"><mark v-if="p.h">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template></h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'tab'">
      <p class="sk-title__tabrow"><span class="sk-title__tab">{{ n2 }} {{ chapterLabel }}</span><span class="sk-title__code">{{ path || `ST-${n2}` }}</span></p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'icon'">
      <div class="sk-title__iconrow">
        <span v-if="icon" class="sk-title__disc"><PartIcon :name="icon" :size="46" /></span>
        <div><p class="sk-title__small sk-title__small--pri">{{ n2 }} · {{ chapterLabel }}</p><h1 contenteditable="true">{{ title }}</h1><p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p></div>
      </div>
    </template>
    <template v-else-if="variant === 'course'">
      <p class="sk-title__label"><IllustrationIcon v-if="icon" :name="icon" :size="30" /><b>{{ chapterNumber }}코스</b><span>·</span>{{ chapterLabel }}</p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p class="sk-title__tagline">{{ tagline }}</p>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'number'">
      <span class="sk-title__num">{{ n2 }}</span>
      <div class="sk-title__num-txt">
        <p class="sk-title__label">{{ chapterLabel }}</p>
        <h1 contenteditable="true">{{ title }}</h1>
        <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
      </div>
    </template>
    <template v-else-if="variant === 'chip'">
      <p class="sk-title__chip">{{ chapterNumber.padStart(2, '0') }} {{ chapterLabel }}</p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'bar'">
      <div class="sk-title__bar">
        <span class="sk-title__brand"><span class="sk-title__bmark" aria-hidden="true"><i /><i /></span>{{ brand || 'ISPARK' }}</span>
        <span class="sk-title__doc">{{ docTitle }}<b>{{ page || n2 }}</b></span>
      </div>
    </template>
    <template v-else-if="variant === 'crumb'">
      <p class="sk-title__crumb"><span>{{ part }}</span><i aria-hidden="true">›</i><b>{{ chapterNumber }}. {{ chapterLabel }}</b></p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
      <span class="sk-title__rule" aria-hidden="true" />
    </template>
    <template v-else-if="variant === 'navtabs'">
      <nav class="sk-title__nav" aria-label="장 위치"><span v-for="(c, i) in navChapters" :key="i" :class="{on: i === cur}"><b>{{ String(i + 1).padStart(2, '0') }}</b>{{ c }}</span></nav>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'headmsg'">
      <p class="sk-title__small sk-title__small--pri">{{ n2 }} · {{ chapterLabel }}</p>
      <h1 contenteditable="true">{{ title }}</h1>
      <div v-if="subtitle" class="sk-title__msg"><span class="sk-title__quote" aria-hidden="true">“</span><p contenteditable="true">{{ subtitle }}</p></div>
    </template>
    <template v-else-if="variant === 'progress'">
      <div class="sk-title__prog-row">
        <div>
          <p class="sk-title__small sk-title__small--pri">{{ chapterLabel }}</p>
          <h1 contenteditable="true">{{ title }}</h1>
        </div>
        <div class="sk-title__prog" aria-label="진행 위치">
          <p><b>{{ n2 }}</b> / {{ String(chapters.length).padStart(2, '0') }}</p>
          <span><i v-for="(_, i) in chapters" :key="i" :class="{done: i < cur, on: i === cur}" /></span>
        </div>
      </div>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'ghost'">
      <span class="sk-title__ghost" aria-hidden="true">{{ ghostWord }}</span>
      <p class="sk-title__small sk-title__small--pri">{{ n2 }} {{ chapterLabel }}</p>
      <h1 contenteditable="true"><template v-for="(p, i) in parts" :key="i"><em v-if="p.h" class="sk-title__em">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'ribbon'">
      <div class="sk-title__rib-row">
        <span class="sk-title__rib"><b>{{ n2 }}</b>{{ chapterLabel }}</span>
        <h1 contenteditable="true">{{ title }}</h1>
      </div>
      <p v-if="subtitle" class="sk-title__sub sk-title__sub--rib" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else>
      <p class="sk-title__path"><b>{{ path || `ST-${chapterNumber.padStart(2, '0')}` }}</b><span>{{ meta || `전략 ${chapterNumber.padStart(2, '0')} · ${chapterLabel}` }}</span></p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
  </header>
</template>

<style scoped>
.sk-title{word-break:keep-all;color:var(--sk-ink);font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif)}
.sk-title h1{margin:0;font-size:32px;line-height:1.3;font-weight:800;letter-spacing:-.02em;outline:none}
.sk-title__sub{margin:10px 0 0;font-size:17px;line-height:1.5;color:var(--sk-muted);outline:none}
.sk-title__label{display:flex;align-items:center;gap:6px;margin:0 0 10px;font-size:16px;font-weight:700;color:var(--sk-primary)}
.sk-title__label b{color:var(--sk-accent)}
.sk-title__label span{color:var(--sk-muted)}
.sk-title__tagline{margin:6px 0 0;font-size:11px;letter-spacing:.18em;color:var(--sk-secondary)}
.sk-title--number{display:flex;gap:24px;align-items:center}
.sk-title__num{flex:none;padding-right:24px;border-right:1px solid color-mix(in srgb,var(--sk-line) 85%,white);font-size:68px;line-height:1;font-weight:900;letter-spacing:-.04em;background:linear-gradient(160deg,var(--sk-primary),color-mix(in srgb,var(--sk-secondary) 70%,white));-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-title__num-txt{min-width:0}
.sk-title--number .sk-title__label{margin-bottom:6px;color:var(--sk-primary);font-size:15px}
.sk-title__chip{display:inline-block;margin:0 0 12px;padding:6px 14px;border-radius:999px;background:var(--sk-primary);color:#fff;font-size:14px;font-weight:700}
.sk-title__path{display:flex;justify-content:space-between;gap:16px;margin:0 0 8px;font-size:14px;font-weight:600;color:var(--sk-muted)}
.sk-title__path b{color:var(--sk-accent)}
.sk-title--stack h1{font-size:30px}
/* eyebrow */
.sk-title__en{margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:.24em;color:var(--sk-secondary)}
.sk-title__em{font-style:normal;background:linear-gradient(100deg,var(--sk-primary),var(--sk-secondary));-webkit-background-clip:text;background-clip:text;color:transparent}
/* badge */
.sk-title__badge-row{display:flex;align-items:center;gap:18px}
.sk-title__badge{display:grid;place-items:center;flex:none;width:62px;height:62px;border-radius:18px;background:linear-gradient(135deg,var(--sk-deep,var(--sk-primary)),var(--sk-primary));color:#fff;font-size:24px;font-weight:900;box-shadow:0 12px 22px -12px var(--sk-deep,var(--sk-primary))}
.sk-title__small{margin:0 0 4px;font-size:15px;font-weight:700;color:var(--sk-muted)}
.sk-title__small--acc{color:var(--sk-accent)}
.sk-title__sub--in{margin-left:80px!important}
/* center */
.sk-title--center{text-align:center}
.sk-title__pill-c{display:inline-block;margin:0 0 14px;padding:6px 16px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 10%,white);color:var(--sk-primary);font-size:14px;font-weight:800}
/* side */
.sk-title__side{display:flex;gap:24px;align-items:stretch}
.sk-title__block{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;flex:none;width:92px;min-height:92px;border-radius:20px;background:linear-gradient(150deg,var(--sk-deep,var(--sk-primary)),var(--sk-primary) 70%,var(--sk-secondary));color:#fff;box-shadow:0 10px 20px -14px color-mix(in srgb,var(--sk-deep,var(--sk-primary)) 60%,transparent)}
.sk-title__block b{font-size:38px;line-height:1;font-weight:900;letter-spacing:-.02em}
.sk-title__block span{font-size:10px;font-weight:800;letter-spacing:.16em;color:color-mix(in srgb,var(--sk-secondary) 40%,white)}
.sk-title__side-txt{display:flex;flex-direction:column;justify-content:center;min-width:0}
.sk-title--side h1{font-size:30px}
/* keyword */
.sk-title h1 mark{background:linear-gradient(180deg,transparent 58%,color-mix(in srgb,var(--sk-secondary) 35%,white) 58%);color:var(--sk-primary);padding:0 2px}
/* tab */
.sk-title__tabrow{display:flex;justify-content:space-between;align-items:center;margin:0 0 14px}
.sk-title__tab{padding:6px 14px;border-radius:8px;background:var(--sk-ink);color:#fff;font-size:13px;font-weight:800}
.sk-title__code{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--sk-muted)}
.sk-title__iconrow{display:flex;align-items:center;gap:16px}
.sk-title__disc{display:grid;place-items:center;flex:none;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fff,color-mix(in srgb,var(--sk-surface) 70%,white) 50%,color-mix(in srgb,var(--sk-secondary) 32%,white));box-shadow:0 0 0 3px #fff,0 10px 20px -10px var(--sk-deep,var(--sk-primary))}
.sk-title--tab h1,.sk-title--icon h1{font-size:30px}
.sk-title--icon .sk-title__sub{margin-top:6px}
/* bar: 얇은 상단 띠 하나로 제목 영역을 대신한다 (회사 · 문서명 · 쪽) */
.sk-title__bar{display:flex;align-items:center;justify-content:space-between;gap:16px;height:38px;padding:0 16px;border-radius:9px;background:linear-gradient(90deg,var(--sk-deep),color-mix(in srgb,var(--sk-deep) 82%,var(--sk-primary)));color:#fff;box-shadow:0 8px 16px -12px var(--sk-deep)}
.sk-title__brand{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;letter-spacing:.02em}
.sk-title__bmark{position:relative;width:20px;height:16px}
.sk-title__bmark i{position:absolute;top:2px;width:12px;height:12px;border-radius:50%;border:2px solid #fff;box-sizing:border-box}
.sk-title__bmark i:last-child{left:8px;border-color:color-mix(in srgb,var(--sk-secondary) 70%,white)}
.sk-title__doc{display:flex;align-items:center;font-size:12.5px;font-weight:600;opacity:.9}
.sk-title__doc b{margin-left:12px;padding-left:12px;border-left:1px solid rgba(255,255,255,.4);font-weight:800}
/* crumb: 경로 + 제목 + 가는 구분선 */
.sk-title__crumb{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:15px;font-weight:600;color:var(--sk-muted)}
.sk-title__crumb i{font-style:normal;font-size:18px;color:color-mix(in srgb,var(--sk-muted) 60%,white)}
.sk-title__crumb b{color:var(--sk-primary);font-weight:800}
.sk-title__rule{display:block;height:1px;margin-top:16px;background:linear-gradient(90deg,var(--sk-primary),color-mix(in srgb,var(--sk-line) 80%,white) 30%)}
/* navtabs: 장 이름 줄 + 지금 장 강조 */
.sk-title__nav{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}
.sk-title__nav span{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:700;color:var(--sk-muted);background:color-mix(in srgb,var(--sk-surface) 70%,white)}
.sk-title__nav span b{font-size:11.5px;color:color-mix(in srgb,var(--sk-muted) 70%,white)}
.sk-title__nav span.on{background:var(--sk-primary);color:#fff}
.sk-title__nav span.on b{color:color-mix(in srgb,var(--sk-secondary) 45%,white)}
/* headmsg: 제목 아래 핵심 메시지 상자 */
.sk-title__small--pri{color:var(--sk-primary)}
.sk-title__msg{display:flex;gap:12px;align-items:flex-start;margin-top:14px;padding:14px 18px;border-radius:14px;background:color-mix(in srgb,var(--sk-secondary) 9%,white);border:1px solid color-mix(in srgb,var(--sk-secondary) 22%,white)}
.sk-title__msg p{margin:0;font-size:17px;line-height:1.55;font-weight:600;color:var(--sk-ink);outline:none}
.sk-title__quote{flex:none;height:26px;font-size:38px;line-height:34px;font-weight:900;color:var(--sk-secondary);font-family:Georgia,serif}
/* progress: 오른쪽 진행 위치 */
.sk-title__prog-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
.sk-title__prog{flex:none;display:grid;justify-items:end;gap:8px;padding-bottom:6px}
.sk-title__prog p{margin:0;font-size:15px;font-weight:700;color:var(--sk-muted)}
.sk-title__prog p b{font-size:26px;font-weight:900;color:var(--sk-primary)}
.sk-title__prog span{display:flex;gap:6px}
.sk-title__prog i{width:8px;height:8px;border-radius:50%;background:color-mix(in srgb,var(--sk-line) 85%,white)}
.sk-title__prog i.done{background:color-mix(in srgb,var(--sk-secondary) 55%,white)}
.sk-title__prog i.on{width:26px;border-radius:4px;background:var(--sk-primary)}
/* ghost: 제목 뒤 큰 옅은 영문 */
.sk-title--ghost{position:relative;padding-top:18px}
.sk-title__ghost{position:absolute;left:-6px;top:-30px;z-index:0;font-size:96px;line-height:1;font-weight:900;letter-spacing:-.03em;color:color-mix(in srgb,var(--sk-secondary) 13%,transparent);white-space:nowrap;pointer-events:none;user-select:none}
.sk-title--ghost > :not(.sk-title__ghost){position:relative;z-index:1}
/* scenery: 위쪽에 넓고 밝은 풍경, 왼쪽(글자 쪽)과 아래로 사라진다. 글자는 상자 없이 */
.sk-title--scenery{position:relative;padding:34px 46px 40px;background:#fff;overflow:hidden}
.sk-title--scenery>:not(.sk-title__scene){position:relative}
.sk-title__scene{position:absolute;inset:0;background-size:cover;background-position:center 38%;opacity:.62;-webkit-mask-image:linear-gradient(90deg,transparent 8%,rgba(0,0,0,.16) 45%,rgba(0,0,0,.8) 76%,#000),linear-gradient(180deg,#000 42%,transparent 97%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 8%,rgba(0,0,0,.16) 45%,rgba(0,0,0,.8) 76%,#000),linear-gradient(180deg,#000 42%,transparent 97%);mask-composite:intersect}
.sk-title__scene-path{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;color:var(--sk-muted)}
.sk-title__scene-path b{font-weight:800;color:var(--sk-deep,var(--sk-ink))}
.sk-title__scene-path span{padding-left:10px;font-weight:600;border-left:1.5px solid color-mix(in srgb,var(--sk-muted) 55%,white);line-height:1}
.sk-title--scenery h1{font-size:33px}
.sk-title--scenery .sk-title__sub{margin-top:12px;color:color-mix(in srgb,var(--sk-ink) 88%,white)}
/* ribbon: 화살표 리본 라벨 + 같은 줄 제목 */
.sk-title__rib-row{display:flex;align-items:center;gap:20px}
.sk-title__rib{flex:none;display:flex;align-items:center;gap:8px;height:44px;padding:0 30px 0 16px;background:linear-gradient(135deg,var(--sk-deep,var(--sk-primary)),var(--sk-primary));color:#fff;font-size:14px;font-weight:800;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%);border-radius:8px 0 0 8px}
.sk-title__rib b{font-size:18px;font-weight:900;color:color-mix(in srgb,var(--sk-secondary) 45%,white)}
.sk-title--ribbon h1{font-size:30px}
.sk-title__sub--rib{margin-left:4px!important}
</style>
