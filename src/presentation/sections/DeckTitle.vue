<script setup lang="ts">
/** 덱 공통 타이틀 — 한 덱은 variant 하나로 통일하고 글자만 장마다 바꾼다. */
import {computed} from 'vue'
import IllustrationIcon from '../system/IllustrationIcon.vue'
import PartIcon from './PartIcon.vue'
import type {IllustrationId} from '../system/illustration-assets'
import type {TitleVariant} from './section-catalog'
const props = withDefaults(defineProps<{
  variant?: TitleVariant
  chapterNumber: string
  chapterLabel: string
  title: string
  subtitle?: string
  path?: string
  /** stack: 오른쪽 위 보조 경로 */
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
}>(), {english: 'STRATEGY & SYSTEM', variant: 'course', tagline: 'A NEW PATH FOR A BETTER TOMORROW'})
const parts = computed(() => {
  const a = props.accent
  if (!a || !props.title.includes(a)) return [{t: props.title, h: false}]
  const [x, y] = props.title.split(a)
  return [{t: x, h: false}, {t: a, h: true}, {t: y, h: false}]
})
const n2 = computed(() => props.chapterNumber.padStart(2, '0'))
</script>

<template>
  <header class="sk-title" :class="`sk-title--${variant}`">
    <template v-if="variant === 'jdc'">
      <p class="sk-title__jdc-label"><span class="sk-title__mark" aria-hidden="true"><i /><i /></span><b>{{ chapterNumber }}코스</b><span>·</span>{{ chapterLabel }}</p>
      <span class="sk-title__glow-line" aria-hidden="true" />
      <h1 contenteditable="true"><span>{{ title }}</span></h1>
      <p class="sk-title__tagline sk-title__tagline--line">{{ tagline }}</p>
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
        <div class="sk-title__block"><b>{{ n2 }}</b><span>{{ chapterLabel }}</span></div>
        <div><h1 contenteditable="true">{{ title }}</h1><p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p></div>
      </div>
    </template>
    <template v-else-if="variant === 'keyword'">
      <p class="sk-title__small sk-title__small--acc">{{ chapterLabel }}</p>
      <h1 contenteditable="true"><template v-for="(p, i) in parts" :key="i"><mark v-if="p.h">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template></h1>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'tab'">
      <p class="sk-title__tabrow"><span class="sk-title__tab">{{ n2 }} {{ chapterLabel }}</span><span class="sk-title__code">{{ path || `ST-${n2}` }}</span></p>
      <div class="sk-title__iconrow">
        <span v-if="icon" class="sk-title__disc"><PartIcon :name="icon" :size="46" /></span>
        <div><h1 contenteditable="true">{{ title }}</h1><p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p></div>
      </div>
    </template>
    <template v-else-if="variant === 'course'">
      <p class="sk-title__label"><IllustrationIcon v-if="icon" :name="icon" :size="30" /><b>{{ chapterNumber }}코스</b><span>·</span>{{ chapterLabel }}</p>
      <h1 contenteditable="true">{{ title }}</h1>
      <p class="sk-title__tagline">{{ tagline }}</p>
      <p v-if="subtitle" class="sk-title__sub" contenteditable="true">{{ subtitle }}</p>
    </template>
    <template v-else-if="variant === 'number'">
      <span class="sk-title__num">{{ chapterNumber.padStart(2, '0') }}</span>
      <div>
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
.sk-title--number{display:flex;gap:22px;align-items:flex-start}
.sk-title__num{font-size:64px;line-height:.9;font-weight:800;color:var(--sk-secondary);opacity:.55;letter-spacing:-.04em}
.sk-title--number .sk-title__label{margin-bottom:6px;color:var(--sk-muted)}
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
.sk-title__block{display:flex;flex-direction:column;justify-content:center;flex:none;width:128px;padding:14px 16px;border-radius:18px;background:linear-gradient(150deg,var(--sk-deep,var(--sk-primary)),var(--sk-primary) 70%,var(--sk-secondary));color:#fff;box-shadow:0 14px 26px -14px var(--sk-deep,var(--sk-primary))}
.sk-title__block b{font-size:40px;line-height:1;font-weight:900}
.sk-title__block span{margin-top:6px;font-size:13px;font-weight:700;opacity:.85;line-height:1.35}
.sk-title--side h1{font-size:30px}
/* keyword */
.sk-title h1 mark{background:linear-gradient(180deg,transparent 58%,color-mix(in srgb,var(--sk-secondary) 35%,white) 58%);color:var(--sk-primary);padding:0 2px}
/* tab */
.sk-title__tabrow{display:flex;justify-content:space-between;align-items:center;margin:0 0 14px}
.sk-title__tab{padding:6px 14px;border-radius:8px;background:var(--sk-ink);color:#fff;font-size:13px;font-weight:800}
.sk-title__code{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--sk-muted)}
.sk-title__iconrow{display:flex;align-items:center;gap:16px}
.sk-title__disc{display:grid;place-items:center;flex:none;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fff,color-mix(in srgb,var(--sk-surface) 70%,white) 50%,color-mix(in srgb,var(--sk-secondary) 32%,white));box-shadow:0 0 0 3px #fff,0 10px 20px -10px var(--sk-deep,var(--sk-primary))}
.sk-title--tab h1{font-size:30px}
/* jdc: 심볼 + 코스 라벨 + 그라데이션 선 + 강조 상자 제목 + 영문 줄 */
.sk-title__jdc-label{display:flex;align-items:center;gap:8px;margin:0 0 10px 18px;font-size:19px;font-weight:800;color:var(--sk-deep,var(--sk-primary))}
.sk-title__jdc-label b{color:var(--sk-accent)}
.sk-title__jdc-label span{color:var(--sk-muted);font-weight:600}
.sk-title__mark{position:relative;width:34px;height:26px;margin-right:4px}
.sk-title__mark i{position:absolute;width:20px;height:26px;border-radius:2px 100% 2px 100%;transform-origin:bottom left}
.sk-title__mark i:first-child{left:2px;bottom:0;background:linear-gradient(160deg,color-mix(in srgb,var(--sk-secondary) 60%,white),var(--sk-primary));transform:rotate(-28deg)}
.sk-title__mark i:last-child{left:10px;bottom:0;background:linear-gradient(160deg,var(--sk-secondary),var(--sk-deep,var(--sk-primary)));opacity:.85;transform:rotate(6deg)}
.sk-title__glow-line{display:block;width:62%;height:3px;margin-bottom:16px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--sk-primary) 14%,var(--sk-deep,var(--sk-primary)) 55%,transparent);box-shadow:0 3px 10px -2px color-mix(in srgb,var(--sk-primary) 50%,transparent)}
.sk-title--jdc h1{margin-left:10px;font-size:34px}
.sk-title--jdc h1 span{display:inline;padding:2px 14px;line-height:1.55;-webkit-box-decoration-break:clone;box-decoration-break:clone;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-ink) 16%,white),color-mix(in srgb,var(--sk-ink) 10%,white) 85%,color-mix(in srgb,var(--sk-ink) 4%,transparent));box-shadow:0 6px 16px -6px color-mix(in srgb,var(--sk-ink) 45%,transparent);border-radius:3px;color:var(--sk-ink)}
.sk-title__tagline--line{display:flex;align-items:center;gap:12px;margin-left:18px!important;margin-top:10px!important;color:var(--sk-muted)}
.sk-title__tagline--line::after{content:'';width:64px;height:1px;background:var(--sk-secondary)}
/* bar: 얇은 상단 띠 하나로 제목 영역을 대신한다 (회사 · 문서명 · 쪽) */
.sk-title__bar{display:flex;align-items:center;justify-content:space-between;gap:16px;height:38px;padding:0 16px;border-radius:9px;background:linear-gradient(90deg,var(--sk-deep),color-mix(in srgb,var(--sk-deep) 82%,var(--sk-primary)));color:#fff;box-shadow:0 8px 16px -12px var(--sk-deep)}
.sk-title__brand{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;letter-spacing:.02em}
.sk-title__bmark{position:relative;width:20px;height:16px}
.sk-title__bmark i{position:absolute;top:2px;width:12px;height:12px;border-radius:50%;border:2px solid #fff;box-sizing:border-box}
.sk-title__bmark i:last-child{left:8px;border-color:color-mix(in srgb,var(--sk-secondary) 70%,white)}
.sk-title__doc{display:flex;align-items:center;font-size:12.5px;font-weight:600;opacity:.9}
.sk-title__doc b{margin-left:12px;padding-left:12px;border-left:1px solid rgba(255,255,255,.4);font-weight:800}
</style>
