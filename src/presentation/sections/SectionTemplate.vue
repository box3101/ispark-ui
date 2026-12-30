<script setup lang="ts">
/**
 * 섹션 파츠 렌더러 — data.kind 하나로 모양을 고른다.
 * 색은 모두 --sk-* 변수에서 오므로 디자인 색만 바꾸면 전체가 함께 바뀐다.
 * 공통 시각 언어: 은은한 그라데이션 카드 · 원형 받침 아이콘 · 그라데이션 강조 칸 · 곡선 연결선.
 * 장식 바(카드 상단 색 막대·왼쪽 두꺼운 바)는 쓰지 않는다.
 */
import {computed} from 'vue'
import {phosphorGlyphs} from '../../../presentation/icons/phosphor-glyphs'
import PartIcon from './PartIcon.vue'
import {presentationAssetUrl} from '../system/asset-url'
import type {SectionData} from './section-catalog'
const props = defineProps<{data: SectionData}>()
const num = (i: number) => String(i + 1).padStart(2, '0')
const uid = 'sk' + Math.random().toString(36).slice(2, 8)
const g = (name: string) => `url(#${uid}-${name})`
/** 세로 화살 칩: 주색을 연한 쪽에서 진한 쪽으로, 마지막 칸(결과)만 강조색 */
const stackColor = (i: number, n: number) => {
  if (i === n - 1 && n > 1) return 'linear-gradient(135deg, var(--sk-accent), color-mix(in srgb, var(--sk-accent) 72%, var(--sk-deep)))'
  const t = n > 2 ? i / (n - 2) : 0
  return `color-mix(in srgb, var(--sk-primary) ${Math.round(68 + t * 32)}%, white)`
}

/** scene-card 색. PPTX 짝: body7.py */
const sceneTone = (d: {tone?: string; color?: string}) => d.color ?? (d.tone === 'accent' ? 'var(--sk-accent)' : d.tone === 'secondary' ? 'color-mix(in srgb, var(--sk-secondary) 65%, var(--sk-primary))' : 'var(--sk-primary)')

const orbit = computed(() => {
  if (props.data.kind !== 'hub-orbit') return []
  const n = props.data.nodes.length
  return props.data.nodes.map((node, i) => {
    const a = (-90 + (360 / n) * i) * Math.PI / 180
    return {...node, x: 50 + Math.cos(a) * 37, y: 50 + Math.sin(a) * 39}
  })
})
const split = (text: string, highlight?: string) => {
  if (!highlight || !text.includes(highlight)) return [{t: text, h: false}]
  const [a, b] = text.split(highlight)
  return [{t: a, h: false}, {t: highlight, h: true}, {t: b, h: false}]
}
/** 진행 탭: 「ST-01 이름」 → 코드 · 이름 */
const stSplit = (t: string) => { const m = t.match(/^([A-Za-z]+-\d+)\s+(.*)$/); return m ? {code: m[1], name: m[2]} : {code: '', name: t} }
/** 시간축 줄: 눈금 칸 수 */
const tlCols = (d: {scale?: string[]; cols?: number}) => d.scale?.length ?? d.cols ?? 6
/** 간트 + 확인 결과: 글자 길이를 재서 막대 안 → 오른쪽 → 왼쪽 순으로 자리를 고른다 (비워 둔 기간과 겹치지 않는 쪽 우선). PPTX 짝: body2.py gantt_results */
const emWidth = (s: string) => Math.max(...s.split('\n').map(l => [...l].reduce((a, c) => a + (/[가-힣]/.test(c) ? .87 : c === ' ' ? .25 : c === '·' ? .3 : .6), 0)))
const ganttResults = computed(() => {
  if (props.data.kind !== 'gantt-results') return undefined
  const d = props.data, n = d.months.length + (d.after ? 1 : 0), unit = 634 / n, pct = (v: number) => v / n * 100 + '%'
  const rows = d.rows.map(r => {
    const need = emWidth(r.text), out = (need * 13 + 14) / unit
    const clear = (a: number, b: number) => !d.hold || b <= d.hold.start || a >= d.hold.end
    const right = r.end + out <= n, left = r.start - out >= 0
    const side = need * 12.5 + 12 <= (r.end - r.start) * unit ? 'in'
      : right && clear(r.end, r.end + out) ? 'right' : left && clear(r.start - out, r.start) ? 'left' : right || !left ? 'right' : 'left'
    return {...r, side, bar: {left: pct(r.start), width: pct(r.end - r.start)}, at: side === 'right' ? {left: pct(r.end)} : {right: pct(n - r.start)}}
  })
  return {n, rows, hold: d.hold && {left: pct(d.hold.start), width: pct(d.hold.end - d.hold.start)}}
})
/** 물결 이야기: 944×400 좌표. 홀수 번째 카드는 아래, 짝수 번째는 위. PPTX 짝: body4.py story_wave */
const wave = computed(() => {
  if (props.data.kind !== 'story-wave') return undefined
  const it = props.data.items, n = it.length, cw = (944 - 31 * Math.floor(n / 2)) / (Math.floor(n / 2) + 1), step = (944 - cw) / Math.max(1, n - 1)
  const nodes = it.map((t, i) => ({...t, x: cw / 2 + i * step, y: i % 2 ? 212 : 182, up: i % 2 === 1, last: i === n - 1}))
  const p = [{x: 0, y: 197}, ...nodes, {x: 944, y: 197}]
  const d = p.slice(0, -1).reduce((a, b, i) => {
    const p0 = p[i - 1] ?? b, q = p[i + 1], p3 = p[i + 2] ?? q
    return a + ` C${b.x + (q.x - p0.x) / 6},${b.y + (q.y - p0.y) / 6} ${q.x - (p3.x - b.x) / 6},${q.y - (p3.y - b.y) / 6} ${q.x},${q.y}`
  }, 'M0,197')
  return {nodes, d, cw}
})
const trend = computed(() => {
  if (props.data.kind !== 'line-trend') return undefined
  const d = props.data, all = d.series.flatMap(x => x.values).filter((v): v is number => v !== null)
  if (d.target) all.push(d.target.value)
  const lo = Math.floor((Math.min(...all) - 8) / 10) * 10, hi = Math.ceil((Math.max(...all) + 6) / 10) * 10
  const W = 640, H = 230, x = (i: number) => 50 + (W - 90) * i / (d.labels.length - 1), y = (v: number) => 40 + (H - 76) * (1 - (v - lo) / (hi - lo))
  const lines = d.series.map((sr, k) => {
    const pts = sr.values.map((v, i) => v === null ? null : [x(i), y(v), v] as const).filter(Boolean) as (readonly [number, number, number])[]
    return {name: sr.name, dashed: sr.dashed, k, pts, path: pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + p[1]).join(' ')}
  })
  const main = lines[0], area = main.pts.length ? main.path + ` L${main.pts.at(-1)![0]},${H - 36} L${main.pts[0][0]},${H - 36} Z` : ''
  const last = lines.flatMap(l => l.pts).reduce((m, p) => p[0] > m[0] || (p[0] === m[0] && p[1] < m[1]) ? p : m, [0, H, 0] as readonly [number, number, number])
  return {W, H, x, y, lines, area, last, ticks: [lo, (lo + hi) / 2, hi], target: d.target ? {y: y(d.target.value), ...d.target} : undefined}
})
const panel = computed(() => {
  if (props.data.kind !== 'insight-panel') return undefined
  const d = props.data, max = Math.max(...d.actual, ...d.plan) * 1.12, W = 420, H = 150
  const pt = (v: number, i: number, n: number) => [16 + (W - 32) * i / (n - 1), H - 14 - (H - 44) * v / max] as const
  const line = (vs: number[]) => vs.map((v, i) => pt(v, i, vs.length)).map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + p[1]).join(' ')
  const pts = d.actual.map((v, i) => pt(v, i, d.actual.length))
  return {W, H, actual: line(d.actual), plan: line(d.plan), pts, end: pts.at(-1)!}
})
const bars = computed(() => {
  if (props.data.kind !== 'bar-growth') return undefined
  const d = props.data, W = 560, H = 250, n = d.values.length, max = Math.max(...d.values) * 1.3, bw = (W - 40) / n * .5
  const items = d.values.map((v, i) => {
    const cx = 20 + (W - 40) * (i + .5) / n, h = (H - 56) * v / max
    return {cx, x: cx - bw / 2, y: H - 30 - h, h, w: bw, v, label: d.labels[i], last: i === n - 1}
  })
  const arrow = items.map((b, i) => (i ? 'L' : 'M') + b.cx + ',' + (b.y - 26)).join(' ')
  return {W, H, items, arrow, last: items[n - 1]}
})
/** 순환 띠: 앞 절반은 위(왼→오), 뒤 절반은 아래(오→왼) */
const loop = computed(() => {
  if (props.data.kind !== 'loop-band') return undefined
  const s = props.data.steps.map((x, i) => ({...x, n: num(i)})), m = Math.ceil(s.length / 2)
  return {m, top: s.slice(0, m), bottom: s.slice(m).reverse()}
})
/** 양쪽 니즈: 원 둘레를 따라 항목 배치 */
const needs = computed(() => {
  if (props.data.kind !== 'needs-split') return undefined
  const cx = 472, cy = 148, R = 150
  const place = (items: string[], side: 'l' | 'r') => items.map((t, i) => {
    const k = items.length, f = k > 1 ? i / (k - 1) : .5
    const a = (side === 'l' ? 232 - 104 * f : -52 + 104 * f) * Math.PI / 180
    return {t, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * .92}
  })
  return {left: place(props.data.left.items, 'l'), right: place(props.data.right.items, 'r')}
})
/** STEP 머리 알약: 회색 → 연한 주색 → 주색 */
const stepHead = (i: number, n: number) => {
  if (i === n - 1) return 'var(--g-pill)'
  if (i === 0) return 'linear-gradient(135deg, color-mix(in srgb, var(--sk-muted) 42%, white), color-mix(in srgb, var(--sk-muted) 30%, white))'
  const t = Math.round(38 + 30 * i / Math.max(1, n - 2))
  return `linear-gradient(135deg, color-mix(in srgb, var(--sk-primary) ${t}%, white), color-mix(in srgb, var(--sk-secondary) ${t + 8}%, white))`
}
/** 오르는 블록: 연한 주색 → 진한 색 */
const blockColor = (i: number, n: number) => {
  const t = n > 1 ? i / (n - 1) : 1
  if (t >= 1) return 'linear-gradient(150deg, var(--sk-deep), color-mix(in srgb, var(--sk-deep) 70%, var(--sk-primary)))'
  return `linear-gradient(150deg, color-mix(in srgb, var(--sk-primary) ${Math.round(50 + t * 50)}%, white), color-mix(in srgb, color-mix(in srgb, var(--sk-primary) ${Math.round(Math.min(100, 66 + t * 70))}%, white), var(--sk-deep) ${Math.round(t * 34)}%))`
}
const cyclePos = ['tl', 'tr', 'br', 'bl']
const C = 2 * Math.PI * 54
const donutColors = ['var(--sk-primary)', 'var(--sk-accent)', 'var(--sk-secondary)']
const levelClass = {상: 'hi', 중: 'mid', 하: 'lo'} as const
const raciText = {R: '실행', A: '승인', C: '협의', I: '공유'} as const
const segColors = ['var(--sk-deep)', 'var(--sk-primary)', 'var(--sk-accent)', 'var(--sk-secondary)']
</script>

<template>
  <!-- ───── 곡선 단계 흐름 ───── -->
  <div v-if="data.kind === 'step-flow'" class="sk sk-steps" :style="{'--n': data.steps.length}">
    <svg class="sk-steps__wave" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-wave`" x1="0" x2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient></defs>
      <path d="M-10,100 C160,30 330,30 500,80 S830,140 1010,50" fill="none" :stroke="g('wave')" stroke-width="16" stroke-linecap="round" opacity=".22" />
      <path d="M-10,100 C160,30 330,30 500,80 S830,140 1010,50" fill="none" :stroke="g('wave')" stroke-width="5" stroke-linecap="round" />
    </svg>
    <article v-for="(s, i) in data.steps" :key="i" class="sk-steps__item">
      <span class="disc disc--l"><PartIcon :name="s.icon" :size="76" /></span>
      <span class="pill pill--accent">{{ num(i) }}</span>
      <h3>{{ s.title }}</h3>
      <p>{{ s.body }}</p>
    </article>
  </div>

  <!-- ───── 현재 → 목표 ───── -->
  <div v-else-if="data.kind === 'asis-tobe'" class="sk sk-compare">
    <div class="sk-compare__head"><span /><span class="tag">AS-IS · 현재</span><span /><span class="tag tag--hero">TO-BE · 목표</span></div>
    <div v-for="(r, i) in data.rows" :key="i" class="sk-compare__row">
      <div class="sk-compare__label"><span class="disc disc--m"><PartIcon :name="r.icon" :size="46" /></span><b>{{ r.label }}</b></div>
      <p class="card sk-compare__asis">{{ r.asis }}</p>
      <span class="chev" aria-hidden="true"><i /><i /></span>
      <p class="card hero sk-compare__tobe"><span class="check" aria-hidden="true">✓</span>{{ r.tobe }}</p>
    </div>
  </div>

  <!-- ───── 번호 행 ───── -->
  <div v-else-if="data.kind === 'numbered-rows'" class="sk sk-rows">
    <div v-for="(r, i) in data.rows" :key="i" class="card sk-rows__row">
      <span class="sk-rows__num" :class="{alt: i % 2}">{{ num(i) }}</span>
      <div class="sk-rows__title"><span class="disc disc--s"><PartIcon :name="r.icon" :size="34" /></span><h3>{{ r.title }}</h3></div>
      <ul><li v-for="(p, j) in r.points" :key="j">{{ p }}</li></ul>
    </div>
  </div>

  <!-- ───── 아이콘 카드 ───── -->
  <div v-else-if="data.kind === 'icon-cards'" class="sk sk-cards" :style="{'--n': data.cards.length}">
    <article v-for="(c, i) in data.cards" :key="i" class="card">
      <span class="sk-cards__glow" aria-hidden="true" />
      <span class="disc disc--l"><PartIcon :name="c.icon" :size="72" /></span>
      <span class="pill pill--accent">{{ num(i) }}</span>
      <h3>{{ c.title }}</h3>
      <p>{{ c.body }}</p>
    </article>
  </div>

  <!-- ───── 큰 숫자 ───── -->
  <div v-else-if="data.kind === 'big-metrics'" class="sk sk-metrics" :style="{'--n': data.metrics.length}">
    <article v-for="(m, i) in data.metrics" :key="i" class="card">
      <span class="disc disc--m"><PartIcon :name="m.icon" :size="46" /></span>
      <div><p class="sk-metrics__value"><b>{{ m.value }}</b>{{ m.unit }}</p><p class="sk-metrics__label">{{ m.label }}</p></div>
    </article>
  </div>

  <!-- ───── 역할별 처리 흐름 ───── -->
  <div v-else-if="data.kind === 'swimlane'" class="sk sk-lanes">
    <div v-for="(l, i) in data.lanes" :key="i" class="card sk-lanes__lane">
      <div class="sk-lanes__actor" :class="{alt: i % 2}"><span class="disc disc--s"><PartIcon :name="l.icon" :size="34" /></span><b>{{ l.actor }}</b></div>
      <ol>
        <li v-for="(s, j) in l.steps" :key="j"><span class="dot" :class="{alt: i % 2}">{{ j + 1 }}</span>{{ s }}<span v-if="j < l.steps.length - 1" class="chev chev--s" aria-hidden="true"><i /><i /></span></li>
      </ol>
    </div>
  </div>

  <!-- ───── 중심 + 주변 ───── -->
  <div v-else-if="data.kind === 'hub-orbit'" class="sk sk-hub">
    <svg class="sk-hub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="50" cy="50" rx="37" ry="39" fill="none" style="stroke:var(--sk-secondary)" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="2 6" vector-effect="non-scaling-stroke" />
      <line v-for="(n, i) in orbit" :key="i" x1="50" y1="50" :x2="n.x" :y2="n.y" style="stroke:var(--sk-secondary)" stroke-opacity=".5" stroke-width="2" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="sk-hub__center"><PartIcon :name="data.center.icon" :size="70" /><b>{{ data.center.title }}</b></div>
    <article v-for="(n, i) in orbit" :key="i" class="card sk-hub__node" :style="{left: n.x + '%', top: n.y + '%'}">
      <span class="disc disc--s"><PartIcon :name="n.icon" :size="34" /></span>
      <div><h3>{{ n.title }}</h3><p>{{ n.body }}</p></div>
    </article>
  </div>

  <!-- ───── 계단식 계층 ───── -->
  <div v-else-if="data.kind === 'cascade'" class="sk sk-cascade" :style="{'--n': data.levels.length}">
    <div class="sk-cascade__levels">
      <div v-for="(l, i) in data.levels" :key="i" class="sk-cascade__level" :style="{'--i': i}">
        <span class="disc disc--s"><PartIcon :name="l.icon" :size="32" /></span>
        <h3>{{ l.title }}</h3>
        <p>{{ l.body }}</p>
      </div>
    </div>
    <div class="sk-cascade__axis" aria-hidden="true"><span class="down">목표 하향</span><span class="up">실적 상향</span></div>
  </div>

  <!-- ───── 병행 트랙 일정 ───── -->
  <div v-else-if="data.kind === 'dual-track'" class="sk sk-track" :style="{'--m': data.months.length}">
    <div class="sk-track__grid">
      <span />
      <span v-for="m in data.months" :key="m" class="sk-track__month">{{ m }}</span>
      <template v-for="(t, i) in data.tracks" :key="i">
        <b class="sk-track__label">{{ t.label }}</b>
        <div class="sk-track__lane" :style="{gridColumn: `2 / span ${data.months.length}`}">
          <span v-for="(b, j) in t.bars" :key="j" class="sk-track__bar" :class="{alt: i % 2}"
            :style="{left: ((b.start - 1) / data.months.length * 100) + '%', width: ((b.end - b.start + 1) / data.months.length * 100) + '%'}">{{ b.label }}</span>
        </div>
      </template>
    </div>
    <div class="sk-track__marks" :style="{gridTemplateColumns: `120px repeat(${data.months.length}, 1fr)`}">
      <span v-for="(m, i) in data.milestones" :key="i" class="sk-track__mark" :style="{gridColumn: m.at + 1}"><i />{{ m.label }}</span>
    </div>
  </div>

  <!-- ───── 기본 표 (아이콘) ───── -->
  <div v-else-if="data.kind === 'table'" class="sk tbl tbl--hero">
    <table>
      <thead><tr><th v-for="(h, i) in data.head" :key="i">{{ h }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in data.rows" :key="i"><td v-for="(c, j) in r" :key="j"><span v-if="j === 0" class="tbl__first"><span v-if="data.icons?.[i]" class="disc disc--xs"><PartIcon :name="data.icons[i]" :size="26" /></span>{{ c }}</span><template v-else>{{ c }}</template></td></tr></tbody>
    </table>
  </div>

  <!-- ───── 진한 머리글 표 ───── -->
  <div v-else-if="data.kind === 'table-dark'" class="sk tbl tbl--dark">
    <table><thead><tr><th v-for="(h, i) in data.head" :key="i">{{ h }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in data.rows" :key="i"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
  </div>

  <!-- ───── 왼쪽 머리글 표 ───── -->
  <div v-else-if="data.kind === 'table-rowhead'" class="sk tbl tbl--rowhead">
    <table><thead v-if="data.head"><tr><th v-for="(h, i) in data.head" :key="i">{{ h }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in data.rows" :key="i"><th scope="row"><span class="tbl__first"><span v-if="r.icon" class="disc disc--xs"><PartIcon :name="r.icon" :size="26" /></span>{{ r.label }}</span></th><td v-for="(c, j) in r.cells" :key="j">{{ c }}</td></tr></tbody></table>
  </div>

  <!-- ───── 선택안 강조 비교표 ───── -->
  <div v-else-if="data.kind === 'table-compare'" class="sk tbl tbl--compare">
    <table><thead><tr><th v-for="(h, i) in data.head" :key="i" :class="{pick: i === data.pick}"><span v-if="i === data.pick && data.pickLabel" class="pill pill--accent">{{ data.pickLabel }}</span>{{ h }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in data.rows" :key="i"><td v-for="(c, j) in r" :key="j" :class="{pick: j === data.pick}">{{ c }}</td></tr></tbody></table>
  </div>

  <!-- ───── 적용 매트릭스 ───── -->
  <div v-else-if="data.kind === 'table-matrix'" class="sk tbl tbl--matrix">
    <table><thead><tr><th v-for="(h, i) in data.head" :key="i">{{ h }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in data.rows" :key="i"><th scope="row">{{ r.label }}</th><td v-for="(m, j) in r.marks" :key="j"><i class="mk" :class="`mk--${m}`" /></td></tr></tbody></table>
    <p v-if="data.legend" class="tbl__legend"><span><i class="mk mk--full" />전체 사용</span><span><i class="mk mk--half" />조회만</span><span><i class="mk mk--none" />해당 없음</span></p>
  </div>

  <!-- ───── 묶음 표 ───── -->
  <div v-else-if="data.kind === 'table-grouped'" class="sk tbl tbl--grouped">
    <table><thead><tr><th v-for="(h, i) in data.head" :key="i">{{ h }}</th></tr></thead>
      <tbody v-for="(gr, gi) in data.groups" :key="gi" :class="{alt: gi % 2}"><tr v-for="(r, i) in gr.rows" :key="i"><th v-if="i === 0" scope="rowgroup" :rowspan="gr.rows.length">{{ gr.label }}</th><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody></table>
  </div>

  <!-- ───── 분기 정리 ───── -->
  <div v-else-if="data.kind === 'fan-out'" class="sk sk-fan" :class="{'sk-fan--note': data.note}" :style="{'--n': data.branches.length}">
    <div class="card hero sk-fan__source">
      <span v-if="data.source.icon" class="disc disc--m"><PartIcon :name="data.source.icon" :size="46" /></span>
      <h3>{{ data.source.title }}</h3><p>{{ data.source.body }}</p>
    </div>
    <svg class="sk-fan__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-fan`" x1="0" x2="1"><stop offset="0" style="stop-color:var(--sk-primary)" /><stop offset="1" style="stop-color:var(--sk-secondary)" /></linearGradient></defs>
      <path v-for="(b, i) in data.branches" :key="i" :d="`M0,50 C50,50 50,${(i + .5) / data.branches.length * 100} 100,${(i + .5) / data.branches.length * 100}`" fill="none" :stroke="g('fan')" stroke-width="3" vector-effect="non-scaling-stroke" />
    </svg>
    <div class="sk-fan__branches">
      <div v-for="(b, i) in data.branches" :key="i" class="card sk-fan__branch" :class="{hero: b.highlight}">
        <span v-if="b.icon" class="disc disc--s"><PartIcon :name="b.icon" :size="32" /></span>
        <b>{{ b.title }}</b><span class="sk-fan__body">{{ b.body }}</span>
      </div>
    </div>
    <div v-if="data.note" class="sk-fan__note">
      <span v-if="data.note.icon" class="disc disc--s"><PartIcon :name="data.note.icon" :size="32" /></span>
      <b>{{ data.note.title }}</b><p>{{ data.note.body }}</p>
    </div>
  </div>

  <!-- ───── 변환 흐름 + 예외 ───── -->
  <div v-else-if="data.kind === 'convert-flow'" class="sk sk-conv">
    <div class="card sk-conv__box"><span v-if="data.source.icon" class="disc disc--s"><PartIcon :name="data.source.icon" :size="32" /></span><div><h3>{{ data.source.title }}</h3><p>{{ data.source.body }}</p></div></div>
    <span class="sk-conv__down" aria-hidden="true" />
    <div class="card sk-conv__box sk-conv__rule"><span v-if="data.rule.icon" class="disc disc--s"><PartIcon :name="data.rule.icon" :size="32" /></span><div><h3>{{ data.rule.title }}</h3><p>{{ data.rule.body }}</p></div></div>
    <svg class="sk-conv__fork" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 C50 14 25 10 25 24 M50 0 C50 14 75 10 75 24" fill="none" style="stroke:var(--sk-secondary)" stroke-width="2.5" vector-effect="non-scaling-stroke" /></svg>
    <div class="sk-conv__pair">
      <div class="card hero sk-conv__box"><span v-if="data.result.icon" class="disc disc--s"><PartIcon :name="data.result.icon" :size="32" /></span><div><h3>{{ data.result.title }}</h3><p>{{ data.result.body }}</p></div></div>
      <span class="sk-conv__back" aria-hidden="true"><i />반영</span>
      <div class="card sk-conv__box sk-conv__exc"><span v-if="data.exception.icon" class="disc disc--s"><PartIcon :name="data.exception.icon" :size="32" /></span><div><h3>{{ data.exception.title }}</h3><p>{{ data.exception.body }}</p></div></div>
    </div>
  </div>

  <!-- ───── 단계 간트 + 설명 ───── -->
  <div v-else-if="data.kind === 'gantt-phases'" class="sk sk-gp" :style="{'--m': data.months.length}">
    <div class="sk-gp__grid">
      <span v-if="data.focus" class="sk-gp__focus" :style="{gridColumn: data.focus + 1, gridRow: `1 / span ${data.rows.length + 1}`}"><em v-if="data.focusLabel">{{ data.focusLabel }}</em></span>
      <span class="sk-gp__corner" />
      <span v-for="(m, i) in data.months" :key="m" class="sk-gp__month" :class="{on: data.focus === i + 1}">{{ m }}</span>
      <template v-for="(r, i) in data.rows" :key="i">
        <b class="sk-gp__label" :style="{gridRow: i + 2}"><span class="dot">{{ i + 1 }}</span>{{ r.label }}</b>
        <div class="sk-gp__lane" :style="{gridRow: i + 2}">
          <span class="sk-gp__bar" :class="{on: r.highlight}" :style="{left: ((r.start - 1) / data.months.length * 100) + '%', width: ((r.end - r.start + 1) / data.months.length * 100) + '%'}">{{ r.bar }}</span>
          <span v-if="r.note" class="sk-gp__note"
            :style="r.end / data.months.length > .75 ? {right: ((data.months.length - r.start + 1) / data.months.length * 100) + '%'} : {left: (r.end / data.months.length * 100) + '%'}">{{ r.end / data.months.length > .75 ? r.note + ' ◂' : '▸ ' + r.note }}</span>
        </div>
      </template>
    </div>
    <div v-if="data.footer" class="sk-gp__footer"><b>{{ data.footer.label }}</b><span>{{ data.footer.text }}</span></div>
  </div>

  <!-- ───── 삼각 의사결정 (위 = decider-card, 양옆 = role-card 와 같은 카드) ───── -->
  <div v-else-if="data.kind === 'decision-triangle'" class="sk sk-tri" :class="{'sk-tri--two': [data.left, data.right].some(p => emWidth(p.duty) * 16 > 280)}">
    <div class="card hero sk-dcard sk-tri__top"><span class="disc disc--m"><PartIcon :name="data.top.icon" :size="42" /></span><div><h3>{{ data.top.title }}</h3><p>{{ data.top.body }}</p></div></div>
    <span class="sk-tri__wire" aria-hidden="true" />
    <span class="sk-tri__up" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 9.5 8 5.5l4 4" /></svg></span>
    <div class="sk-tri__mid">
      <b>{{ data.message }}</b>
      <span class="sk-tri__link"><em>{{ data.link }}</em></span>
    </div>
    <article v-for="(p, i) in [data.left, data.right]" :key="i" class="card sk-rcard sk-tri__who" :class="{r: i === 1}">
      <header><span class="disc disc--m"><PartIcon :name="p.icon" :size="42" /></span><div><h3>{{ p.name }}</h3><span class="pill">{{ p.role }}</span></div></header>
      <b>{{ p.duty }}</b>
      <p v-if="p.basis">{{ p.basis }}</p>
    </article>
  </div>

  <!-- ───── 의사결정자 카드 ───── -->
  <div v-else-if="data.kind === 'decider-card'" class="sk sk-decider">
    <div class="card hero sk-dcard"><span class="disc disc--m"><PartIcon :name="data.icon" :size="42" /></span><div><h3>{{ data.title }}</h3><p>{{ data.body }}</p></div></div>
  </div>

  <!-- ───── 책임자 카드 ───── -->
  <div v-else-if="data.kind === 'role-card'" class="sk sk-rolecard">
    <article class="card sk-rcard">
      <header><span class="disc disc--m"><PartIcon :name="data.icon" :size="42" /></span><div><h3>{{ data.name }}</h3><span class="pill">{{ data.role }}</span></div></header>
      <b>{{ data.duty }}</b>
      <p v-if="data.basis">{{ data.basis }}</p>
    </article>
  </div>

  <!-- ───── 담당자 카드 ───── -->
  <div v-else-if="data.kind === 'profile-cards'" class="sk sk-prof" :style="{'--n': data.people.length}">
    <article v-for="(p, i) in data.people" :key="i" class="card" :class="{lead: p.lead || data.people.length === 1}">
      <header>
        <span class="disc sk-prof__face" :style="p.photo ? {backgroundImage: `url(${presentationAssetUrl(p.photo)})`} : undefined"><PartIcon v-if="p.icon && !p.photo" :name="p.icon" :size="58" /></span>
        <div><em>{{ p.role }}</em><h3>{{ p.name }}</h3></div>
      </header>
      <section v-if="p.basis || p.tags?.length">
        <small>{{ data.basisLabel }}</small>
        <p v-if="p.basis">{{ p.basis }}</p>
        <ul v-if="p.tags?.length"><li v-for="t in p.tags" :key="t">{{ t }}</li></ul>
      </section>
      <footer><small>{{ data.dutyLabel }}</small><b>{{ p.duty }}</b></footer>
    </article>
  </div>

  <!-- ───── 물결 이야기 ───── -->
  <div v-else-if="data.kind === 'story-wave' && wave" class="sk sk-wave">
    <svg viewBox="0 0 944 400" aria-hidden="true">
      <defs><linearGradient :id="uid + '-wv'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="944" y2="0"><stop offset="0" style="stop-color:color-mix(in srgb,var(--sk-secondary) 70%,white)" /><stop offset=".6" style="stop-color:var(--sk-primary)" /><stop offset="1" style="stop-color:var(--sk-deep)" /></linearGradient></defs>
      <path :d="wave.d" fill="none" stroke-width="16" stroke-linecap="round" style="stroke:color-mix(in srgb,var(--sk-primary) 20%,white)" />
      <path :d="wave.d" fill="none" stroke-width="3.5" stroke-linecap="round" :stroke="g('wv')" />
      <path v-for="(p, i) in wave.nodes" :key="i" :d="p.up ? `M${p.x},116 V${p.y}` : `M${p.x},${p.y} V284`" fill="none" stroke-width="1.5" stroke-dasharray="4 3" style="stroke:var(--sk-secondary)" />
    </svg>
    <template v-for="(p, i) in wave.nodes" :key="i">
      <span class="disc sk-wave__disc" :style="{left: p.x + 'px', top: p.y + 'px'}"><PartIcon v-if="p.icon" :name="p.icon" :size="52" /></span>
      <article class="card" :class="{hero: p.last, up: p.up}" :style="{left: p.x - wave.cw / 2 + 'px', width: wave.cw + 'px'}"><h3>{{ p.title }}</h3><p>{{ p.body }}</p></article>
    </template>
  </div>

  <!-- ───── 이어달리기 줄 ───── -->
  <div v-else-if="data.kind === 'relay-rows'" class="sk sk-relay">
    <div class="sk-relay__head"><b>{{ data.leftHead }}</b><span /><b>{{ data.rightHead }}</b></div>
    <div v-for="(r, i) in data.rows" :key="i" class="sk-relay__row">
      <p>{{ r.from }}</p>
      <div class="sk-relay__who"><PartIcon :name="r.icon" :size="46" /><b>{{ r.who }}</b></div>
      <strong>{{ r.to }}</strong>
    </div>
  </div>

  <!-- ───── 아이콘 줄 목록 ───── -->
  <div v-else-if="data.kind === 'icon-rows'" class="sk sk-irows">
    <b v-if="data.head" class="sk-irows__head">{{ data.head }}</b>
    <ul><li v-for="(r, i) in data.rows" :key="i" class="card"><span v-if="r.icon" class="disc disc--s"><PartIcon :name="r.icon" :size="32" /></span><div><b>{{ r.title }}</b><p>{{ r.body }}</p></div></li></ul>
  </div>

  <!-- ───── 간트 + 확인 결과 ───── -->
  <div v-else-if="data.kind === 'gantt-results' && ganttResults" class="sk sk-gr" :class="{'sk-gr--hold': data.hold}" :style="{'--m': ganttResults.n, '--k': data.months.length}">
    <span class="sk-gr__panel" aria-hidden="true" />
    <div class="sk-gr__plot" aria-hidden="true"><i v-for="k in ganttResults.n - 1" :key="k" :style="{left: k / ganttResults.n * 100 + '%'}" /></div>
    <div v-if="data.hold" class="sk-gr__plot"><span class="sk-gr__hold" :style="ganttResults.hold"><em>{{ data.hold.label }}</em></span></div>
    <div class="sk-gr__head">
      <b>{{ data.labelHead }}</b>
      <div class="sk-gr__months"><span class="sk-gr__strip"><span v-for="m in data.months" :key="m">{{ m }}</span></span><span v-if="data.after" class="sk-gr__after">{{ data.after }}</span></div>
      <b class="sk-gr__rhead">{{ data.resultHead }}</b>
    </div>
    <div v-for="(r, i) in ganttResults.rows" :key="i" class="sk-gr__row">
      <b>{{ r.label }}</b>
      <div class="sk-gr__lane">
        <span class="sk-gr__bar" :class="r.tone" :style="r.bar"><template v-if="r.side === 'in'">{{ r.text }}</template></span>
        <span v-if="r.side !== 'in'" class="sk-gr__text" :class="r.side" :style="r.at">{{ r.text }}</span>
      </div>
      <span class="sk-gr__result" :class="r.tone">{{ r.result }}</span>
    </div>
  </div>

  <!-- ───── 세로 단계 (아이콘 타임라인) ───── -->
  <ol v-else-if="data.kind === 'vertical-steps'" class="sk sk-vsteps">
    <li v-for="(st, i) in data.steps" :key="i">
      <span class="sk-vsteps__node"><span class="disc disc--m"><PartIcon v-if="st.icon" :name="st.icon" :size="42" /><b v-else>{{ num(i) }}</b></span></span>
      <div class="card" :class="{hero: i === data.steps.length - 1}"><span class="pill" :class="{'pill--accent': i === data.steps.length - 1}">{{ num(i) }}</span><b>{{ st.title }}</b><em>{{ st.body }}</em></div>
    </li>
  </ol>

  <!-- ───── 전략 번호 카드 ───── -->
  <ol v-else-if="data.kind === 'index-cards'" class="sk sk-index" :style="{'--n': data.cards.length}">
    <li v-for="(c, i) in data.cards" :key="i" class="card" :class="{hero: data.current === i}">
      <p class="sk-index__top"><span class="pill pill--accent">{{ c.code }}</span><span v-if="c.icon" class="disc disc--s"><PartIcon :name="c.icon" :size="30" /></span></p>
      <small>{{ c.tag }}</small>
      <b>{{ c.title }}</b>
    </li>
  </ol>

  <!-- ───── 가로 단계 칩 ───── -->
  <ol v-else-if="data.kind === 'step-chips'" class="sk sk-chips" :style="{'--n': data.steps.length}">
    <li v-for="(st, i) in data.steps" :key="i" class="card" :class="{hero: i === data.steps.length - 1}">
      <span v-if="st.icon" class="disc disc--s"><PartIcon :name="st.icon" :size="34" /></span>
      <div><p><span class="pill" :class="{'pill--accent': i === data.steps.length - 1}">{{ num(i) }}</span><b>{{ st.title }}</b></p><em>{{ st.body }}</em></div>
    </li>
  </ol>

  <!-- ───── 이유 3단 ───── -->
  <div v-else-if="data.kind === 'reason-columns'" class="sk sk-reason" :style="{'--n': data.columns.length}">
    <article v-for="(c, i) in data.columns" :key="i" class="card">
      <header><span v-if="c.icon" class="disc disc--s"><PartIcon :name="c.icon" :size="32" /></span><h3>{{ c.title }}</h3></header>
      <p>{{ c.body }}</p>
    </article>
    <article class="card hero sk-reason__effects"><h3>{{ data.effects.title }}</h3><ul><li v-for="(e, i) in data.effects.items" :key="i"><span class="check">✓</span>{{ e }}</li></ul></article>
  </div>

  <!-- ───── 두 화면 대조 ───── -->
  <div v-else-if="data.kind === 'match-check'" class="sk sk-match">
    <div class="card sk-match__win"><header><b>{{ data.left.title }}</b></header><ul><li v-for="(t, i) in data.left.items" :key="i">{{ t }}</li></ul></div>
    <span class="sk-match__eq" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 5.5h9M3.5 10.5h9" /></svg></span>
    <div class="card sk-match__win sk-match__win--new"><header><b>{{ data.right.title }}</b></header><ul><li v-for="(t, i) in data.right.items" :key="i"><span class="check">✓</span>{{ t }}</li></ul></div>
    <span class="chev" aria-hidden="true"><i /><i /></span>
    <div class="card hero sk-match__result"><span v-if="data.result.icon" class="disc disc--s"><PartIcon :name="data.result.icon" :size="32" /></span><h3>{{ data.result.title }}</h3><p>{{ data.result.body }}</p></div>
  </div>

  <!-- ───── 추세 선 그래프 ───── -->
  <div v-else-if="data.kind === 'line-trend' && trend" class="sk card sk-trend">
    <svg :viewBox="`0 0 ${trend.W} ${trend.H}`" role="img" :aria-label="data.series.map(x => x.name).join(', ')">
      <defs>
        <linearGradient :id="`${uid}-area`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk-primary)" stop-opacity=".28" /><stop offset="1" style="stop-color:var(--sk-primary)" stop-opacity="0" /></linearGradient>
      </defs>
      <g v-for="t in trend.ticks" :key="t"><line x1="50" :x2="trend.W - 40" :y1="trend.y(t)" :y2="trend.y(t)" style="stroke:var(--sk-line)" /><text x="40" :y="trend.y(t) + 4" text-anchor="end" class="ax">{{ t }}</text></g>
      <path :d="trend.area" :fill="g('area')" />
      <g v-if="trend.target"><line x1="50" :x2="trend.W - 40" :y1="trend.target.y" :y2="trend.target.y" style="stroke:var(--sk-accent)" stroke-dasharray="6 5" stroke-width="1.5" /><text x="54" :y="trend.target.y - 7" class="tg">{{ trend.target.label }} {{ trend.target.value }}{{ data.unit }}</text></g>
      <text v-for="(l, i) in data.labels" :key="l" :x="trend.x(i)" :y="trend.H - 12" text-anchor="middle" class="ax">{{ l }}</text>
      <g v-for="ln in trend.lines" :key="ln.k" :class="`s${ln.k}`">
        <path :d="ln.path" fill="none" stroke-width="3.5" :stroke-dasharray="ln.dashed ? '7 6' : undefined" stroke-linecap="round" />
        <g v-for="(pt, i) in ln.pts" :key="i"><circle :cx="pt[0]" :cy="pt[1]" r="5.5" /><text v-if="!(ln.k && i === 0)" :x="pt[0]" :y="pt[1] + 20" text-anchor="middle" class="val">{{ pt[2] }}</text></g>
      </g>
      <g v-if="data.callout" :transform="`translate(${trend.last[0]},${trend.last[1]})`"><rect x="-136" y="-40" width="128" height="26" rx="13" class="co" /><text x="-72" y="-22" text-anchor="middle" class="cot">{{ data.callout }}</text></g>
    </svg>
    <p class="sk-trend__legend"><span v-for="ln in trend.lines" :key="ln.k" :class="`s${ln.k}`"><i :class="{dash: ln.dashed}" />{{ ln.name }}</span></p>
  </div>

  <!-- ───── 단계 화살표 (위 아이콘 · 가운데 PHASE 띠 · 아래 설명) ───── -->
  <ol v-else-if="data.kind === 'phase-arrows'" class="sk sk-phase" :style="{'--n': data.steps.length}">
    <li v-for="(s, i) in data.steps" :key="i" :style="{'--k': i / Math.max(1, data.steps.length - 1)}">
      <span class="sk-phase__disc"><svg v-if="phosphorGlyphs[s.glyph]" :viewBox="phosphorGlyphs[s.glyph].viewBox" aria-hidden="true"><path v-for="(d, j) in phosphorGlyphs[s.glyph].paths" :key="j" :d="d" /></svg></span>
      <span class="sk-phase__arrow" :class="{first: i === 0}"><i v-if="i === 0" class="sk-phase__lead" aria-hidden="true"><b /><b /><b /></i>{{ s.label }}</span>
      <h3>{{ s.title }}</h3>
      <p>{{ s.body }}</p>
    </li>
  </ol>

  <!-- ───── 단계 화살표 띠 (아이콘·설명 없이 띠만 — 아래에 상자·표를 이어 붙이는 머리줄) ───── -->
  <ol v-else-if="data.kind === 'phase-band'" class="sk sk-phase sk-phase--band" :style="{'--n': data.steps.length}">
    <li v-for="(s, i) in data.steps" :key="i" :style="{'--k': i / Math.max(1, data.steps.length - 1)}">
      <span class="sk-phase__arrow" :class="{first: i === 0}"><i v-if="i === 0" class="sk-phase__lead" aria-hidden="true"><b /><b /><b /></i><small>{{ s.label }}</small>{{ s.title }}</span>
    </li>
  </ol>

  <!-- ───── 리본 프로세스 ───── -->
  <div v-else-if="data.kind === 'ribbon-process'" class="sk sk-ribbon" :style="{'--n': data.steps.length}">
    <svg class="sk-ribbon__band" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-rb`" x1="0" x2="1"><stop offset="0" style="stop-color:var(--sk-accent)" stop-opacity=".1" /><stop offset=".14" style="stop-color:var(--sk-accent)" /><stop offset=".5" style="stop-color:var(--sk-secondary)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient></defs>
      <path d="M0,16 H955 L955,2 L1000,30 L955,58 L955,44 H0 Z" :fill="g('rb')" />
    </svg>
    <div v-for="(s, i) in data.steps" :key="i" class="sk-ribbon__step">
      <span class="sk-ribbon__num">{{ num(i) }}</span>
      <span class="sk-ribbon__bubble"><PartIcon :name="s.icon" :size="74" /></span>
      <span class="sk-ribbon__label">{{ s.title }}</span>
      <span v-if="i < data.steps.length - 1" class="sk-ribbon__chev" aria-hidden="true">»</span>
    </div>
  </div>

  <!-- ───── 세로 리본 (띠 + 원형 아이콘) ───── -->
  <ol v-else-if="data.kind === 'ribbon-vertical'" class="sk sk-vrib" :style="{'--n': data.steps.length}">
    <svg class="sk-vband" viewBox="0 0 60 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-vb`" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--sk-accent)" stop-opacity=".12" /><stop offset=".12" style="stop-color:var(--sk-accent)" /><stop offset=".5" style="stop-color:var(--sk-secondary)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient></defs>
      <path d="M16,0 V962 H2 L30,1000 L58,962 H44 V0 Z" :fill="g('vb')" />
    </svg>
    <li v-for="(s, i) in data.steps" :key="i">
      <span class="sk-vrib__bubble"><span class="sk-vrib__num" :class="{first: i === 0}">{{ num(i) }}</span><PartIcon :name="s.icon" :size="40" /></span>
      <span class="sk-vrib__text"><b :class="{first: i === 0}">{{ s.title }}</b><em v-if="s.body">{{ s.body }}</em></span>
      <span v-if="i < data.steps.length - 1" class="sk-vrib__chev" aria-hidden="true">»</span>
    </li>
  </ol>

  <!-- ───── 세로 화살 칩 (위→아래로 색이 깊어짐) ───── -->
  <ol v-else-if="data.kind === 'arrow-stack'" class="sk sk-astack">
    <li v-for="(s, i) in data.steps" :key="i" :style="{'--c': stackColor(i, data.steps.length), zIndex: data.steps.length - i}">
      <div class="sk-astack__chip">
        <span class="disc disc--s"><PartIcon :name="s.icon" :size="30" /></span>
        <span class="sk-astack__text"><small>{{ num(i) }}</small><b>{{ s.title }}</b><em v-if="s.body">{{ s.body }}</em></span>
      </div>
    </li>
  </ol>

  <!-- ───── 세로 리본 + 설명 카드 (세로 단계의 리본형) ───── -->
  <ol v-else-if="data.kind === 'ribbon-steps'" class="sk sk-rsteps">
    <svg class="sk-vband sk-vband--thin" viewBox="0 0 60 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-rs`" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".25" /><stop offset=".15" style="stop-color:var(--sk-secondary)" /><stop offset="1" style="stop-color:var(--sk-primary)" /></linearGradient></defs>
      <path d="M16,0 V966 H2 L30,1000 L58,966 H44 V0 Z" :fill="g('rs')" />
    </svg>
    <li v-for="(st, i) in data.steps" :key="i" :class="{last: i === data.steps.length - 1}">
      <span class="sk-rsteps__bubble"><PartIcon :name="st.icon || 'quality-matte'" :size="28" /></span>
      <div class="card" :class="{hero: i === data.steps.length - 1}"><span class="pill" :class="{'pill--accent': i === data.steps.length - 1}">{{ num(i) }}</span><b>{{ st.title }}</b><em>{{ st.body }}</em></div>
      <svg v-if="i < data.steps.length - 1" class="sk-rsteps__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
    </li>
  </ol>

  <!-- ───── 순환 띠 + 기반 ───── -->
  <div v-else-if="data.kind === 'loop-band' && loop" class="sk sk-loop" :style="{'--m': loop.m}">
    <div class="sk-loop__notes">
      <div v-for="s in loop.top" :key="s.n"><b v-if="s.group">{{ s.group }}</b><ul v-if="s.items"><li v-for="t in s.items" :key="t">{{ t }}</li></ul></div>
    </div>
    <div class="sk-loop__ring">
      <div class="sk-loop__inner">
        <template v-if="data.center"><span class="disc disc--m"><PartIcon :name="data.center.icon" :size="44" /></span><div><b>{{ data.center.title }}</b><small v-if="data.center.body">{{ data.center.body }}</small></div></template>
      </div>
      <ol class="sk-loop__row top"><li v-for="s in loop.top" :key="s.n"><i>{{ +s.n }}</i>{{ s.title }}</li></ol>
      <ol class="sk-loop__row bottom"><li v-for="s in loop.bottom" :key="s.n"><i>{{ +s.n }}</i>{{ s.title }}</li></ol>
    </div>
    <div class="sk-loop__notes bottom">
      <div v-for="s in loop.bottom" :key="s.n"><b v-if="s.group">{{ s.group }}</b><ul v-if="s.items"><li v-for="t in s.items" :key="t">{{ t }}</li></ul></div>
    </div>
  </div>

  <!-- ───── 기반 띠 + 가운데 원 ───── -->
  <div v-else-if="data.kind === 'hub-base'" class="sk sk-loop__hub">
      <span v-for="c in data.chips.slice(0, Math.ceil(data.chips.length / 2))" :key="c.title" class="sk-loop__chip"><PartIcon :name="c.icon" :size="26" />{{ c.title }}</span>
      <span class="sk-loop__core">{{ data.title }}</span>
      <span v-for="c in data.chips.slice(Math.ceil(data.chips.length / 2))" :key="c.title" class="sk-loop__chip"><PartIcon :name="c.icon" :size="26" />{{ c.title }}</span>
  </div>

  <!-- ───── 계층 아키텍처 ───── -->
  <div v-else-if="data.kind === 'layer-architecture'" class="sk sk-arch" :class="{'sk-arch--side': data.side}">
    <div class="sk-arch__main">
      <div class="card sk-arch__actors"><span v-for="a in data.actors" :key="a.title"><span class="disc disc--xs"><PartIcon :name="a.icon" :size="24" /></span>{{ a.title }}</span></div>
      <span class="sk-arch__up" aria-hidden="true" />
      <div class="sk-arch__channels" :style="{'--n': data.channels.length}"><span v-for="c in data.channels" :key="c">{{ c }}</span></div>
      <div class="sk-arch__domains" :style="{'--n': data.domains.length}">
        <section v-for="d in data.domains" :key="d.title"><h4>{{ d.title }}</h4><span v-for="t in d.items" :key="t">{{ t }}</span></section>
      </div>
      <div v-if="data.services" class="sk-arch__services"><b>{{ data.services.label }}</b><span v-for="t in data.services.items" :key="t">{{ t }}</span></div>
      <div class="hero sk-arch__base"><b>{{ data.base.label }}</b><span v-for="b in data.base.items" :key="b.title"><PartIcon :name="b.icon" :size="26" />{{ b.title }}</span></div>
    </div>
    <aside v-if="data.side" class="hero sk-arch__side">
      <h4>{{ data.side.title }}</h4>
      <div v-for="it in data.side.items" :key="it.title"><span class="disc disc--s"><PartIcon :name="it.icon" :size="30" /></span>{{ it.title }}</div>
    </aside>
  </div>

  <!-- ───── 과제 → 목표 ───── -->
  <div v-else-if="data.kind === 'issue-goal'" class="sk sk-ig">
    <span class="sk-ig__head">{{ data.left }}</span><span /><span class="sk-ig__head hero-pill">{{ data.right }}</span>
    <template v-for="(r, i) in data.rows" :key="i">
      <p class="sk-ig__issue">{{ r.issue }}</p>
      <span class="sk-ig__chev" aria-hidden="true">»</span>
      <p class="sk-ig__goal" :style="{'--t': 74 + 26 * i / Math.max(1, data.rows.length - 1) + '%'}">{{ r.goal }}</p>
    </template>
  </div>

  <!-- ───── 양쪽 니즈 ───── -->
  <div v-else-if="data.kind === 'needs-split' && needs" class="sk sk-needs">
    <div class="sk-needs__core">
      <div class="l"><PartIcon :name="data.left.icon" :size="40" /><b>{{ data.left.title }}</b></div>
      <div class="r"><PartIcon :name="data.right.icon" :size="40" /><b>{{ data.right.title }}</b></div>
    </div>
    <span v-for="(p, i) in needs.left" :key="'l' + i" class="sk-needs__item l" :style="{left: p.x + 'px', top: p.y + 'px'}">{{ p.t }}<i>{{ i + 1 }}</i></span>
    <span v-for="(p, i) in needs.right" :key="'r' + i" class="sk-needs__item r" :style="{left: p.x + 'px', top: p.y + 'px'}"><i>{{ i + 1 }}</i>{{ p.t }}</span>
    <p v-if="data.summary" class="card sk-needs__sum">{{ data.summary }}</p>
  </div>

  <!-- ───── 분기형 항목도 ───── -->
  <section v-else-if="data.kind === 'branch-columns'" class="sk sk-br" :style="{'--n': data.groups.length}">
    <h3 class="sk-br__head">{{ data.heading }}</h3>
    <ul class="sk-br__groups">
      <li v-for="(gr, i) in data.groups" :key="i" class="sk-br__group">
        <span class="sk-br__node" :class="{dot: !gr.icon}"><span v-if="gr.icon" class="disc disc--s"><PartIcon :name="gr.icon" :size="30" /></span></span>
        <h4>{{ gr.title }}</h4>
        <ul class="sk-br__items"><li v-for="(t, j) in gr.items" :key="j">{{ t }}</li></ul>
      </li>
    </ul>
  </section>

  <!-- ───── STEP 머리 카드 ───── -->
  <ol v-else-if="data.kind === 'step-header-cards'" class="sk sk-shc" :style="{'--n': data.steps.length}">
    <li v-for="(st, i) in data.steps" :key="i" class="card" :class="{last: i === data.steps.length - 1}">
      <span class="sk-shc__head" :style="{background: stepHead(i, data.steps.length)}">{{ st.label || `STEP ${num(i)}` }}</span>
      <h3>{{ st.title }}</h3><p class="sk-shc__sub">{{ st.subtitle }}</p>
      <ul><li v-for="t in st.points" :key="t">{{ t }}</li></ul>
      <span v-if="i < data.steps.length - 1" class="sk-shc__chev" aria-hidden="true">»</span>
    </li>
  </ol>

  <!-- ───── 주요 시책 카드 ───── -->
  <div v-else-if="data.kind === 'measure-cards'" class="sk sk-mc" :style="{'--n': data.cards.length}">
    <article v-for="(c, i) in data.cards" :key="i" class="card">
      <span class="sk-mc__tag">{{ c.tag }}</span>
      <h3>{{ c.title }}</h3>
      <p>{{ c.body }}</p>
      <span class="sk-mc__icon"><PartIcon :name="c.icon" :size="92" /></span>
    </article>
  </div>

  <!-- ───── 많은 양 표 ───── -->
  <div v-else-if="data.kind === 'table-dense'" class="sk sk-dense" :style="{gridTemplateColumns: `118px repeat(${data.head.length - 1}, minmax(0, 1.5fr)) minmax(0, .7fr)`}">
    <span class="sk-dense__corner">{{ data.corner }}</span>
    <span v-for="h in data.head" :key="h" class="sk-dense__h">{{ h }}</span>
    <template v-for="r in data.rows" :key="r.label">
      <span class="sk-dense__rh">{{ r.label }}</span>
      <span v-for="(c, j) in r.cells" :key="j" class="sk-dense__c" :class="{n: j === r.cells.length - 1}">{{ c }}</span>
    </template>
    <template v-if="data.total">
      <span class="sk-dense__rh tot">{{ data.total.label }}</span>
      <span v-for="(c, j) in data.total.cells" :key="'t' + j" class="sk-dense__c tot" :class="{n: j === data.total.cells.length - 1}">{{ c }}</span>
    </template>
  </div>

  <!-- ───── 원 사이클 + 네 카드 ───── -->
  <div v-else-if="data.kind === 'cycle-ring'" class="sk sk-cyc">
    <div class="sk-cyc__ring">
      <span class="sk-cyc__core">{{ data.center }}</span>
      <span v-for="(st, i) in data.steps.slice(0, 4)" :key="'d' + i" class="disc disc--m sk-cyc__disc" :class="cyclePos[i]"><PartIcon :name="st.icon" :size="42" /></span>
      <span v-for="k in 4" :key="'c' + k" class="sk-cyc__chev" :class="`k${k}`" aria-hidden="true">»</span>
    </div>
    <article v-for="(st, i) in data.steps.slice(0, 4)" :key="i" class="card sk-cyc__card" :class="cyclePos[i]">
      <span class="sk-cyc__no">{{ num(i) }}</span><h3>{{ st.title }}</h3><p>{{ st.body }}</p>
    </article>
  </div>

  <!-- ───── 겹친 가치 원 ───── -->
  <div v-else-if="data.kind === 'value-circles'" class="sk sk-vc">
    <span v-if="data.label" class="pill sk-vc__label">{{ data.label }}</span>
    <div class="sk-vc__row">
      <div v-for="(c, i) in data.circles" :key="i" class="sk-vc__circle" :class="`c${i % 3}`"><b>{{ c.title }}</b><i /><span>{{ c.sub }}</span></div>
    </div>
    <p v-if="data.text" class="sk-vc__text">{{ data.text }}</p>
  </div>

  <!-- ───── 사진 카드 흐름 ───── -->
  <div v-else-if="data.kind === 'photo-cards'" class="sk sk-photo" :style="{'--n': data.cards.length}">
    <template v-for="(c, i) in data.cards" :key="i">
      <figure :style="{'--k': data.cards.length > 1 ? i / (data.cards.length - 1) : 0}">
        <span class="sk-photo__img" :style="{backgroundImage: `url(${presentationAssetUrl(c.photo)})`}"><em>{{ num(i) }}</em></span>
        <figcaption class="card"><b>{{ c.title }}</b><span>{{ c.body }}</span></figcaption>
      </figure>
      <span v-if="i < data.cards.length - 1" class="sk-photo__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9.5 6l6 6-6 6" /></svg></span>
    </template>
  </div>

  <!-- ───── 오르는 단계 블록 ───── -->
  <ol v-else-if="data.kind === 'stair-blocks'" class="sk sk-sb" :style="{'--n': data.steps.length}">
    <li v-for="(st, i) in data.steps" :key="i" :style="{'--h': 96 + i * (150 / Math.max(1, data.steps.length - 1)) + 'px'}">
      <div class="sk-sb__text"><p class="sk-sb__head"><span class="pill" :class="{'pill--accent': i === data.steps.length - 1}">Step {{ i + 1 }}</span>{{ st.title }}</p><p v-for="t in st.lines" :key="t">{{ t }}</p></div>
      <div class="sk-sb__block" :class="{light: i / Math.max(1, data.steps.length - 1) < .4}" :style="{background: blockColor(i, data.steps.length)}">
        <span class="sk-sb__icon"><PartIcon :name="st.icon" :size="34" /></span>
        <template v-if="st.note"><small>{{ data.noteLabel }}</small><b class="sk-sb__note">{{ st.note }}</b></template>
        <template v-else><small>Step {{ i + 1 }}.</small><b>{{ st.title }}</b></template>
      </div>
    </li>
  </ol>

  <!-- ───── 커버리지 막대 ───── -->
  <div v-else-if="data.kind === 'coverage-bars'" class="sk card sk-cov">
    <h3 class="sk-cov__title">{{ data.title }}</h3><p v-if="data.subtitle" class="sk-cov__sub">{{ data.subtitle }}</p>
    <div v-for="(r, i) in data.rows" :key="i" class="sk-cov__row">
      <b>{{ r.label }} <small v-if="r.code">({{ r.code }})</small></b>
      <div class="sk-cov__track">
        <div class="sk-cov__bar"><span v-for="(p, j) in r.parts" :key="j" :style="{flexGrow: p, background: segColors[j]}">{{ p }}%</span></div>
        <span class="sk-cov__ok">✓</span>
      </div>
    </div>
    <p class="sk-cov__legend"><span v-for="(l, j) in data.legend" :key="l"><i :style="{background: segColors[j]}" />{{ l }}</span></p>
  </div>

  <!-- ───── 분석 패널 ───── -->
  <div v-else-if="data.kind === 'insight-panel' && panel" class="sk sk-panel">
    <header><span class="disc disc--m"><PartIcon :name="data.icon" :size="44" /></span><h3>{{ data.title }}</h3></header>
    <div class="sk-panel__chart">
      <p class="sk-panel__legend"><span><i />실적 추이</span><span><i class="dash" />목표 추이</span></p>
      <svg :viewBox="`0 0 ${panel.W} ${panel.H}`" aria-hidden="true">
        <g class="grid"><line v-for="k in 4" :key="'h' + k" x1="0" :x2="panel.W" :y1="k * panel.H / 5" :y2="k * panel.H / 5" /><line v-for="k in 7" :key="'v' + k" :x1="k * panel.W / 8" :x2="k * panel.W / 8" y1="0" :y2="panel.H" /></g>
        <path :d="panel.plan" class="plan" />
        <path :d="panel.actual" class="act" />
        <circle v-for="(p, i) in panel.pts" :key="i" :cx="p[0]" :cy="p[1]" :r="i === panel.pts.length - 1 ? 7 : 4.5" :class="{end: i === panel.pts.length - 1}" />
        <g :transform="`translate(${panel.end[0]},${panel.end[1]})`"><rect x="-118" y="-36" width="112" height="24" rx="12" class="co" /><text x="-62" y="-19" text-anchor="middle" class="cot">{{ data.callout }}</text></g>
      </svg>
    </div>
    <ul><li v-for="(it, i) in data.items" :key="i"><b>{{ it.title }}</b><span>{{ it.body }}</span></li></ul>
  </div>

  <!-- ───── SWOT ───── -->
  <div v-else-if="data.kind === 'swot'" class="sk sk-swot">
    <article v-for="(c, i) in data.cells" :key="i" class="card sk-swot__cell" :class="`q${i}`">
      <span class="sk-swot__letter">{{ c.letter }}</span>
      <div><h3>{{ c.title }}</h3><ul><li v-for="(t, j) in c.items" :key="j">{{ t }}</li></ul></div>
    </article>
    <div class="sk-swot__core"><b>{{ data.center || 'SWOT' }}</b></div>
  </div>

  <!-- ───── 범위 겹원 ───── -->
  <div v-else-if="data.kind === 'nested-scope'" class="sk sk-nest">
    <ol class="sk-nest__notes"><li v-for="(n, i) in data.notes" :key="i"><span class="dot" :class="{alt: i === data.notes.length - 1}">{{ i + 1 }}</span><div><b>{{ n.title }}</b><p>{{ n.body }}</p></div></li></ol>
    <div class="sk-nest__rings">
      <div v-for="(r, i) in data.rings" :key="i" class="sk-nest__ring" :class="`r${i}`" :style="{'--s': 1 - i * .31}">
        <small>{{ r.label }} · {{ r.name }}</small><b>{{ r.value }}</b>
      </div>
    </div>
  </div>

  <!-- ───── 세 요소 결합 ───── -->
  <div v-else-if="data.kind === 'venn'" class="sk sk-venn">
    <div class="sk-venn__row">
      <template v-for="(c, i) in data.circles" :key="i">
        <div class="sk-venn__circle" :class="{mid: i === 1}">
          <span class="disc disc--m"><PartIcon :name="c.icon" :size="44" /></span><h3>{{ c.title }}</h3><p>{{ c.body }}</p>
        </div>
        <span v-if="i < data.circles.length - 1" class="sk-venn__plus" :class="i === 0 ? 'l' : 'r'" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" /></svg></span>
      </template>
    </div>
    <p class="hero sk-venn__result"><span class="sk-venn__eq" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 5.5h9M3.5 10.5h9" /></svg></span>{{ data.result }}</p>
  </div>

  <!-- ───── 세부 전략 진행 탭 (PPTX 테스트에서 추가, 2026-12-18) ───── -->
  <ol v-else-if="data.kind === 'st-tabs'" class="sk sk-sttabs" :style="{'--n': data.items.length}">
    <li v-for="(t, i) in data.items" :key="i" :class="{on: (data.current ?? 0) === i}"><b v-if="stSplit(t).code">{{ stSplit(t).code }}</b><span>{{ stSplit(t).name }}</span></li>
  </ol>

  <!-- ───── 조건 알약 ───── -->
  <ul v-else-if="data.kind === 'condition-pills'" class="sk sk-cpills" :class="{vert: data.vertical}" :style="{'--n': data.items.length}">
    <li v-for="(it, i) in data.items" :key="i" class="card" :class="{hero: it.highlight}">
      <span class="disc disc--xs"><PartIcon :name="it.icon" :size="24" /></span>
      <p><template v-for="(p, j) in split(it.text, it.strong)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
    </li>
  </ul>

  <!-- ───── 결과 + 근거 태그 ───── -->
  <div v-else-if="data.kind === 'evidence-tags'" class="sk sk-evid" :style="{'--n': data.tags.length}">
    <div v-if="data.top" class="sk-evid__top">
      <span class="sk-evid__from">{{ data.top.from }}</span>
      <span class="sk-evid__arrow"><small v-if="data.top.label">{{ data.top.label }}</small><i /></span>
      <span class="sk-evid__to">{{ data.top.to }}</span>
    </div>
    <span v-if="data.top" class="sk-evid__stem" />
    <div class="hero sk-evid__res"><span class="disc disc--s"><PartIcon :name="data.result.icon" :size="30" /></span><b>{{ data.result.title }}</b></div>
    <svg class="sk-evid__lines" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <path d="M50 0V20" />
      <path :d="`M${50 / data.tags.length} 20H${100 - 50 / data.tags.length}`" />
      <path v-for="(t, i) in data.tags" :key="i" :d="`M${(i + .5) / data.tags.length * 100} 20V40`" />
    </svg>
    <ul class="sk-evid__tags">
      <li v-for="(t, i) in data.tags" :key="i" class="card"><span class="disc disc--s"><PartIcon :name="t.icon" :size="30" /></span><b>{{ t.title }}</b></li>
    </ul>
  </div>

  <!-- ───── 시간축 줄 비교 ───── -->
  <div v-else-if="data.kind === 'timeline-rows'" class="sk card sk-tl" :style="{'--m': tlCols(data)}">
    <div class="sk-tl__grid">
      <template v-if="data.scale"><span /><span v-for="(m, i) in data.scale" :key="'s' + i" class="sk-tl__scale">{{ m }}</span></template>
      <template v-for="(r, i) in data.rows" :key="i">
        <b class="sk-tl__label">{{ r.label }}</b>
        <div class="sk-tl__lane">
          <span v-for="(b, j) in r.bars" :key="j" class="sk-tl__bar" :class="b.style ?? 'dark'"
            :style="{left: ((b.start - 1) / tlCols(data) * 100) + '%', width: ((b.end - b.start + 1) / tlCols(data) * 100) + '%'}">{{ b.text }}</span>
        </div>
      </template>
      <span v-if="data.marker" class="sk-tl__mark" :style="{left: `calc(140px + (100% - 140px) * ${(data.marker.at - 1) / tlCols(data)})`}"><em>▲ {{ data.marker.text }}</em></span>
    </div>
    <p v-if="data.note" class="sk-tl__note">{{ data.note }}</p>
  </div>

  <!-- ───── 주인공 숫자 (2026-12-21) ───── -->
  <div v-else-if="data.kind === 'hero-number'" class="sk sk-hnum">
    <div class="card sk-hnum__num">
      <span v-if="data.icon" class="disc disc--m"><PartIcon :name="data.icon" :size="44" /></span>
      <p class="sk-hnum__value"><b>{{ data.value }}</b>{{ data.unit }}</p>
      <p class="sk-hnum__label">{{ data.label }}</p>
    </div>
    <div class="sk-hnum__body">
      <p class="sk-hnum__text"><template v-for="(p, j) in split(data.text, data.highlight)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
      <ul v-if="data.points?.length"><li v-for="(pt, i) in data.points" :key="i"><span class="check">✓</span>{{ pt }}</li></ul>
    </div>
  </div>

  <!-- ───── 사진 + 메시지 ───── -->
  <div v-else-if="data.kind === 'photo-split'" class="sk sk-psplit" :class="{rev: data.side === 'right'}">
    <div class="sk-psplit__img" :style="{backgroundImage: `url(${presentationAssetUrl(data.photo)})`}"><span v-if="data.label" class="pill pill--accent">{{ data.label }}</span></div>
    <div class="sk-psplit__body">
      <h3>{{ data.title }}</h3>
      <p v-if="data.text" class="sk-psplit__text">{{ data.text }}</p>
      <ol>
        <li v-for="(pt, i) in data.points" :key="i" class="card">
          <span v-if="pt.icon" class="disc disc--s"><PartIcon :name="pt.icon" :size="30" /></span><span v-else class="pill">{{ num(i) }}</span>
          <div><b>{{ pt.title }}</b><em>{{ pt.body }}</em></div>
        </li>
      </ol>
    </div>
  </div>

  <!-- ───── 쌓아 올리는 층 ───── -->
  <div v-else-if="data.kind === 'stack-layers'" class="sk sk-stack" :style="{'--n': data.layers.length}">
    <div class="sk-stack__tower">
      <span v-if="data.top" class="sk-stack__top">{{ data.top }}</span>
      <span v-for="k in data.layers.length" :key="k" class="sk-stack__layer"
        :style="{'--i': data.layers.length - k, '--w': data.layers.length > 1 ? (k - 1) / (data.layers.length - 1) : 1}">{{ data.layers[data.layers.length - k].label }}</span>
    </div>
    <ol class="sk-stack__notes">
      <li v-for="k in data.layers.length" :key="k"><span class="pill" :class="{'pill--accent': k === 1}">{{ num(data.layers.length - k) }}</span><div><b>{{ data.layers[data.layers.length - k].label }}</b><p>{{ data.layers[data.layers.length - k].text }}</p></div></li>
    </ol>
  </div>

  <!-- ───── 이유 강조형 (reason-columns 변형) ───── -->
  <div v-else-if="data.kind === 'reason-split'" class="sk sk-rsplit">
    <article class="card sk-rsplit__main">
      <header><span v-if="data.columns[0].icon" class="disc disc--m"><PartIcon :name="data.columns[0].icon" :size="40" /></span><h3>{{ data.columns[0].title }}</h3></header>
      <p>{{ data.columns[0].body }}</p>
    </article>
    <div class="sk-rsplit__side">
      <article v-for="(c, i) in data.columns.slice(1)" :key="i" class="card">
        <header><span v-if="c.icon" class="disc disc--xs"><PartIcon :name="c.icon" :size="24" /></span><h3>{{ c.title }}</h3></header>
        <p>{{ c.body }}</p>
      </article>
      <article class="card hero sk-rsplit__eff"><h3>{{ data.effects.title }}</h3><ul><li v-for="(e, i) in data.effects.items" :key="i"><span class="check">✓</span>{{ e }}</li></ul></article>
    </div>
  </div>

  <!-- ───── 대표 카드 + 목록 (icon-cards 변형) ───── -->
  <div v-else-if="data.kind === 'icon-feature'" class="sk sk-ifeat">
    <article class="card hero sk-ifeat__main">
      <span class="disc disc--l"><PartIcon :name="data.cards[data.feature ?? 0].icon" :size="70" /></span>
      <span class="pill pill--accent">{{ num(data.feature ?? 0) }}</span>
      <h3>{{ data.cards[data.feature ?? 0].title }}</h3>
      <p>{{ data.cards[data.feature ?? 0].body }}</p>
    </article>
    <ul class="sk-ifeat__list">
      <template v-for="(c, i) in data.cards" :key="i">
        <li v-if="i !== (data.feature ?? 0)" class="card"><span class="disc disc--s"><PartIcon :name="c.icon" :size="32" /></span><span class="pill">{{ num(i) }}</span><div><b>{{ c.title }}</b><em>{{ c.body }}</em></div></li>
      </template>
    </ul>
  </div>

  <!-- ───── 원형 단계 흐름 ───── -->
  <ol v-else-if="data.kind === 'circle-flow'" class="sk sk-cflow" :style="{'--n': data.steps.length}">
    <li v-for="(st, i) in data.steps" :key="i" :class="{last: i === data.steps.length - 1}">
      <span class="sk-cflow__node"><span class="disc disc--l"><PartIcon :name="st.icon" :size="64" /></span><em>{{ num(i) }}</em></span>
      <span v-if="i < data.steps.length - 1" class="sk-cflow__bar" :class="{to: i === data.steps.length - 2}" :style="{'--k': data.steps.length > 2 ? i / (data.steps.length - 2) : 1}"><i>»</i></span>
      <b>{{ st.title }}</b><small>{{ st.body }}</small>
    </li>
  </ol>

  <!-- ───── 겹치는 세 원 ───── -->
  <div v-else-if="data.kind === 'venn-overlap'" class="sk sk-vo">
    <div class="sk-vo__stage">
      <div v-for="(c, i) in data.circles.slice(0, 3)" :key="i" class="sk-vo__c" :class="`c${i}`">
        <span v-if="c.icon" class="disc disc--s"><PartIcon :name="c.icon" :size="30" /></span>
        <b>{{ c.title }}</b><small v-if="c.body">{{ c.body }}</small>
      </div>
      <span class="sk-vo__core">{{ data.core }}</span>
    </div>
    <p v-if="data.result" class="hero sk-vo__result"><template v-for="(p, j) in split(data.result, data.highlight)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 더하기 공식 카드 ───── -->
  <div v-else-if="data.kind === 'formula-cards'" class="sk sk-fc">
    <template v-for="(it, i) in data.items" :key="i">
      <article class="card sk-fc__item"><span class="disc disc--m"><PartIcon :name="it.icon" :size="42" /></span><b>{{ it.title }}</b><small v-if="it.body">{{ it.body }}</small></article>
      <span class="sk-fc__op" aria-hidden="true"><svg viewBox="0 0 16 16"><path v-if="i < data.items.length - 1" d="M8 3.5v9M3.5 8h9" /><path v-else d="M3.5 5.5h9M3.5 10.5h9" /></svg></span>
    </template>
    <article class="hero sk-fc__res"><span v-if="data.result.icon" class="disc disc--m"><PartIcon :name="data.result.icon" :size="42" /></span><div><b>{{ data.result.title }}</b><small v-if="data.result.body">{{ data.result.body }}</small></div></article>
  </div>

  <!-- ───── 번호 목록 ───── -->
  <ol v-else-if="data.kind === 'numbered-list'" class="sk sk-nlist">
    <li v-for="(t, i) in data.items" :key="i" class="card"><span class="sk-nlist__no">{{ i + 1 }}</span><p>{{ t }}</p></li>
  </ol>

  <!-- ───── 핵심 수치 타일 ───── -->
  <div v-else-if="data.kind === 'kpi-tiles'" class="sk sk-kpi" :style="{'--n': Math.ceil(data.tiles.length / 2)}">
    <div class="card hero sk-kpi__lead"><span class="disc disc--l"><PartIcon :name="data.lead.icon" :size="70" /></span><h3>{{ data.lead.title }}</h3><p>{{ data.lead.body }}</p></div>
    <div class="sk-kpi__tiles">
      <article v-for="(t, i) in data.tiles" :key="i" class="card">
        <p class="sk-kpi__value"><b>{{ t.value }}</b>{{ t.unit }}</p>
        <p class="sk-kpi__label">{{ t.label }}</p>
        <span v-if="t.delta" class="sk-kpi__delta">{{ t.delta }}</span>
      </article>
    </div>
  </div>

  <!-- ───── 문장형 지표 카드 ───── PPTX 짝: body5.py kpi_text -->
  <div v-else-if="data.kind === 'kpi-text'" class="sk sk-kpit" :class="{'sk-kpit--top': data.head === 'top'}">
    <h3 class="sk-kpit__head">{{ data.title }}</h3>
    <div class="sk-kpit__items" :style="{'--n': data.items.length}">
      <article v-for="(t, i) in data.items" :key="i" class="card">
        <span v-if="t.icon" class="disc sk-kpit__disc"><PartIcon :name="t.icon" :size="40" /></span>
        <div class="sk-kpit__text">
          <span v-if="t.tag" class="sk-kpit__tag">{{ t.tag }}</span>
          <p class="sk-kpit__label">{{ t.label }}</p>
          <p class="sk-kpit__value"><template v-for="(s, k) in split(t.value, t.highlight)" :key="k"><b v-if="s.h">{{ s.t }}</b><template v-else>{{ s.t }}</template></template></p>
          <p v-if="t.note" class="sk-kpit__note">{{ t.note }}</p>
        </div>
      </article>
    </div>
  </div>

  <!-- ───── 입체 장면 카드 ───── PPTX 짝: body7.py scene_card -->
  <article v-else-if="data.kind === 'scene-card'" class="sk sk-scene" :style="{'--c': sceneTone(data)}">
    <span v-if="data.tag" class="sk-scene__tag"><b v-if="data.no">{{ data.no }}</b>{{ data.tag }}</span>
    <h3>{{ data.title }}</h3>
    <p v-if="data.asis" class="sk-scene__asis"><b>As-is</b> {{ data.asis }}</p>
    <div class="sk-scene__dome"><i aria-hidden="true" /><PartIcon :name="data.icon" :size="104" :set="data.iconSet" /><PartIcon v-if="data.sub" class="sk-scene__sub" :name="data.sub" :size="64" :set="data.iconSet" /></div>
    <ol class="sk-scene__steps">
      <template v-for="(s, j) in data.steps" :key="j">
        <li><svg v-if="s.glyph && phosphorGlyphs[s.glyph]" :viewBox="phosphorGlyphs[s.glyph].viewBox" aria-hidden="true"><path v-for="(p, k) in phosphorGlyphs[s.glyph].paths" :key="k" :d="p" /></svg><span>{{ s.text }}</span></li>
        <li v-if="j < data.steps.length - 1" class="sk-scene__chev" aria-hidden="true"><i /></li>
      </template>
    </ol>
    <p v-if="data.body" class="sk-scene__body">{{ data.body }}</p>
    <p v-if="data.result" class="sk-scene__result"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M7 13l5 5 5-5" /></svg>{{ data.result }}</p>
  </article>

  <!-- ───── 포지션 매트릭스 ───── -->
  <div v-else-if="data.kind === 'quadrant'" class="sk sk-quad" :class="{'sk-quad--notes': data.notes?.length}">
    <div class="sk-quad__plot">
      <span class="sk-quad__hot" aria-hidden="true" />
      <span class="sk-quad__ax sk-quad__ax--x" aria-hidden="true" /><span class="sk-quad__ax sk-quad__ax--y" aria-hidden="true" />
      <small class="sk-quad__lab xl">{{ data.xAxis[0] }}</small><small class="sk-quad__lab xh">{{ data.xAxis[1] }} ▸</small>
      <small class="sk-quad__lab yl">{{ data.yAxis[0] }}</small><small class="sk-quad__lab yh">▴ {{ data.yAxis[1] }}</small>
      <span v-for="(pt, i) in data.points" :key="i" class="sk-quad__pt" :class="{us: pt.us}" :style="{left: pt.x + '%', top: (100 - pt.y) + '%', '--z': pt.size || 1}"><i /><em>{{ pt.label }}</em></span>
    </div>
    <ul v-if="data.notes?.length" class="sk-quad__notes"><li v-for="(n, i) in data.notes" :key="i" class="card" :class="{hero: i === 0}"><b>{{ n.title }}</b><p>{{ n.body }}</p></li></ul>
  </div>

  <!-- ───── 비율 도넛 ───── -->
  <div v-else-if="data.kind === 'donuts'" class="sk sk-donuts" :style="{'--n': data.items.length}">
    <article v-for="(d, i) in data.items" :key="i" class="card">
      <span class="sk-donuts__ring">
        <svg viewBox="0 0 140 140" aria-hidden="true">
          <circle cx="70" cy="70" r="54" fill="none" style="stroke:color-mix(in srgb,var(--sk-secondary) 16%,white)" stroke-width="16" />
          <circle cx="70" cy="70" r="54" fill="none" :style="{stroke: donutColors[i % 3]}" stroke-width="16" stroke-linecap="round" :stroke-dasharray="`${Math.max(d.value / 100 * C - 1, 1)} ${C}`" transform="rotate(-90 70 70)" />
        </svg>
        <p class="sk-donuts__v" :style="{color: donutColors[i % 3]}"><b>{{ d.value }}</b>%</p>
      </span>
      <h3>{{ d.label }}</h3><p class="sk-donuts__note">{{ d.note }}</p>
    </article>
  </div>

  <!-- ───── 수행 조직도 ───── -->
  <div v-else-if="data.kind === 'org-chart'" class="sk sk-org" :style="{'--n': data.teams.length}">
    <div class="sk-org__head">
      <div v-if="data.sides?.[0]" class="sk-org__side l"><b>{{ data.sides[0].role }}</b><span>{{ data.sides[0].name }}</span></div><span v-else />
      <i class="sk-org__dash" :class="{off: !data.sides?.[0]}" />
      <div class="card hero sk-org__top"><span class="disc disc--m"><PartIcon :name="data.top.icon" :size="44" /></span><div><b>{{ data.top.role }}</b><span>{{ data.top.name }}</span></div></div>
      <i class="sk-org__dash" :class="{off: !data.sides?.[1]}" />
      <div v-if="data.sides?.[1]" class="sk-org__side"><b>{{ data.sides[1].role }}</b><span>{{ data.sides[1].name }}</span></div><span v-else />
    </div>
    <span class="sk-org__stem" aria-hidden="true" />
    <div class="sk-org__teams">
      <article v-for="(t, i) in data.teams" :key="i" class="card sk-org__team"><header>{{ t.name }}</header><ul><li v-for="(m, j) in t.members" :key="j">{{ m }}</li></ul></article>
    </div>
  </div>

  <!-- ───── 단계형 옵션 카드 ───── -->
  <div v-else-if="data.kind === 'tier-cards'" class="sk sk-tier" :style="{'--n': data.tiers.length}">
    <article v-for="(t, i) in data.tiers" :key="i" class="card" :class="{hero: t.pick}">
      <span v-if="t.pick && data.pickLabel" class="pill pill--accent sk-tier__badge">{{ data.pickLabel }}</span>
      <h3>{{ t.name }}</h3>
      <p class="sk-tier__value"><b>{{ t.value }}</b>{{ t.unit }}</p>
      <p class="sk-tier__note">{{ t.note }}</p>
      <ul><li v-for="(f, j) in t.features" :key="j"><span class="check">✓</span>{{ f }}</li></ul>
    </article>
  </div>

  <!-- ───── 성장 막대 ───── -->
  <div v-else-if="data.kind === 'bar-growth' && bars" class="sk sk-bars">
    <div class="sk-bars__stats"><article v-for="(st, i) in data.stats" :key="i" class="card" :class="{hero: i === 0}"><b>{{ st.value }}</b><span>{{ st.label }}</span></article></div>
    <svg :viewBox="`0 0 ${bars.W} ${bars.H}`" role="img" :aria-label="data.callout">
      <defs>
        <linearGradient :id="`${uid}-bar`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk-secondary)" /><stop offset="1" style="stop-color:var(--sk-secondary)" stop-opacity=".35" /></linearGradient>
        <linearGradient :id="`${uid}-barL`" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk-primary)" /><stop offset="1" style="stop-color:var(--sk-deep)" /></linearGradient>
        <marker :id="`${uid}-ah`" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" style="fill:var(--sk-accent)" /></marker>
      </defs>
      <line x1="10" :x2="bars.W - 10" :y1="bars.H - 30" :y2="bars.H - 30" style="stroke:var(--sk-line)" />
      <g v-for="(b, i) in bars.items" :key="i">
        <rect :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="8" :fill="b.last ? g('barL') : g('bar')" />
        <text :x="b.cx" :y="b.y + 20" text-anchor="middle" class="bv" :class="{l: b.last}">{{ b.v }}</text>
        <text :x="b.cx" :y="bars.H - 10" text-anchor="middle" class="ax">{{ b.label }}</text>
      </g>
      <path :d="bars.arrow" fill="none" style="stroke:var(--sk-accent)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round" :marker-end="g('ah')" />
      <g :transform="`translate(${bars.last.cx},${bars.last.y - 44})`"><rect x="-128" y="-16" width="112" height="28" rx="14" class="co" /><text x="-72" y="3" text-anchor="middle" class="cot">{{ data.callout }}</text></g>
    </svg>
  </div>

  <!-- ───── 키워드 대비 ───── -->
  <div v-else-if="data.kind === 'keyword-compare'" class="sk sk-kw">
    <div class="sk-kw__head"><span class="tag">{{ data.left }}</span><span /><span class="tag tag--hero">{{ data.right }}</span></div>
    <div v-for="(r, i) in data.rows" :key="i" class="sk-kw__row">
      <p class="card sk-kw__before">{{ r.before }}</p>
      <span class="sk-kw__key"><i /><b>{{ r.keyword }}</b><i /></span>
      <p class="card sk-kw__after"><span class="check">✓</span>{{ r.after }}</p>
    </div>
    <p v-if="data.summary" class="sk-kw__sum">{{ data.summary }}</p>
  </div>

  <!-- ───── 질문과 답 ───── -->
  <div v-else-if="data.kind === 'qa-list'" class="sk sk-qa">
    <article v-for="(it, i) in data.items" :key="i" class="card">
      <p class="sk-qa__q"><span class="sk-qa__b">Q{{ i + 1 }}</span>{{ it.q }}</p>
      <p class="sk-qa__a"><span class="sk-qa__b sk-qa__b--a">A</span>{{ it.a }}</p>
    </article>
  </div>

  <!-- ───── 계단 로드맵 ───── -->
  <div v-else-if="data.kind === 'stairs'" class="sk sk-stairs" :style="{'--n': data.steps.length}">
    <svg class="sk-stairs__arrow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient :id="`${uid}-st`" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--sk-secondary)" stop-opacity=".1" /><stop offset="1" style="stop-color:var(--sk-primary)" stop-opacity=".28" /></linearGradient></defs>
      <path d="M0,100 L100,8 L100,100 Z" :fill="g('st')" />
    </svg>
    <article v-for="(st, i) in data.steps" :key="i" class="card" :class="{hero: i === data.steps.length - 1}" :style="{'--i': i}">
      <span class="pill" :class="{'pill--accent': i === data.steps.length - 1}">{{ st.when }}</span>
      <h3>{{ st.title }}</h3>
      <ul><li v-for="(t, j) in st.items" :key="j">{{ t }}</li></ul>
    </article>
  </div>

  <!-- ───── 리스크와 대응 ───── -->
  <div v-else-if="data.kind === 'risk-response'" class="sk sk-risk">
    <div class="sk-risk__head"><span class="tag">예상 리스크</span><span /><span class="tag tag--hero">대응 방안</span></div>
    <div v-for="(r, i) in data.rows" :key="i" class="sk-risk__row">
      <p class="card sk-risk__risk"><span class="sk-risk__lv" :class="levelClass[r.level]">{{ r.level }}</span>{{ r.risk }}</p>
      <span class="chev" aria-hidden="true"><i /><i /></span>
      <p class="card sk-risk__resp"><span class="check">✓</span>{{ r.response }}</p>
    </div>
  </div>

  <!-- ───── 중심 + 네 칸 ───── -->
  <div v-else-if="data.kind === 'center-quad'" class="sk sk-cq">
    <svg class="sk-cq__ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" style="stroke:var(--sk-secondary)" stroke-width="1.2" stroke-dasharray="1 3" /><circle cx="50" cy="50" r="36" fill="none" style="stroke:var(--sk-secondary)" stroke-opacity=".35" stroke-width="6" /></svg>
    <div class="sk-cq__core"><PartIcon :name="data.center.icon" :size="56" /><b>{{ data.center.title }}</b></div>
    <article v-for="(c, i) in data.cards" :key="i" class="card sk-cq__card" :class="`c${i}`">
      <span class="disc disc--s"><PartIcon :name="c.icon" :size="32" /></span><div><h3>{{ c.title }}</h3><p>{{ c.body }}</p></div>
    </article>
  </div>

  <!-- ───── 역할 매트릭스 ───── -->
  <div v-else-if="data.kind === 'raci'" class="sk tbl tbl--raci">
    <table><thead><tr><th>업무</th><th v-for="(r, i) in data.roles" :key="i">{{ r }}</th></tr></thead>
      <tbody><tr v-for="(t, i) in data.tasks" :key="i"><th scope="row">{{ t.name }}</th><td v-for="(m, j) in t.marks" :key="j"><span v-if="m" class="rc" :class="`rc--${m}`">{{ m }}</span></td></tr></tbody></table>
    <p class="tbl__legend"><span v-for="(v, k) in raciText" :key="k"><span class="rc rc--s" :class="`rc--${k}`">{{ k }}</span>{{ v }}</span></p>
  </div>

  <!-- ───── 결론: 진한 띠 ───── -->
  <div v-else-if="data.kind === 'takeaway-band'" class="sk hero sk-band">
    <span class="disc disc--m"><PartIcon :name="data.icon" :size="44" /></span>
    <b class="sk-band__label">{{ data.label }}</b>
    <p><template v-for="(p, i) in split(data.text, data.highlight)" :key="i"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 결론: 연한 상자 ───── -->
  <div v-else-if="data.kind === 'closing-soft'" class="sk card sk-soft">
    <span class="disc disc--m"><PartIcon :name="data.icon" :size="46" /></span>
    <div><b>{{ data.label }}</b><p>{{ data.text }}</p></div>
  </div>

  <!-- ───── 결론: 효과 3칸 ───── -->
  <div v-else-if="data.kind === 'closing-effects'" class="sk sk-effects" :style="{'--n': data.effects.length}">
    <b class="hero sk-effects__label">{{ data.label }}</b>
    <article v-for="(e, i) in data.effects" :key="i" class="card"><span class="disc disc--s"><PartIcon :name="e.icon" :size="34" /></span><div><h3>{{ e.title }}</h3><p>{{ e.body }}</p></div></article>
  </div>

  <!-- ───── 결론: 체크 띠 ───── -->
  <div v-else-if="data.kind === 'closing-check'" class="sk hero sk-ccheck">
    <span class="sk-ccheck__ic" aria-hidden="true">✓</span>
    <p><template v-for="(p, i) in split(data.text, data.highlight)" :key="i"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 결론: 두 갈래 ───── -->
  <div v-else-if="data.kind === 'closing-split'" class="sk sk-csplit">
    <div class="card"><span class="tag">{{ data.left.label }}</span><p>{{ data.left.text }}</p></div>
    <span class="sk-csplit__plus" aria-hidden="true">+</span>
    <div class="card hero"><span class="tag tag--on">{{ data.right.label }}</span><p>{{ data.right.text }}</p></div>
  </div>

  <!-- ───── 결론: 결합 공식 ───── -->
  <div v-else-if="data.kind === 'closing-formula'" class="sk sk-cform">
    <template v-for="(it, i) in data.items" :key="i"><span class="card sk-cform__item">{{ it }}</span><span v-if="i < data.items.length - 1" class="sk-cform__op">+</span></template>
    <span class="sk-cform__op sk-cform__op--eq">=</span>
    <span class="hero sk-cform__res">{{ data.result }}</span>
  </div>

  <!-- ───── 결론: 화살 ───── -->
  <div v-else-if="data.kind === 'closing-arrow'" class="sk sk-carrow">
    <span class="sk-carrow__head"><span class="disc disc--s"><PartIcon :name="data.icon" :size="32" /></span><b>{{ data.label }}</b></span>
    <p class="card"><template v-for="(p, i) in split(data.text, data.highlight)" :key="i"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 결론: 수치 띠 ───── -->
  <div v-else-if="data.kind === 'closing-stats'" class="sk card sk-cstats">
    <div class="sk-cstats__txt"><span class="pill">{{ data.label }}</span><p>{{ data.text }}</p></div>
    <div class="sk-cstats__nums"><span v-for="(st, i) in data.stats" :key="i"><b>{{ st.value }}</b><small>{{ st.label }}</small></span></div>
  </div>

  <!-- ───── 결론: 한 문장 ───── -->
  <div v-else-if="data.kind === 'closing-quote'" class="sk sk-quote">
    <span class="sk-quote__mark" aria-hidden="true">“</span>
    <p><template v-for="(p, i) in split(data.text, data.highlight)" :key="i"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
    <small v-if="data.source">{{ data.source }}</small>
  </div>
  <!-- ───── 결론: 숫자 (2026-12-21) ───── -->
  <div v-else-if="data.kind === 'closing-number'" class="sk hero sk-cnum">
    <p class="sk-cnum__v"><b>{{ data.value }}</b>{{ data.unit }}<small>{{ data.label }}</small></p>
    <p class="sk-cnum__t"><template v-for="(p, j) in split(data.text, data.highlight)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 결론: 다음 장 질문 ───── -->
  <div v-else-if="data.kind === 'closing-next'" class="sk sk-cnext">
    <span class="sk-cnext__q" aria-hidden="true">?</span>
    <div class="sk-cnext__txt"><small>{{ data.label ?? '다음 장으로' }}</small><p>{{ data.text }}</p></div>
    <span v-if="data.to" class="sk-cnext__to">{{ data.to }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span>
  </div>

  <!-- ───── 결론: 키워드 ───── -->
  <div v-else-if="data.kind === 'closing-keywords'" class="sk card sk-ckey">
    <span class="sk-ckey__label">{{ data.label }}</span>
    <span class="sk-ckey__words"><template v-for="(k, i) in data.keywords" :key="i"><b>{{ k }}</b><i v-if="i < data.keywords.length - 1">+</i></template></span>
    <p><template v-for="(p, j) in split(data.text, data.highlight)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

  <!-- ───── 결론: 기준 ───── -->
  <div v-else-if="data.kind === 'closing-standard'" class="sk sk-cstd">
    <span class="sk-cstd__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" /></svg></span>
    <b class="sk-cstd__label">{{ data.label }}</b>
    <p><template v-for="(p, j) in split(data.text, data.highlight)" :key="j"><em v-if="p.h">{{ p.t }}</em><template v-else>{{ p.t }}</template></template></p>
  </div>

</template>

<style scoped>
/* ───── 공통 시각 언어 ───── */
.sk{position:relative;word-break:keep-all;color:var(--sk-ink);font-family:var(--presentation-font,'Pretendard Variable',Pretendard,sans-serif);
  --g-hero:var(--sk-hero,linear-gradient(135deg,var(--sk-deep) 0%,var(--sk-primary) 62%,color-mix(in srgb,var(--sk-primary) 65%,var(--sk-secondary)) 100%));
  --g-soft:linear-gradient(180deg,#fff 0%,color-mix(in srgb,var(--sk-surface) 75%,white) 100%);
  --g-pill:linear-gradient(135deg,var(--sk-primary),color-mix(in srgb,var(--sk-primary) 55%,var(--sk-secondary)));
  /* 표 머리줄: 메인 + 보조 (알약과 같은 조합). 백업 — 2026-12-17 이전에는 var(--g-hero) (진한 배경 → 메인) */
  --g-th:var(--g-pill);
  /* 머리글 그라데이션의 양 끝 색을 단색으로: 강조 칸은 진한 쪽, 나머지 머리글은 연한 쪽 */
  --th-strong:var(--sk-th-strong,var(--sk-primary));--th-soft:var(--sk-th-soft,color-mix(in srgb,var(--sk-primary) 55%,var(--sk-secondary)));
  --g-accent:linear-gradient(135deg,var(--sk-accent),color-mix(in srgb,var(--sk-accent) 70%,var(--sk-accent-2,#ffd27a)));
  /* 그림자는 옅게. 백업 — 2026-12-18 이전: 0 14px 28px -16px deep 55%, 0 2px 6px -2px deep 12% */
  --shadow:0 8px 18px -12px color-mix(in srgb,var(--sk-deep) 30%,transparent),0 1px 3px -1px color-mix(in srgb,var(--sk-deep) 10%,transparent);
  --edge:1px solid color-mix(in srgb,var(--sk-primary) 13%,white)}
.sk h3{margin:0;font-size:18px;font-weight:800;letter-spacing:-.015em}
.sk p{margin:0}
.card{background:var(--g-soft);border:var(--edge);border-radius:16px;box-shadow:var(--shadow)}
.hero{position:relative;background:var(--g-hero)!important;color:#fff!important;border-color:transparent!important;overflow:hidden}
.hero::after{content:'';position:absolute;right:-12%;top:-60%;width:55%;height:180%;background:radial-gradient(closest-side,rgba(255,255,255,.2),transparent);pointer-events:none}
.hero h3{color:#fff!important}
.disc{position:relative;z-index:1;display:inline-grid;place-items:center;flex:none;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fff 0%,color-mix(in srgb,var(--sk-surface) 70%,white) 48%,color-mix(in srgb,var(--sk-secondary) 32%,white) 100%);box-shadow:0 0 0 3px rgba(255,255,255,.95),0 10px 20px -10px color-mix(in srgb,var(--sk-deep) 32%,transparent)}
.disc--l{width:104px;height:104px}.disc--m{width:64px;height:64px}.disc--s{width:46px;height:46px}.disc--xs{width:34px;height:34px}
.pill{display:inline-grid;place-items:center;flex:none;min-width:36px;height:24px;padding:0 10px;border-radius:999px;background:var(--g-pill);color:#fff;font-size:12px;font-weight:800;box-shadow:0 4px 10px -4px color-mix(in srgb,var(--sk-primary) 70%,transparent)}
.pill--accent{background:var(--g-accent);box-shadow:0 4px 10px -4px color-mix(in srgb,var(--sk-accent) 70%,transparent)}
.tag{justify-self:start;padding:5px 14px;border-radius:999px;background:color-mix(in srgb,var(--sk-muted) 14%,white);font-size:13px;font-weight:800;color:var(--sk-muted)}
.tag--hero{background:var(--g-pill);color:#fff}
.check{display:inline-grid;place-items:center;flex:none;width:20px;height:20px;margin-right:8px;border-radius:50%;background:var(--g-accent);color:#fff;font-size:11px;font-weight:800}
.dot{display:inline-grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:var(--g-pill);color:#fff;font-size:12px;font-weight:800}
.dot.alt{background:var(--g-accent)}
.chev{display:inline-flex;align-items:center;justify-content:center;flex:none;padding-left:4px}
.chev i{width:11px;height:11px;margin-left:-2px;border-top:3px solid var(--sk-secondary);border-right:3px solid var(--sk-secondary);transform:rotate(45deg);border-radius:1px}
.chev i + i{border-color:var(--sk-primary)}
.chev--s i{width:8px;height:8px;border-width:2.5px}

/* ───── step-flow ───── */
.sk-steps{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px;padding-top:4px}
.sk-steps__wave{position:absolute;left:0;right:0;top:30px;width:100%;height:120px}
.sk-steps__item{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.sk-steps__item p{font-size:15px;line-height:1.5;color:var(--sk-muted);max-width:200px}

/* ───── asis-tobe ───── */
.sk-compare{display:grid;gap:12px}
.sk-compare__head,.sk-compare__row{display:grid;grid-template-columns:150px 1fr 44px 1fr;align-items:center;gap:12px}
.sk-compare__label{display:flex;align-items:center;gap:10px;font-size:18px;color:var(--sk-primary)}
.sk-compare__asis,.sk-compare__tobe{display:flex;align-items:center;padding:16px 18px;font-size:16px;line-height:1.45}
.sk-compare__asis{background:linear-gradient(180deg,#fff,#f6f7f9);color:var(--sk-muted)}
.sk-compare__tobe{font-weight:700}
.sk-compare__tobe.hero{background:var(--sk-tobe-bg,var(--g-hero))!important}
.sk-compare__tobe .check{background:var(--sk-tobe-check,var(--g-accent))}

/* ───── numbered-rows ───── */
.sk-rows{display:grid;gap:12px}
.sk-rows__row{display:grid;grid-template-columns:74px 260px 1fr;align-items:stretch;overflow:hidden;padding:0}
.sk-rows__num{display:grid;place-items:center;background:var(--g-accent);color:#fff;font-size:28px;font-weight:800;letter-spacing:-.03em}
.sk-rows__num.alt{background:var(--g-pill)}
.sk-rows__title{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-surface) 90%,white),transparent)}
.sk-rows__title h3{color:var(--sk-ink)}
.sk-rows ul{align-self:center;margin:0;padding:12px 20px 12px 4px;list-style:none;display:grid;gap:6px;font-size:15.5px;line-height:1.45}
.sk-rows li{display:flex;gap:10px}
.sk-rows li::before{content:'';flex:none;width:9px;height:9px;margin-top:6px;border-radius:50%;background:var(--g-accent)}

/* ───── icon-cards ───── */
.sk-cards{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px}
.sk-cards article{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:24px 16px 22px;overflow:hidden}
/* 아이콘 뒤 은은한 빛: 카드 윗변에 닿아 그림자처럼 보이지 않게 원 둘레에만 옅게. 백업 — 이전: top -60px · 220×200 · 28% */
.sk-cards__glow{position:absolute;left:50%;top:6px;width:170px;height:150px;transform:translateX(-50%);background:radial-gradient(closest-side,color-mix(in srgb,var(--sk-secondary) 16%,transparent),transparent);pointer-events:none}
.sk-cards h3{color:var(--sk-primary)}
.sk-cards p{font-size:15px;line-height:1.5;color:var(--sk-muted)}

/* ───── big-metrics ───── */
.sk-metrics{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px}
.sk-metrics article{display:flex;align-items:center;gap:16px;padding:20px 22px;background:var(--sk-metric-bg,var(--g-soft))}
.sk-metrics__value{font-size:20px;font-weight:800;color:var(--sk-metric-unit,var(--sk-primary))}
.sk-metrics__value b{font-size:58px;line-height:1;letter-spacing:-.04em;margin-right:4px;background:var(--sk-metric-num,var(--g-accent));-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-metrics__label{margin-top:6px!important;font-size:15px;color:var(--sk-metric-label,var(--sk-muted))}

/* ───── swimlane ───── */
.sk-lanes{display:grid;gap:12px}
.sk-lanes__lane{display:grid;grid-template-columns:170px 1fr;align-items:stretch;overflow:hidden;padding:0}
.sk-lanes__actor{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--g-hero);color:#fff;font-size:18px}
.sk-lanes__actor.alt{background:var(--g-accent)}
.sk-lanes ol{display:flex;margin:0;padding:10px 18px;list-style:none;align-items:center}
.sk-lanes li{flex:1;display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:700}
.sk-lanes li .chev{margin-left:auto;margin-right:10px}

/* ───── hub-orbit ───── */
.sk-hub{height:100%;min-height:320px}
.sk-hub__lines{position:absolute;inset:0;width:100%;height:100%}
.sk-hub__center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:176px;height:176px;border-radius:50%;background:var(--g-hero);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:19px;
  box-shadow:0 0 0 12px color-mix(in srgb,var(--sk-secondary) 18%,transparent),0 0 0 26px color-mix(in srgb,var(--sk-secondary) 9%,transparent),0 20px 40px -16px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-hub__node{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:10px;width:250px;padding:10px 14px}
.sk-hub__node h3{font-size:16px;color:var(--sk-primary)}
.sk-hub__node p{font-size:13.5px;line-height:1.4;color:var(--sk-muted)}

/* ───── cascade ───── */
.sk-cascade{display:grid;grid-template-columns:1fr 76px;gap:14px;align-items:stretch}
.sk-cascade__levels{display:grid;gap:8px}
.sk-cascade__level{display:grid;grid-template-columns:46px 170px 1fr;align-items:center;gap:12px;padding:8px 18px 8px 12px;margin-inline:calc(var(--i) * 26px);border-radius:14px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--sk-deep) calc(100% - var(--i) * 24%),var(--sk-secondary)),color-mix(in srgb,var(--sk-primary) calc(100% - var(--i) * 20%),var(--sk-secondary)));color:#fff;box-shadow:var(--shadow)}
.sk-cascade__level h3{font-size:17px}
.sk-cascade__level p{font-size:14.5px;opacity:.92}
.sk-cascade__axis{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sk-cascade__axis span{display:flex;align-items:center;justify-content:center;border-radius:999px;font-size:12.5px;font-weight:800;color:#fff;writing-mode:vertical-rl;letter-spacing:.1em}
.sk-cascade__axis .down{background:linear-gradient(180deg,var(--sk-deep),var(--sk-secondary))}
.sk-cascade__axis .up{background:linear-gradient(0deg,color-mix(in srgb,var(--sk-accent) 60%,white),var(--sk-accent))}

/* ───── dual-track ───── */
.sk-track__grid{display:grid;grid-template-columns:120px repeat(var(--m),1fr);row-gap:14px;align-items:center}
.sk-track__month{justify-self:center;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--sk-surface) 80%,white);font-size:12.5px;font-weight:800;color:var(--sk-muted)}
.sk-track__label{font-size:16px;color:var(--sk-primary)}
.sk-track__lane{position:relative;height:50px;border-radius:999px;background:var(--g-soft);border:var(--edge)}
.sk-track__bar{position:absolute;top:6px;bottom:6px;display:grid;place-items:center;padding:0 8px;border-radius:999px;background:var(--g-hero);color:#fff;font-size:13.5px;font-weight:700;box-shadow:inset 0 0 0 3px rgba(255,255,255,.9),var(--shadow);white-space:nowrap;overflow:hidden}
.sk-track__bar.alt{background:linear-gradient(135deg,var(--sk-secondary),color-mix(in srgb,var(--sk-secondary) 60%,var(--sk-primary)))}
.sk-track__marks{display:grid;margin-top:14px}
.sk-track__mark{justify-self:center;display:flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:color-mix(in srgb,var(--sk-accent) 12%,white);font-size:13px;font-weight:800;color:var(--sk-accent)}
.sk-track__mark i{width:10px;height:10px;transform:rotate(45deg);background:var(--g-accent);border-radius:2px}

/* ───── st-tabs · condition-pills · evidence-tags · timeline-rows (PPTX 테스트에서 추가, 2026-12-18) ───── */
.sk-sttabs{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:12px;margin:0;padding:0;list-style:none}
.sk-sttabs li{display:flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 14px;border-radius:999px;background:#fff;border:var(--edge);font-size:14px;color:var(--sk-muted);white-space:nowrap;overflow:hidden}
.sk-sttabs li b{font-weight:800}
.sk-sttabs li.on{background:var(--g-pill);border-color:transparent;color:#fff;box-shadow:var(--shadow)}
.sk-sttabs li.on span{font-weight:800}
.sk-cpills{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;margin:0;padding:0;list-style:none}
.sk-cpills.vert{grid-template-columns:1fr;gap:10px}
.sk-cpills li{display:flex;align-items:center;gap:12px;padding:9px 18px 9px 9px;border-radius:999px}
.sk-cpills p{flex:1;font-size:15px;font-weight:700;line-height:1.35;text-align:center;text-wrap:balance}
.sk-cpills em{font-style:normal;color:var(--sk-primary)}
.sk-cpills li.hero em{color:#fff}
.sk-evid{display:flex;flex-direction:column;align-items:center}
.sk-evid__top{display:grid;grid-template-columns:1fr 96px 1fr;align-items:center;width:100%}
.sk-evid__from,.sk-evid__to{padding:12px 16px;border-radius:999px;text-align:center;font-size:15px;font-weight:800}
.sk-evid__from{background:var(--g-soft);border:var(--edge);color:var(--sk-deep)}
.sk-evid__to{background:var(--g-pill);color:#fff;box-shadow:var(--shadow)}
.sk-evid__arrow{position:relative;display:grid;justify-items:center;gap:4px;padding:0 10px}
.sk-evid__arrow small{font-size:12px;font-weight:700;color:var(--sk-muted)}
.sk-evid__arrow i{position:relative;width:100%;height:2px;background:var(--sk-primary)}
.sk-evid__arrow i::after{content:'';position:absolute;right:-2px;top:-5px;border:6px solid transparent;border-left:9px solid var(--sk-primary);border-right:0}
.sk-evid__stem{width:2px;height:22px;background:var(--sk-secondary)}
.sk-evid__res{display:flex;align-items:center;gap:12px;padding:12px 30px 12px 14px;border-radius:16px;font-size:19px;box-shadow:var(--shadow)}
.sk-evid__lines{display:block;width:100%;height:44px;fill:none;stroke:var(--sk-secondary);stroke-width:2;vector-effect:non-scaling-stroke}
.sk-evid__lines path{vector-effect:non-scaling-stroke}
.sk-evid__tags{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;width:100%;margin:0;padding:0;list-style:none}
.sk-evid__tags li{display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 8px;text-align:center}
.sk-evid__tags b{font-size:15px}
.sk-tl{padding:16px 22px 14px}
.sk-tl__grid{position:relative;display:grid;grid-template-columns:140px repeat(var(--m),1fr);row-gap:10px;align-items:center}
.sk-tl__scale{justify-self:center;font-size:12.5px;font-weight:800;color:var(--sk-muted)}
.sk-tl__label{grid-column:1;font-size:15px}
.sk-tl__lane{grid-column:2 / -1;position:relative;height:44px;border-radius:999px;background:color-mix(in srgb,var(--sk-surface) 70%,white);border:var(--edge)}
.sk-tl__bar{position:absolute;top:5px;bottom:5px;display:grid;place-items:center;margin:0 3px;padding:0 10px;border-radius:999px;font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;box-sizing:border-box}
.sk-tl__bar.dark{background:linear-gradient(135deg,var(--sk-deep),color-mix(in srgb,var(--sk-deep) 78%,var(--sk-primary)));color:#fff;box-shadow:var(--shadow)}
.sk-tl__bar.main{background:var(--g-pill);color:#fff;box-shadow:var(--shadow)}
.sk-tl__bar.soft{background:color-mix(in srgb,var(--sk-primary) 14%,white);color:var(--sk-primary)}
.sk-tl__bar.dash{background:color-mix(in srgb,var(--sk-accent) 8%,white);border:1.5px dashed var(--sk-accent);color:var(--sk-accent)}
.sk-tl__mark{position:absolute;top:26px;bottom:-12px;width:0;border-left:2px dashed var(--sk-accent);pointer-events:none}
.sk-tl__mark em{position:absolute;top:100%;margin-top:3px;left:0;transform:translateX(-50%);white-space:nowrap;font-style:normal;font-size:12.5px;font-weight:800;color:var(--sk-accent)}
.sk-tl__note{margin-top:34px!important;text-align:right;font-size:12.5px;color:var(--sk-muted)}

/* ───── 무게가 다른 파츠 · 변형 · 결론 추가 (2026-12-21) ───── */
.sk-hnum{display:grid;grid-template-columns:.9fr 1.3fr;gap:28px;align-items:center}
.sk-hnum__num{display:grid;justify-items:center;gap:6px;padding:26px 20px 24px;text-align:center}
.sk-hnum__value{font-size:28px;font-weight:800;color:var(--sk-primary);line-height:1}
.sk-hnum__value b{font-size:118px;letter-spacing:-.05em;margin-right:4px;background:var(--g-accent);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-hnum__label{font-size:17px;font-weight:800;color:var(--sk-deep)}
.sk-hnum__text{font-size:24px;font-weight:800;line-height:1.4;color:var(--sk-ink);word-break:keep-all}
.sk-hnum__text em{font-style:normal;color:var(--sk-accent)}
.sk-hnum__body ul{display:grid;gap:10px;margin:20px 0 0;padding:0;list-style:none}
.sk-hnum__body li{display:flex;align-items:center;font-size:15.5px;color:var(--sk-ink)}
.sk-psplit{display:grid;grid-template-columns:1.05fr 1fr;gap:26px;align-items:stretch}
.sk-psplit.rev .sk-psplit__img{order:2}
.sk-psplit__img{position:relative;min-height:300px;border-radius:18px;background-size:cover;background-position:center;box-shadow:var(--shadow)}
.sk-psplit__img .pill{position:absolute;left:16px;top:16px}
.sk-psplit__body{display:flex;flex-direction:column;justify-content:center;gap:10px}
.sk-psplit__body h3{font-size:22px;line-height:1.35;color:var(--sk-ink);word-break:keep-all}
.sk-psplit__text{font-size:15px;line-height:1.55;color:var(--sk-muted)}
.sk-psplit ol{display:grid;gap:10px;margin:6px 0 0;padding:0;list-style:none}
.sk-psplit li{display:flex;align-items:center;gap:12px;padding:10px 14px}
.sk-psplit li div{display:grid;gap:2px}
.sk-psplit li b{font-size:15px;color:var(--sk-primary)}
.sk-psplit li em{font-style:normal;font-size:13.5px;color:var(--sk-muted)}
.sk-stack{display:grid;grid-template-columns:1fr 1.05fr;gap:28px;align-items:center}
.sk-stack__tower{display:flex;flex-direction:column;align-items:center;gap:6px}
.sk-stack__top{padding:8px 20px;margin-bottom:4px;border-radius:999px;background:var(--g-accent);color:#fff;font-size:15px;font-weight:800;box-shadow:var(--shadow)}
.sk-stack__layer{display:grid;place-items:center;width:calc(58% + 42% * var(--w));height:calc(250px / var(--n));min-height:42px;border-radius:12px;color:#fff;font-size:16px;font-weight:800;box-shadow:var(--shadow);background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0) 60%),color-mix(in srgb,var(--sk-deep) calc(var(--w) * 100%),color-mix(in srgb,var(--sk-primary) 80%,white))}
.sk-stack__notes{display:grid;gap:12px;margin:0;padding:0;list-style:none}
.sk-stack__notes li{display:flex;align-items:flex-start;gap:12px}
.sk-stack__notes b{font-size:16px;color:var(--sk-primary)}
.sk-stack__notes p{margin-top:2px!important;font-size:14px;line-height:1.45;color:var(--sk-muted)}
.sk-rsplit{display:grid;grid-template-columns:1.25fr 1fr;gap:16px}
.sk-rsplit article{padding:18px 20px}
.sk-rsplit header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.sk-rsplit__main{display:flex;flex-direction:column}
.sk-rsplit__main h3{font-size:21px;color:var(--sk-primary)}
.sk-rsplit__main p{font-size:16px;line-height:1.75}
.sk-rsplit__side{display:grid;gap:14px;align-content:stretch}
.sk-rsplit__side h3{font-size:16px;color:var(--sk-primary)}
.sk-rsplit__side p{font-size:14px;line-height:1.6}
.sk-rsplit__eff.hero h3{color:#fff;margin-bottom:10px!important}
.sk-rsplit__eff ul{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none;position:relative;z-index:1}
.sk-rsplit__eff li{display:flex;align-items:center;padding:6px 12px 6px 8px;border-radius:999px;background:rgba(255,255,255,.14);font-size:13.5px}
.sk-ifeat{display:grid;grid-template-columns:.95fr 1.2fr;gap:18px}
.sk-ifeat__main{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:26px 24px}
.sk-ifeat__main h3{font-size:22px;color:#fff}
.sk-ifeat__main p{font-size:15.5px;line-height:1.6;color:rgba(255,255,255,.88)}
.sk-ifeat__list{display:grid;gap:12px;margin:0;padding:0;list-style:none;align-content:stretch}
.sk-ifeat__list li{display:flex;align-items:center;gap:12px;padding:12px 16px}
.sk-ifeat__list div{display:grid;gap:3px}
.sk-ifeat__list b{font-size:16px;color:var(--sk-primary)}
.sk-ifeat__list em{font-style:normal;font-size:13.5px;color:var(--sk-muted)}
.sk-cflow{display:grid;grid-template-columns:repeat(var(--n),1fr);margin:0;padding:0;list-style:none}
.sk-cflow li{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.sk-cflow__node{position:relative;z-index:2;margin-bottom:8px}
.sk-cflow__node em{position:absolute;z-index:3;left:-6px;top:-4px;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--sk-ink),color-mix(in srgb,var(--sk-ink) 70%,white));color:#fff;font-style:normal;font-size:12px;font-weight:800;box-shadow:0 0 0 3px #fff}
.sk-cflow li.last .sk-cflow__node em{background:var(--g-accent)}
.sk-cflow__bar{position:absolute;z-index:1;left:calc(50% + 30px);right:calc(-50% + 58px);top:41px;height:22px;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-primary) calc(22% + var(--k) * 40%),white),color-mix(in srgb,var(--sk-primary) calc(38% + var(--k) * 40%),white));clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%)}
.sk-cflow__bar.to{background:linear-gradient(90deg,var(--sk-deep),var(--sk-accent))}
.sk-cflow__bar i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font-style:normal;font-size:13px;font-weight:800}
.sk-cflow b{font-size:17px;color:var(--sk-ink)}
.sk-cflow li.last b{color:var(--sk-accent)}
.sk-cflow small{font-size:13.5px;color:var(--sk-muted)}
/* 겹치는 세 원 — 세 원이 서로 모두 겹치고, 겹친 곳은 색이 섞여 진해진다 (multiply) */
.sk-vo{display:grid;gap:18px;justify-items:center}
.sk-vo__stage{position:relative;width:min(100%,520px);height:330px;isolation:isolate}
.sk-vo__c{--d:212px;--s:132px;position:absolute;width:var(--d);height:var(--d);border-radius:50%;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center}
.sk-vo__c::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:50%;background:color-mix(in srgb,var(--vc) 30%,transparent);border:1px solid color-mix(in srgb,var(--vc) 45%,white);mix-blend-mode:multiply}
.sk-vo__c b{font-size:16px;color:var(--sk-ink);word-break:keep-all}
.sk-vo__c small{font-size:12.5px;color:color-mix(in srgb,var(--sk-ink) 70%,white)}
.sk-vo__c.c0{--vc:var(--sk-primary);left:calc(50% - var(--d) / 2);top:0;justify-content:flex-start;padding-top:24px}
.sk-vo__c.c1{--vc:var(--sk-accent);left:calc(50% - var(--d) / 2 + var(--s) / 2);top:calc(var(--s) * .866);justify-content:center;padding:62px 0 0 78px}
.sk-vo__c.c2{--vc:var(--sk-secondary);left:calc(50% - var(--d) / 2 - var(--s) / 2);top:calc(var(--s) * .866);justify-content:center;padding:62px 78px 0 0}
.sk-vo__core{position:absolute;z-index:3;left:50%;top:calc(212px / 2 + 132px * .866 * 2 / 3);transform:translate(-50%,-50%);display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:var(--g-accent);color:#fff;font-size:14px;font-weight:800;box-shadow:0 0 0 4px rgba(255,255,255,.9),0 10px 22px -8px color-mix(in srgb,var(--sk-accent) 70%,transparent)}
.sk-vo__core:empty{width:30px;height:30px}
.sk-vo__result{padding:14px 34px;border-radius:999px;font-size:18px;font-weight:800}
.sk-vo__result em{font-style:normal;color:var(--sk-accent-2,#ffd27a)}
/* 더하기 공식 카드 */
.sk-fc{display:flex;align-items:stretch;gap:12px}
.sk-fc__item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:20px 14px;text-align:center}
.sk-fc__item b{font-size:18px;color:var(--sk-primary)}
.sk-fc__item small{font-size:13px;color:var(--sk-muted);word-break:keep-all}
.sk-fc__op{align-self:center;display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px color-mix(in srgb,var(--sk-accent) 30%,white),0 6px 14px -8px color-mix(in srgb,var(--sk-accent) 60%,transparent)}
.sk-fc__op svg{width:16px;height:16px;fill:none;stroke:var(--sk-accent);stroke-width:2.6;stroke-linecap:round}
.sk-fc__res{flex:1.6;display:flex;align-items:center;gap:16px;padding:20px 24px;border-radius:16px}
.sk-fc__res div{display:grid;gap:6px;position:relative;z-index:1}
.sk-fc__res b{font-size:20px;line-height:1.3;word-break:keep-all}
.sk-fc__res small{font-size:13.5px;opacity:.85}
.sk-nlist{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.sk-nlist li{display:flex;align-items:center;gap:14px;padding:11px 18px 11px 12px;border-radius:14px}
.sk-nlist__no{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:var(--g-accent);color:#fff;font-size:14px;font-weight:800;box-shadow:0 4px 10px -4px color-mix(in srgb,var(--sk-accent) 70%,transparent)}
.sk-nlist p{font-size:15px;line-height:1.45;color:var(--sk-ink)}
.sk-cnum{display:flex;align-items:center;gap:26px;padding:14px 28px;border-radius:16px}
.sk-cnum__v{display:flex;align-items:baseline;gap:4px;flex:none;padding-right:26px;border-right:1px solid rgba(255,255,255,.3);font-size:18px;font-weight:800;position:relative;z-index:1}
.sk-cnum__v b{font-size:52px;line-height:1;letter-spacing:-.04em}
.sk-cnum__v small{margin-left:10px;font-size:14px;font-weight:700;opacity:.85}
.sk-cnum__t{font-size:18px;font-weight:700;position:relative;z-index:1}
.sk-cnum__t em{font-style:normal;color:var(--sk-accent-2,#ffd27a)}
.sk-cnext{display:flex;align-items:center;gap:18px;padding:14px 22px;border-radius:16px;background:linear-gradient(135deg,var(--sk-ink),color-mix(in srgb,var(--sk-ink) 78%,var(--sk-deep)));color:#fff;box-shadow:var(--shadow)}
.sk-cnext__q{display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:50%;background:var(--g-accent);font-size:24px;font-weight:800}
.sk-cnext__txt{flex:1;display:grid;gap:2px}
.sk-cnext__txt small{font-size:12.5px;font-weight:700;opacity:.7}
.sk-cnext__txt p{font-size:18px;font-weight:700}
.sk-cnext__to{display:flex;align-items:center;gap:8px;flex:none;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.12);font-size:14px;font-weight:800}
.sk-cnext__to svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sk-ckey{display:flex;align-items:center;gap:18px;padding:14px 22px}
.sk-ckey__label{flex:none;font-size:15px;font-weight:800;color:var(--sk-primary)}
.sk-ckey__words{display:flex;align-items:center;gap:6px;flex:none}
.sk-ckey__words b{padding:6px 14px;border-radius:999px;background:var(--g-pill);color:#fff;font-size:14px}
.sk-ckey__words i{font-style:normal;font-weight:800;color:var(--sk-muted)}
.sk-ckey p{font-size:17px;font-weight:700;color:var(--sk-ink)}
.sk-ckey p em{font-style:normal;color:var(--sk-accent)}
.sk-cstd{display:flex;align-items:center;gap:16px;padding:12px 26px 12px 14px;border-radius:999px;background:linear-gradient(90deg,var(--sk-ink),color-mix(in srgb,var(--sk-ink) 72%,white));color:#fff;box-shadow:var(--shadow)}
.sk-cstd__check{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:var(--g-accent)}
.sk-cstd__check svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.sk-cstd__label{flex:none;min-width:150px;padding-right:18px;border-right:1px solid rgba(255,255,255,.35);font-size:15.5px}
.sk-cstd p{font-size:16px}
.sk-cstd p em{font-style:normal;color:var(--sk-accent-2,#ffb36b);font-weight:800}

/* ───── tables ───── */
.tbl table{width:100%;border-collapse:separate;border-spacing:0;border-radius:14px;overflow:hidden;font-size:15px;background:#fff;box-shadow:var(--shadow);border:var(--edge)}
.tbl th{padding:12px 16px;text-align:left;font-size:14px;font-weight:800}
.tbl td{padding:11px 16px;line-height:1.45;border-top:1px solid color-mix(in srgb,var(--sk-line) 70%,white)}
.tbl tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--sk-surface) 55%,white)}
.tbl__first{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--sk-ink)}
.tbl--hero thead th{background:var(--g-th);color:#fff}
.tbl--hero td:first-child{width:30%}
.tbl--dark thead th{background:linear-gradient(180deg,color-mix(in srgb,var(--sk-ink) 88%,white),var(--sk-ink));color:#fff}
.tbl--dark td:first-child{font-weight:800;width:38%}
/* 머리글은 PPT로 띄워도 보이도록 옅은 색을 쓰지 않는다 */
.tbl--rowhead thead th{background:var(--g-th);color:#fff}
.tbl--rowhead tbody th{width:26%;padding:10px 16px;background:color-mix(in srgb,var(--sk-primary) 13%,white);color:var(--sk-deep);border-top:1px solid color-mix(in srgb,var(--sk-primary) 22%,white);text-align:left}
.tbl--rowhead .tbl__first{color:var(--sk-deep)}
.tbl--compare th,.tbl--compare td{text-align:center}
.tbl--compare th:first-child,.tbl--compare td:first-child{text-align:left;width:22%;font-weight:800}
.tbl--compare thead th{background:var(--th-soft);color:#fff}
.tbl--compare thead th.pick{background:var(--th-strong);color:#fff;font-size:15px}
.tbl--compare td.pick{background:color-mix(in srgb,var(--sk-primary) 9%,white)!important;color:var(--sk-primary);font-weight:800}
.tbl--compare .pill{margin-right:8px;height:20px;font-size:11px;display:inline-grid}
.tbl--matrix thead th{background:var(--g-th);color:#fff;text-align:center}
.tbl--matrix thead th:first-child{text-align:left}
.tbl--matrix tbody th{text-align:left;padding:10px 16px;font-size:15px;border-top:1px solid color-mix(in srgb,var(--sk-line) 70%,white);width:28%}
.tbl--matrix td{text-align:center}
.mk{display:inline-block;width:18px;height:18px;border-radius:50%;vertical-align:middle}
.mk--full{background:var(--g-pill);box-shadow:0 3px 8px -3px var(--sk-primary)}
.mk--half{background:linear-gradient(90deg,var(--sk-secondary) 50%,#fff 50%);box-shadow:inset 0 0 0 2px var(--sk-secondary)}
.mk--none{box-shadow:inset 0 0 0 2px var(--sk-line)}
.tbl__legend{display:flex;justify-content:flex-end;gap:16px;margin-top:10px!important;font-size:12.5px;color:var(--sk-muted)}
.tbl__legend span{display:flex;align-items:center;gap:6px}
.tbl__legend .mk{width:12px;height:12px}
.tbl--grouped thead th{background:var(--th-soft);color:#fff}
.tbl--grouped tbody th{width:15%;padding:10px 14px;background:var(--g-th);color:#fff;font-size:15px;vertical-align:middle;text-align:center}
.tbl--grouped tbody.alt th{background:var(--g-accent)}
.tbl--grouped tbody tr:nth-child(even) td{background:transparent}
.tbl--grouped tbody.alt td{background:color-mix(in srgb,var(--sk-surface) 55%,white)}
.tbl--grouped td:first-of-type{font-weight:800;width:28%}

/* ───── fan-out ───── */
.sk-fan{display:grid;grid-template-columns:1fr 80px 1.45fr;align-items:center}
.sk-fan--note{grid-template-columns:.95fr 70px 1.3fr .85fr}
.sk-fan__source{display:flex;flex-direction:column;gap:8px;padding:20px 22px}
.sk-fan__source p{white-space:pre-line;font-size:14.5px;line-height:1.55;opacity:.88}
.sk-fan__lines{width:100%;height:calc(var(--n) * 66px)}
.sk-fan__branches{display:grid;gap:10px}
.sk-fan__branch{display:flex;align-items:center;gap:12px;padding:8px 16px 8px 10px;font-size:14.5px}
.sk-fan__branch b{flex:none;min-width:90px;font-size:16px}
.sk-fan__body{color:var(--sk-muted)}
.sk-fan__branch.hero .sk-fan__body{color:rgba(255,255,255,.88)}
.sk-fan__note{display:flex;flex-direction:column;gap:6px;margin-left:16px;padding:16px;border-radius:16px;background:color-mix(in srgb,var(--sk-surface) 60%,white);border:1.5px dashed var(--sk-secondary)}
.sk-fan__note b{color:var(--sk-primary);font-size:16px}
.sk-fan__note p{font-size:14px;line-height:1.5}

/* ───── convert-flow ───── */
.sk-conv,.sk-vsteps{--shadow:0 14px 28px -16px color-mix(in srgb,var(--sk-deep) 55%,transparent),0 2px 6px -2px color-mix(in srgb,var(--sk-deep) 12%,transparent)}
.sk-conv .disc,.sk-vsteps .disc{box-shadow:0 0 0 3px rgba(255,255,255,.95),0 10px 20px -10px color-mix(in srgb,var(--sk-deep) 55%,transparent)}
.sk-conv{display:flex;flex-direction:column;align-items:stretch}
.sk-conv__box{display:flex;align-items:center;gap:12px;padding:12px 16px}
.sk-conv__box p{font-size:14px;line-height:1.45;color:var(--sk-muted);margin-top:3px}
.sk-conv__box.hero p{color:rgba(255,255,255,.88)}
.sk-conv__rule{background:linear-gradient(180deg,color-mix(in srgb,var(--sk-secondary) 16%,white),color-mix(in srgb,var(--sk-secondary) 26%,white))}
.sk-conv__down{align-self:center;width:3px;height:20px;background:linear-gradient(var(--sk-secondary),var(--sk-primary));position:relative;border-radius:2px}
.sk-conv__down::after{content:'';position:absolute;left:-4.5px;bottom:-6px;border:6px solid transparent;border-top-color:var(--sk-primary)}
.sk-conv__fork{width:100%;height:24px}
.sk-conv__pair{display:grid;grid-template-columns:1fr 54px 1fr;align-items:stretch}
.sk-conv__exc{background:#fff;border:1.5px dashed var(--sk-accent)}
.sk-conv__back{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11.5px;font-weight:800;color:var(--sk-accent)}
.sk-conv__back i{width:30px;height:0;border-top:2.5px dashed var(--sk-accent);position:relative}
.sk-conv__back i::before{content:'';position:absolute;left:-6px;top:-6.5px;border:5px solid transparent;border-right-color:var(--sk-accent)}

/* ───── gantt-phases ───── */
.sk-gp__grid{position:relative;display:grid;grid-template-columns:140px repeat(var(--m),1fr);row-gap:12px;align-items:center}
.sk-gp__focus{position:relative;align-self:stretch;margin:-6px 2px;border-radius:12px;background:linear-gradient(180deg,color-mix(in srgb,var(--sk-accent) 20%,white),color-mix(in srgb,var(--sk-accent) 6%,white))}
.sk-gp__focus em{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);padding:2px 8px;border-radius:999px;background:var(--g-accent);color:#fff;font-style:normal;font-size:11px;font-weight:800;white-space:nowrap}
.sk-gp__corner{grid-row:1;grid-column:1}
.sk-gp__month{grid-row:1;position:relative;justify-self:center;font-size:12.5px;font-weight:800;color:var(--sk-muted)}
.sk-gp__month.on{color:var(--sk-accent)}
.sk-gp__label{grid-column:1;display:flex;align-items:center;gap:8px;font-size:14.5px}
.sk-gp__lane{grid-column:2 / -1;position:relative;height:38px}
.sk-gp__bar{position:absolute;top:2px;bottom:2px;display:grid;place-items:center;padding:0 10px;border-radius:999px;background:var(--g-hero);color:#fff;font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;box-shadow:var(--shadow)}
.sk-gp__bar.on{background:var(--g-accent)}
.sk-gp__note{position:absolute;top:50%;transform:translateY(-50%);padding:0 10px;font-size:12.5px;color:var(--sk-muted);white-space:nowrap}
.sk-gp__footer{display:flex;gap:16px;align-items:center;margin-top:20px;padding:10px 16px;border-radius:12px;background:color-mix(in srgb,var(--sk-surface) 70%,white);border:1.5px dashed var(--sk-secondary);font-size:13.5px}
.sk-gp__footer b{flex:none;color:var(--sk-primary)}

/* ───── decider-card · role-card (decision-triangle 도 같은 카드) ───── */
.sk-decider,.sk-rolecard{display:flex;justify-content:center}
.sk-dcard{display:flex;align-items:center;gap:16px;min-height:94px;padding:0 22px;box-sizing:border-box}
.sk-dcard>div{position:relative;z-index:1}
.sk-dcard h3{font-size:19px}
.sk-dcard p{margin-top:4px;font-size:14.5px;opacity:.92}
.sk-decider .sk-dcard{width:100%;max-width:420px}
.sk-rcard{display:flex;flex-direction:column;padding:22px 24px;box-sizing:border-box}
.sk-rolecard .sk-rcard{width:100%;max-width:420px}
.sk-rcard header{display:flex;align-items:center;gap:16px}
.sk-rcard h3{margin-bottom:7px;font-size:20px;color:var(--sk-ink)}
.sk-rcard>b{margin-top:16px;font-size:16px;line-height:1.45}
.sk-rcard>p{box-sizing:border-box;min-height:56px;margin-top:14px;padding-top:12px;border-top:1px solid var(--sk-line);font-size:14px;line-height:1.5;color:var(--sk-muted)}

/* ───── decision-triangle: 바탕 면·큰 화살표 없이, 두 카드에서 올라온 선이 모여 결정자에게 ───── */
.sk-tri{height:368px;--tri-wire:color-mix(in srgb,var(--sk-primary) 50%,white)}
.sk-tri--two{height:391px}
.sk-tri__top{position:absolute;left:50%;top:0;width:336px;height:94px;margin-left:-168px}
.sk-tri__wire{position:absolute;left:250px;right:250px;top:124px;height:26px;border:2px solid var(--tri-wire);border-bottom:0;border-radius:14px 14px 0 0}
.sk-tri__wire::before{content:'';position:absolute;left:50%;top:-30px;width:2px;height:30px;margin-left:-1px;background:var(--tri-wire)}
.sk-tri__up{position:absolute;left:50%;top:107px;width:34px;height:34px;margin-left:-17px;display:grid;place-items:center;border-radius:50%;background:var(--g-hero);border:3px solid #fff;box-sizing:border-box;box-shadow:0 6px 14px -6px color-mix(in srgb,var(--sk-deep) 60%,transparent),0 0 0 1px color-mix(in srgb,var(--sk-primary) 25%,white)}
.sk-tri__up svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sk-tri__mid{position:absolute;left:330px;right:330px;top:150px;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;text-align:center}
.sk-tri__mid>b{padding:0 10px;font-size:18px;line-height:1.45;font-weight:800;letter-spacing:-.02em;color:var(--sk-deep);white-space:pre-line}
.sk-tri__link{position:relative;align-self:stretch;height:30px;display:grid;place-items:center}
.sk-tri__link::before{content:'';position:absolute;left:0;right:0;top:50%;border-top:2px dashed var(--tri-wire)}
.sk-tri__link em{position:relative;z-index:1;padding:5px 16px;border-radius:999px;background:#fff;border:1.5px solid var(--sk-primary);font-style:normal;font-size:14px;font-weight:800;color:var(--sk-primary)}
.sk-tri__who{position:absolute;left:0;top:150px;bottom:0;width:330px}
.sk-tri__who.r{left:auto;right:0}

/* ───── profile-cards ───── */
.sk-prof{display:grid;grid-template-columns:repeat(var(--n),minmax(0,460px));justify-content:center;gap:20px;min-height:340px}
.sk-prof article{display:flex;flex-direction:column;padding:24px 12px 12px}
.sk-prof header{display:flex;align-items:center;gap:18px;padding:0 14px}
.sk-prof__face{flex:none;width:84px;height:84px;background-size:cover;background-position:center 20%}
.sk-prof header em{font-style:normal;font-size:15px;font-weight:800;color:var(--sk-primary)}
.sk-prof h3{margin-top:2px;font-size:25px;line-height:1.25;letter-spacing:-.03em}
.sk-prof section{padding:18px 14px 20px}
.sk-prof small{display:block;font-size:13px;font-weight:700;color:var(--sk-muted)}
.sk-prof section p{margin-top:4px;font-size:16px;line-height:1.45;font-weight:600}
.sk-prof ul{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;padding:0;list-style:none}
.sk-prof li{padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 10%,white);font-size:13.5px;font-weight:600;white-space:nowrap;color:var(--sk-ink)}
.sk-prof footer{margin-top:auto;padding:14px 18px 16px;border-radius:12px;background:color-mix(in srgb,var(--sk-primary) 14%,white)}
.sk-prof footer b{display:block;margin-top:3px;font-size:19px;line-height:1.4;letter-spacing:-.02em;color:var(--sk-deep)}
.sk-prof .lead footer{background:linear-gradient(135deg,var(--sk-primary),var(--sk-deep))}
.sk-prof .lead footer small{color:rgba(255,255,255,.82)}
.sk-prof .lead footer b{color:#fff}

/* ───── story-wave ───── */
.sk-wave{width:944px;height:400px}
.sk-wave>svg{position:absolute;inset:0;width:944px;height:400px}
.sk-wave__disc{position:absolute;width:80px;height:80px;margin:-40px 0 0 -40px}
.sk-wave article{position:absolute;bottom:0;height:122px;box-sizing:border-box;padding:14px 18px 10px}
.sk-wave article.up{bottom:auto;top:0}
.sk-wave h3{font-size:18.5px;color:var(--sk-primary)}
.sk-wave article p{position:relative;z-index:1;margin-top:6px;font-size:14.5px;line-height:1.48}

/* ───── relay-rows ───── */
.sk-relay{display:grid;gap:14px}
.sk-relay__head,.sk-relay__row{display:grid;grid-template-columns:41% 22% 1fr;align-items:center}
.sk-relay__head{height:18px;font-size:16px;font-weight:800;color:var(--sk-muted)}
.sk-relay__head b{padding-left:22px}
.sk-relay__head b:last-child{color:var(--sk-primary)}
.sk-relay__row{position:relative;height:98px}
.sk-relay__row::before{content:'';position:absolute;inset:9px 0;border-radius:14px;border:1px solid var(--sk-line);background:linear-gradient(90deg,#fff,#fff 41%,var(--sk-primary) 60%,var(--sk-deep));box-shadow:var(--shadow)}
.sk-relay__row p{position:relative;padding:0 18px 0 22px;font-size:15px;line-height:1.5;white-space:pre-line}
.sk-relay__row strong{position:relative;padding:0 18px 0 22px;font-size:16.5px;line-height:1.45;color:#fff;white-space:pre-line}
.sk-relay__who{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:14px;background:#fff;text-align:center;font-size:15.5px;line-height:1.25;white-space:pre-line;box-shadow:0 10px 24px -10px color-mix(in srgb,var(--sk-deep) 38%,transparent),0 1px 4px color-mix(in srgb,var(--sk-deep) 10%,transparent)}

/* ───── icon-rows ───── (반쪽 칸용: 넓은 칸에서도 늘어지지 않게) */
.sk-irows{width:100%;max-width:600px;margin-inline:auto}
.sk-irows__head{display:block;margin-bottom:12px;font-size:16px;color:var(--sk-muted)}
.sk-irows ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.sk-irows li{display:flex;align-items:center;gap:16px;height:64px;padding:0 18px 0 12px}
.sk-irows li b{font-size:16.5px;letter-spacing:-.01em}
.sk-irows li p{margin-top:3px;font-size:14px;color:var(--sk-muted)}

/* ───── gantt-results ───── */
.sk-gr{--l:108px;--r:186px;--g:16px;--top:40px}
.sk-gr--hold{--top:74px}
.sk-gr__head,.sk-gr__row{position:relative;display:grid;grid-template-columns:var(--l) 1fr var(--r);column-gap:0;align-items:center}
.sk-gr__head{height:40px;margin-bottom:calc(var(--top) - 40px);font-size:14px;color:var(--sk-muted)}
.sk-gr__months,.sk-gr__lane{margin-right:var(--g)}
.sk-gr__months{display:grid;grid-template-columns:repeat(var(--m),1fr);height:40px;font-size:13.5px;font-weight:800}
.sk-gr__strip{grid-column:1 / span var(--k);display:grid;grid-template-columns:repeat(var(--k),1fr);align-items:center;justify-items:center;border-radius:999px;color:#fff;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-primary) 72%,var(--sk-secondary)),var(--sk-primary) 55%,color-mix(in srgb,var(--sk-primary) 62%,var(--sk-deep)))}
.sk-gr__after{display:grid;place-items:center;margin-left:6px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 14%,white);color:var(--sk-deep)}
.sk-gr__rhead{padding-left:20px;font-size:15px;color:var(--sk-primary)}
.sk-gr__panel{position:absolute;right:0;top:0;bottom:0;width:var(--r);border-radius:14px;background:linear-gradient(180deg,color-mix(in srgb,var(--sk-primary) 13%,white),color-mix(in srgb,var(--sk-primary) 6%,white))}
.sk-gr__plot{position:absolute;left:var(--l);right:calc(var(--r) + var(--g));top:46px;bottom:0}
.sk-gr__plot i{position:absolute;top:0;bottom:0;border-left:1px solid color-mix(in srgb,var(--sk-muted) 14%,white)}
.sk-gr__hold{position:absolute;top:0;bottom:0;border-radius:10px;border:1.5px dashed color-mix(in srgb,var(--sk-accent) 62%,white);background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--sk-accent) 20%,white) 0 1.5px,color-mix(in srgb,var(--sk-accent) 6%,white) 1.5px 7px)}
.sk-gr__hold em{position:absolute;left:-1.5px;right:-1.5px;top:-1.5px;height:26px;display:grid;place-items:center;border-radius:10px 10px 0 0;background:var(--sk-accent);color:#fff;font-style:normal;font-size:13.5px;font-weight:800;white-space:nowrap}
.sk-gr__row{height:48px;border-top:1px solid var(--sk-line)}
.sk-gr__row>b{font-size:14.5px;white-space:nowrap}
.sk-gr__lane{position:relative;height:100%}
.sk-gr__bar{position:absolute;top:5px;bottom:5px;display:grid;place-items:center;text-align:center;border-radius:10px;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-primary) 74%,var(--sk-secondary)),var(--sk-primary));color:#fff;font-size:12.5px;line-height:1.25;font-weight:700;white-space:pre;box-shadow:var(--shadow)}
.sk-gr__bar.key{background:linear-gradient(135deg,var(--sk-primary),var(--sk-deep))}
.sk-gr__bar.extra{background:color-mix(in srgb,var(--sk-primary) 12%,white);border:1.5px dashed color-mix(in srgb,var(--sk-primary) 65%,white);color:var(--sk-deep);box-shadow:none}
.sk-gr__text{position:absolute;top:50%;transform:translateY(-50%);padding:0 10px;font-size:13px;line-height:1.3;font-weight:700;white-space:pre}
.sk-gr__text.left{text-align:right}
.sk-gr__result{position:relative;display:block;padding:0 12px 0 32px;font-size:13px;line-height:1.35;color:var(--sk-ink)}
.sk-gr__result::before{content:'';position:absolute;left:20px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:color-mix(in srgb,var(--sk-primary) 60%,white)}
.sk-gr__result.key{font-weight:800}
.sk-gr__result.key::before{background:var(--sk-primary)}

/* ───── vertical-steps ───── */
.sk-index{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:14px}
.sk-index li{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:6px;padding:14px 16px 16px}
.sk-index__top{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;margin:0}
.sk-index small{position:relative;z-index:1;font-size:12.5px;font-weight:700;color:var(--sk-muted)}
.sk-index b{position:relative;z-index:1;font-size:15.5px;line-height:1.42;color:var(--sk-ink);word-break:keep-all}
.sk-index .hero small{color:rgba(255,255,255,.75)}
.sk-index .hero b{color:#fff}

.sk-vsteps{list-style:none;margin:0;padding:0;display:grid;gap:10px;position:relative}
.sk-vsteps::before{content:'';position:absolute;left:30px;top:24px;bottom:24px;width:4px;border-radius:2px;background:linear-gradient(var(--sk-secondary),var(--sk-primary))}
.sk-vsteps li{position:relative;display:grid;grid-template-columns:64px 1fr;align-items:center;gap:16px}
.sk-vsteps__node{display:grid;place-items:center}
.sk-vsteps__node b{font-size:15px;color:var(--sk-primary)}
.sk-vsteps .card{display:flex;align-items:center;gap:12px;padding:12px 16px;font-size:15px}
.sk-vsteps .card b{font-size:16.5px;position:relative;z-index:1}
.sk-vsteps em{font-style:normal;color:var(--sk-muted);position:relative;z-index:1}
.sk-vsteps .hero em{color:rgba(255,255,255,.88)}
/* 반쪽 칸: 단계 제목 아래로 설명을 내려 줄바꿈을 줄인다 */
@container (max-width: 640px){
  .sk-vsteps .card{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;padding:14px 18px}
  .sk-vsteps .card em{grid-column:1 / -1;font-size:14px;line-height:1.5}
}

/* ───── step-chips ───── */
.sk-chips{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:26px}
.sk-chips b{white-space:nowrap}
.sk-chips li{position:relative;display:flex;align-items:center;gap:10px;padding:14px 12px;overflow:visible!important}
.sk-chips li:not(:last-child)::before{content:'';position:absolute;right:-19px;top:50%;width:9px;height:9px;margin-top:-6px;border-top:3px solid var(--sk-secondary);border-right:3px solid var(--sk-secondary);transform:rotate(45deg)}
.sk-chips li > div{position:relative;z-index:1}
.sk-chips p{display:flex;align-items:center;gap:8px;font-size:16px}
.sk-chips em{display:block;margin-top:6px;font-style:normal;font-size:13px;line-height:1.4;color:var(--sk-muted)}
.sk-chips .hero em{color:rgba(255,255,255,.88)}

/* ───── reason-columns ───── */
.sk-reason{display:grid;grid-template-columns:repeat(var(--n),1fr) .95fr;gap:16px}
.sk-reason article{padding:18px 20px}
.sk-reason header{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.sk-reason h3{font-size:17px;color:var(--sk-primary)}
.sk-reason p{font-size:14px;line-height:1.65}
.sk-reason__effects h3{margin-bottom:12px!important}
.sk-reason__effects ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:14px;position:relative;z-index:1}
.sk-reason__effects li{display:flex;align-items:center;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.12)}

/* ───── match-check ───── */
.sk-match{display:grid;grid-template-columns:1fr 44px 1fr 44px .95fr;align-items:center}
.sk-match__win{overflow:hidden;padding:0}
.sk-match__win header{display:flex;align-items:center;gap:5px;padding:8px 14px;background:color-mix(in srgb,var(--sk-muted) 12%,white)}
.sk-match__win header b{font-size:14.5px}
.sk-match__win--new header{background:var(--g-pill);color:#fff}
.sk-match__win ul{margin:0;padding:10px 14px 12px;list-style:none;display:grid;gap:6px;font-size:14px}
.sk-match__win li{display:flex;align-items:center}
.sk-match__win li .check{width:16px;height:16px;font-size:9px}
.sk-match__eq{justify-self:center;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--g-accent);color:#fff;font-size:20px;font-weight:800}
/* = 는 글꼴 기호 대신 선으로 그려 원 정가운데에 */
.sk-match__eq svg{display:block;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.sk-match .chev{justify-self:center}
.sk-match__result{display:flex;flex-direction:column;gap:6px;padding:16px 18px}
.sk-match__result p{font-size:13.5px;line-height:1.5;opacity:.9;position:relative;z-index:1}

/* ───── line-trend ───── */
.sk-trend{padding:14px 18px 12px}
.sk-trend svg{width:100%;height:auto;max-height:230px;display:block}
.ax{font-size:12px;fill:var(--sk-muted)}
.tg{font-size:12px;font-weight:800;fill:var(--sk-accent)}
.val{font-size:12px;font-weight:800;fill:var(--sk-ink)}
.s0{stroke:var(--sk-primary);fill:var(--sk-primary);color:var(--sk-primary)}
.s1{stroke:var(--sk-secondary);fill:var(--sk-secondary);color:var(--sk-secondary)}
.s2{stroke:var(--sk-accent);fill:var(--sk-accent);color:var(--sk-accent)}
.sk-trend g > path{fill:none}
.sk-trend circle{stroke:#fff;stroke-width:2.5}
.sk-trend .val,.sk-trend .ax,.sk-trend .tg,.sk-trend .cot{stroke:none}
.sk-trend .co{fill:var(--sk-deep);stroke:none}
.cot{font-size:12px;font-weight:800;fill:#fff}
.sk-trend__legend{display:flex;gap:18px;justify-content:center;font-size:12.5px;color:var(--sk-muted)!important}
.sk-trend__legend span{display:flex;align-items:center;gap:6px;fill:none;stroke:none}
.sk-trend__legend i{width:20px;height:3px;background:currentColor;border-radius:2px}
.sk-trend__legend i.dash{background:repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 8px)}

/* ───── 세로 리본 3종 ───── */
.sk-vband{position:absolute;left:28px;top:0;width:56px;height:100%}
.sk-vband--thin{left:24px;width:44px}
.sk-vrib{list-style:none;margin:0 auto;padding:16px 0 10px;max-width:380px;display:grid;grid-template-rows:repeat(var(--n),auto);gap:34px;position:relative}
.sk-vrib li{position:relative;display:flex;align-items:center;gap:18px}
.sk-vrib__bubble{position:relative;z-index:1;flex:none;display:grid;place-items:center;width:68px;height:68px;margin-left:22px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#fff 0%,#fff 42%,color-mix(in srgb,var(--sk-surface) 90%,white) 72%,color-mix(in srgb,var(--sk-secondary) 30%,white) 100%);box-shadow:0 0 0 4px rgba(255,255,255,.9),0 14px 22px -12px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-vrib__num{position:absolute;left:-12px;top:-6px;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:12.5px;font-weight:800;color:var(--sk-primary);background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-secondary) 35%,white));box-shadow:0 5px 10px -5px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-vrib__num.first{color:var(--sk-accent);background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-accent) 35%,white))}
.sk-vrib__text{display:flex;flex-direction:column;gap:4px;min-width:0}
.sk-vrib__text b{align-self:flex-start;padding:7px 15px;border-radius:999px;font-size:15px;font-weight:800;color:var(--sk-primary);background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 90%,white));border:var(--edge);box-shadow:var(--shadow);word-break:keep-all}
.sk-vrib__text b.first{color:var(--sk-accent);background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-accent) 14%,white))}
.sk-vrib__text em{padding-left:6px;font-style:normal;font-size:13px;color:var(--sk-muted);word-break:keep-all}
.sk-vrib__chev{position:absolute;left:56px;top:100%;transform:translate(-50%,-50%) translateY(17px) rotate(90deg);z-index:2;font-size:20px;font-weight:800;line-height:1;color:#fff}

.sk-astack{list-style:none;margin:0 auto;padding:0;max-width:300px;display:flex;flex-direction:column}
.sk-astack li{position:relative;filter:drop-shadow(0 8px 10px color-mix(in srgb,var(--sk-deep) 18%,transparent))}
.sk-astack li + li{margin-top:-14px}
.sk-astack__chip{display:flex;align-items:center;gap:12px;padding:16px 18px 30px;color:#fff;
  background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0) 60%),var(--c);
  clip-path:polygon(0 0,100% 0,100% calc(100% - 18px),50% 100%,0 calc(100% - 18px))}
.sk-astack li + li .sk-astack__chip{padding-top:30px;clip-path:polygon(0 0,50% 18px,100% 0,100% calc(100% - 18px),50% 100%,0 calc(100% - 18px))}
.sk-astack li:last-child .sk-astack__chip{padding-bottom:20px;clip-path:polygon(0 0,50% 18px,100% 0,100% 100%,0 100%);border-radius:0 0 14px 14px}
.sk-astack li:first-child:last-child .sk-astack__chip{clip-path:none;border-radius:14px}
.sk-astack .disc{flex:none}
.sk-astack__text{display:flex;flex-direction:column;gap:2px;min-width:0}
.sk-astack__text small{font-size:11.5px;font-weight:800;letter-spacing:.06em;color:rgba(255,255,255,.72)}
.sk-astack__text b{font-size:15.5px;font-weight:800;line-height:1.3;word-break:keep-all}
.sk-astack__text em{font-style:normal;font-size:12.5px;line-height:1.35;color:rgba(255,255,255,.82);word-break:keep-all}

.sk-rsteps{--gap:16px;list-style:none;margin:0;padding:4px 0;display:grid;gap:var(--gap);position:relative}
/* 띠는 첫 원 가운데에서 시작해 마지막 원 가운데에서 끝난다 — 원 밖으로 꼭다리가 삐죽 나오지 않게 */
.sk-rsteps .sk-vband{top:30px;height:calc(100% - 60px)}
.sk-rsteps li{position:relative;display:grid;grid-template-columns:92px 1fr;align-items:center}
.sk-rsteps__bubble{position:relative;z-index:1;justify-self:start;margin-left:24px;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#fff 0%,#fff 45%,color-mix(in srgb,var(--sk-surface) 90%,white) 75%,color-mix(in srgb,var(--sk-secondary) 28%,white) 100%);box-shadow:0 0 0 3px rgba(255,255,255,.9),0 10px 18px -10px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-rsteps .card{display:flex;align-items:center;gap:12px;padding:12px 16px;font-size:15px}
.sk-rsteps .card b{font-size:16.5px;position:relative;z-index:1;flex:none}
.sk-rsteps em{font-style:normal;color:var(--sk-muted);position:relative;z-index:1;word-break:keep-all}
.sk-rsteps .hero em{color:rgba(255,255,255,.88)}
.sk-rsteps__chev{position:absolute;left:46px;top:100%;width:16px;height:16px;transform:translate(-50%,-50%) translateY(calc(var(--gap) / 2));z-index:2;fill:none;stroke:#fff;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}

/* ───── loop-band ───── */
.sk-loop{display:grid;gap:10px}
.sk-loop__notes{display:grid;grid-template-columns:repeat(var(--m),1fr);gap:16px;padding:0 70px}
.sk-loop__notes > div{display:grid;gap:3px;align-content:end;padding-left:10px}
.sk-loop__notes.bottom > div{align-content:start}
.sk-loop__notes b{font-size:15px;font-weight:800;color:var(--sk-primary)}
.sk-loop__notes ul{margin:0;padding:0;list-style:none;display:grid;gap:2px}
.sk-loop__notes li{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--sk-muted);line-height:1.4}
.sk-loop__notes li::before{content:'';flex:none;width:4px;height:4px;border-radius:50%;background:var(--sk-secondary)}
.sk-loop__ring{position:relative;height:190px;box-sizing:border-box;border-radius:999px;border:46px solid transparent;
  background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 80%,white)) padding-box,linear-gradient(90deg,var(--sk-deep),var(--sk-primary) 48%,color-mix(in srgb,var(--sk-primary) 55%,var(--sk-secondary))) border-box;
  box-shadow:var(--shadow),0 0 0 6px color-mix(in srgb,var(--sk-secondary) 12%,white)}
.sk-loop__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:16px;border-radius:999px;background:radial-gradient(60% 120% at 50% 100%,color-mix(in srgb,var(--sk-secondary) 22%,transparent),transparent)}
.sk-loop__inner div{display:grid;gap:2px}
.sk-loop__inner b{font-size:21px;font-weight:800;color:var(--sk-deep);letter-spacing:-.02em}
.sk-loop__inner small{font-size:13.5px;color:var(--sk-muted)}
.sk-loop__row{position:absolute;left:24px;right:24px;display:grid;grid-template-columns:repeat(var(--m),1fr);gap:16px;height:46px;margin:0;padding:0;list-style:none;align-items:center}
.sk-loop__row.top{top:-46px}.sk-loop__row.bottom{bottom:-46px}
.sk-loop__row li{display:flex;align-items:center;gap:8px;color:#fff;font-size:15px;font-weight:800;white-space:nowrap}
.sk-loop__row i{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--sk-primary);font-style:normal;font-size:12px;font-weight:900;box-shadow:0 3px 8px -3px rgba(0,0,0,.35)}
.sk-loop__hub{display:flex;align-items:center;justify-content:center;gap:10px;padding:12px 18px;border-radius:16px;background:var(--g-hero);box-shadow:var(--shadow)}
.sk-loop__chip{display:inline-flex;align-items:center;gap:7px;padding:5px 14px 5px 6px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);color:#fff;font-size:14px;font-weight:700}
.sk-loop__chip img{padding:2px;border-radius:50%;background:#fff}
.sk-loop__core{display:grid;place-items:center;flex:none;width:88px;height:88px;margin:-44px 18px -30px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,color-mix(in srgb,var(--sk-surface) 80%,white) 55%,color-mix(in srgb,var(--sk-secondary) 35%,white));color:var(--sk-primary);font-size:17px;font-weight:900;text-align:center;line-height:1.2;box-shadow:0 0 0 5px color-mix(in srgb,var(--sk-secondary) 45%,white),0 14px 26px -10px color-mix(in srgb,var(--sk-deep) 38%,transparent)}

/* ───── layer-architecture ───── */
.sk-arch{display:grid;gap:12px}
.sk-arch--side{grid-template-columns:minmax(0,1fr) 140px}
.sk-arch__main{display:grid;gap:8px;align-content:start}
.sk-arch__actors{display:flex;justify-content:space-around;flex-wrap:wrap;gap:6px 10px;padding:8px 12px;border-radius:14px}
.sk-arch__actors > span{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:800;color:var(--sk-ink)}
.sk-arch__up{justify-self:center;width:0;height:0;margin:-4px 0;border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:9px solid var(--sk-secondary)}
.sk-arch__channels{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px}
.sk-arch__channels span{padding:8px 6px;border-radius:10px;background:var(--g-pill);color:#fff;font-size:14px;font-weight:800;text-align:center;box-shadow:0 6px 12px -8px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-arch__domains{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;padding:10px;border-radius:14px;background:color-mix(in srgb,var(--sk-surface) 80%,white);border:var(--edge)}
.sk-arch__domains section{display:grid;gap:5px;align-content:start}
.sk-arch__domains h4{margin:0 0 2px;padding:6px 4px;border-radius:8px;background:color-mix(in srgb,var(--sk-primary) 14%,white);color:var(--sk-deep);font-size:13.5px;font-weight:800;text-align:center}
.sk-arch__domains span{padding:5px 4px;border-radius:7px;background:#fff;border:1px solid color-mix(in srgb,var(--sk-primary) 12%,white);font-size:12.5px;text-align:center;color:var(--sk-ink);box-shadow:0 3px 6px -5px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-arch__services{display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:12px;background:color-mix(in srgb,var(--sk-secondary) 14%,white)}
.sk-arch__services b{flex:none;padding:4px 12px;border-radius:999px;background:var(--sk-primary);color:#fff;font-size:12.5px;font-weight:800}
.sk-arch__services span{flex:1;padding:6px 4px;border-radius:8px;background:#fff;font-size:13px;font-weight:700;text-align:center;color:var(--sk-ink)}
.sk-arch__base{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:14px}
.sk-arch__base b{flex:none;margin-right:4px;font-size:13.5px;font-weight:800;position:relative;z-index:1}
.sk-arch__base span{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:5px 4px;border-radius:10px;background:rgba(255,255,255,.12);font-size:13px;font-weight:700;position:relative;z-index:1}
.sk-arch__base span img{padding:2px;border-radius:50%;background:#fff}
.sk-arch__side{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:16px 10px;border-radius:16px}
.sk-arch__side h4{margin:0;font-size:16px;font-weight:800;position:relative;z-index:1}
.sk-arch__side > div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13.5px;font-weight:700;position:relative;z-index:1}

/* ───── issue-goal ───── */
.sk-ig{display:grid;grid-template-columns:1fr 56px 1fr;gap:12px 4px;align-items:center;padding:0 12px}
.sk-ig__head{padding:8px;border-radius:999px;background:color-mix(in srgb,var(--sk-muted) 22%,white);color:var(--sk-muted);font-size:14px;font-weight:800;text-align:center}
.sk-ig__head.hero-pill{background:var(--g-pill);color:#fff;box-shadow:0 6px 14px -8px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-ig__issue,.sk-ig__goal{padding:13px 18px;border-radius:999px;font-size:15.5px;text-align:center;line-height:1.35}
.sk-ig__issue{background:#fff;border:1px solid color-mix(in srgb,var(--sk-muted) 20%,white);color:var(--sk-ink);box-shadow:0 8px 16px -12px color-mix(in srgb,var(--sk-deep) 32%,transparent)}
.sk-ig__chev{text-align:center;font-size:28px;font-weight:800;line-height:1;color:var(--sk-secondary)}
.sk-ig__goal{color:#fff;font-weight:800;background:linear-gradient(135deg,color-mix(in srgb,var(--sk-primary) var(--t),white),color-mix(in srgb,var(--sk-secondary) var(--t),white));box-shadow:0 8px 16px -10px color-mix(in srgb,var(--sk-deep) 38%,transparent);text-shadow:0 1px 2px color-mix(in srgb,var(--sk-deep) 35%,transparent)}

/* ───── needs-split ───── */
.sk-needs{position:relative;height:340px}
.sk-needs__core{position:absolute;left:362px;top:38px;width:220px;height:220px;display:grid;grid-template-columns:1fr 1fr;border-radius:50%;overflow:hidden;box-shadow:0 0 0 10px color-mix(in srgb,var(--sk-surface) 80%,white),0 0 0 11px color-mix(in srgb,var(--sk-secondary) 25%,white),var(--shadow)}
.sk-needs__core > div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0 8px;text-align:center}
.sk-needs__core b{font-size:16px;font-weight:800;line-height:1.3;word-break:keep-all}
.sk-needs__core .l{background:linear-gradient(150deg,color-mix(in srgb,var(--sk-secondary) 22%,white),color-mix(in srgb,var(--sk-secondary) 45%,white));color:var(--sk-deep)}
.sk-needs__core .r{background:var(--g-hero);color:#fff;border-left:3px solid #fff}
.sk-needs__item{position:absolute;display:inline-flex;align-items:center;gap:10px;padding:5px;border-radius:999px;background:#fff;font-size:14.5px;font-weight:700;white-space:nowrap;box-shadow:0 8px 16px -12px color-mix(in srgb,var(--sk-deep) 38%,transparent);border:1px solid color-mix(in srgb,var(--sk-primary) 10%,white)}
.sk-needs__item.l{padding-left:14px;transform:translate(calc(-100% + 18px),-50%)}
.sk-needs__item.r{padding-right:14px;transform:translate(-18px,-50%)}
.sk-needs__item i{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;font-style:normal;font-size:12.5px;font-weight:900}
.sk-needs__item.l i{background:color-mix(in srgb,var(--sk-secondary) 30%,white);color:var(--sk-deep)}
.sk-needs__item.r i{background:var(--g-pill);color:#fff}
.sk-needs__sum{position:absolute;left:90px;right:90px;bottom:0;padding:12px 20px;text-align:center;font-size:16px;font-weight:800;color:var(--sk-primary)}

/* ───── branch-columns ─────
   제목 → 가로 연결선 → 영역마다 세로 가지 끝에 원형 아이콘, 아래 진한 박스와 점 목록 */
.sk-br{--br-line:color-mix(in srgb,var(--sk-primary) 35%,white);display:grid;gap:0;text-align:center}
.sk-br > .sk-br__head{position:relative;margin:0;padding-bottom:22px;font-size:28px;line-height:1.3;color:var(--sk-ink)}
.sk-br__head::after{content:'';position:absolute;left:50%;bottom:0;width:2px;height:22px;margin-left:-1px;background:var(--br-line)}
.sk-br__groups,.sk-br__items{list-style:none;margin:0;padding:0}
.sk-br__groups{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0}
.sk-br__group{position:relative;display:flex;flex-direction:column;align-items:center;padding:0 9px}
/* 가로 연결선: 첫 칸은 가운데부터, 끝 칸은 가운데까지 */
.sk-br__group::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--br-line)}
.sk-br__group:first-child::before{left:50%}
.sk-br__group:last-child::before{right:50%}
.sk-br__node{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin-bottom:-20px}
.sk-br__node::before{content:'';width:2px;height:16px;background:var(--br-line)}
.sk-br__node.dot{margin-bottom:-7px}
.sk-br__node.dot::after{content:'';width:14px;height:14px;border-radius:50%;background:var(--sk-primary);box-shadow:0 0 0 3px #fff}
.sk-br .sk-br__group h4{display:grid;place-items:center;align-self:stretch;min-height:64px;box-sizing:border-box;margin:0;padding:24px 10px 12px;border-radius:12px 12px 0 0;background:var(--sk-primary);color:#fff;font-size:18px;line-height:1.3;font-weight:800;word-break:keep-all}
/* 머리(진한 박스) 아래에 연한 판을 붙여 열마다 한 장으로. 항목은 왼쪽 정렬, 점은 글자 앞 */
.sk-br__group{--br-radius:12px}
.sk-br__items{flex:1;align-self:stretch;display:grid;align-content:start;padding:6px 16px 8px;border-radius:0 0 var(--br-radius) var(--br-radius);background:color-mix(in srgb,var(--sk-primary) 7%,white);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 14%,white),0 14px 24px -20px color-mix(in srgb,var(--sk-deep) 50%,transparent);text-align:left}
/* 점은 진짜 목록 글머리 기호(::marker) — PPT로 옮길 때 문단 글머리로 인식돼 글자와 한 세트로 움직인다 */
.sk-br__groups .sk-br__items{list-style:disc outside;padding-left:30px}
.sk-br__items li{display:list-item;padding:9px 0 9px 2px;font-size:15px;line-height:1.4;color:color-mix(in srgb,var(--sk-ink) 85%,white);word-break:keep-all}
.sk-br__items li + li{border-top:1px solid color-mix(in srgb,var(--sk-primary) 12%,white)}
.sk-br__items li::marker{color:var(--sk-accent);font-size:.9em}

/* ───── step-header-cards ───── */
.sk-shc{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:30px;margin:0;padding:16px 0 0;list-style:none}
.sk-shc > li{position:relative;display:flex;flex-direction:column;gap:4px;padding:32px 22px 20px;text-align:center}
.sk-shc__head{position:absolute;left:16px;right:16px;top:-15px;display:grid;place-items:center;height:30px;border-radius:999px;color:#fff;font-size:13px;font-weight:800;letter-spacing:.14em;box-shadow:0 8px 14px -10px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-shc h3{font-size:24px;color:var(--sk-ink)}
.sk-shc > li.last h3{color:var(--sk-primary)}
.sk-shc__sub{font-size:14.5px;font-weight:700;color:var(--sk-muted)}
.sk-shc ul{display:grid;gap:8px;margin:12px 0 0;padding:14px 0 0;list-style:none;text-align:left;border-top:1px dashed color-mix(in srgb,var(--sk-primary) 20%,white)}
.sk-shc ul li{display:flex;gap:8px;font-size:14.5px;line-height:1.5;color:var(--sk-ink)}
.sk-shc ul li::before{content:'';flex:none;width:6px;height:6px;margin-top:8px;border-radius:50%;background:var(--sk-secondary)}
.sk-shc__chev{position:absolute;right:-24px;top:50%;transform:translateY(-50%);font-size:24px;font-weight:800;color:var(--sk-secondary)}

/* ───── measure-cards ───── */
.sk-mc{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:20px}
.sk-mc article{position:relative;overflow:hidden;min-height:300px;box-sizing:border-box;padding:24px 22px;background:linear-gradient(165deg,#fff 0%,color-mix(in srgb,var(--sk-surface) 85%,white) 45%,color-mix(in srgb,var(--sk-secondary) 28%,white) 100%)}
.sk-mc__tag{display:inline-block;padding:4px 12px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 12%,white);color:var(--sk-primary);font-size:12.5px;font-weight:800}
.sk-mc h3{margin:14px 0 10px;font-size:26px;line-height:1.3;color:var(--sk-ink);white-space:pre-line;word-break:keep-all}
.sk-mc p{position:relative;z-index:1;max-width:74%;word-break:keep-all;font-size:14.5px;line-height:1.55;color:color-mix(in srgb,var(--sk-ink) 78%,white)}
.sk-mc__icon{position:absolute;right:-8px;bottom:-10px;display:grid;place-items:center;width:140px;height:140px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.85),rgba(255,255,255,0))}

/* ───── table-dense ───── */
.sk-dense{display:grid;gap:5px}
.sk-dense__corner{display:grid;place-items:center;font-size:13px;font-weight:800;color:var(--sk-muted)}
.sk-dense__h{padding:9px 6px;border-radius:10px;background:var(--g-pill);color:#fff;font-size:14px;font-weight:800;text-align:center;box-shadow:0 6px 12px -8px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-dense__rh{display:grid;place-items:center;padding:8px 6px;border-radius:10px;background:color-mix(in srgb,var(--sk-primary) 15%,white);color:var(--sk-deep);font-size:14px;font-weight:800;text-align:center}
.sk-dense__c{display:flex;align-items:center;padding:8px 12px;border-radius:8px;background:#fff;border:1px solid color-mix(in srgb,var(--sk-primary) 11%,white);font-size:13.5px;line-height:1.4;color:var(--sk-ink)}
.sk-dense__c.n{justify-content:center;font-weight:800;color:var(--sk-primary)}
.sk-dense__rh.tot{background:var(--sk-accent);color:#fff}
.sk-dense__c.tot{background:color-mix(in srgb,var(--sk-accent) 9%,white);border-color:color-mix(in srgb,var(--sk-accent) 24%,white);font-weight:800;color:var(--sk-ink)}

/* ───── cycle-ring ───── */
.sk-cyc{display:grid;grid-template-columns:1fr 330px 1fr;grid-template-rows:1fr 1fr;gap:20px 36px;height:360px}
.sk-cyc__ring{grid-column:2;grid-row:1 / span 2;position:relative;align-self:center;width:330px;height:330px;border-radius:50%;
  background:conic-gradient(from -45deg,color-mix(in srgb,var(--sk-secondary) 34%,white),color-mix(in srgb,var(--sk-primary) 46%,white),color-mix(in srgb,var(--sk-secondary) 34%,white),color-mix(in srgb,var(--sk-primary) 46%,white),color-mix(in srgb,var(--sk-secondary) 34%,white));box-shadow:var(--shadow)}
.sk-cyc__core{position:absolute;inset:72px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 40% 30%,#fff,color-mix(in srgb,var(--sk-surface) 70%,white));color:var(--sk-deep);font-size:22px;font-weight:800;box-shadow:0 10px 22px -12px color-mix(in srgb,var(--sk-deep) 38%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 12%,white)}
.sk-cyc__disc{position:absolute;transform:translate(-50%,-50%)}
.sk-cyc__disc.tl{left:73px;top:73px}.sk-cyc__disc.tr{left:257px;top:73px}.sk-cyc__disc.br{left:257px;top:257px}.sk-cyc__disc.bl{left:73px;top:257px}
.sk-cyc__chev{position:absolute;font-size:24px;font-weight:800;line-height:1;color:#fff;text-shadow:0 1px 3px color-mix(in srgb,var(--sk-deep) 40%,transparent)}
.sk-cyc__chev.k1{left:165px;top:36px;transform:translate(-50%,-50%)}
.sk-cyc__chev.k2{left:294px;top:165px;transform:translate(-50%,-50%) rotate(90deg)}
.sk-cyc__chev.k3{left:165px;top:294px;transform:translate(-50%,-50%) rotate(180deg)}
.sk-cyc__chev.k4{left:36px;top:165px;transform:translate(-50%,-50%) rotate(270deg)}
.sk-cyc__card{align-self:center;padding:0 0 16px;text-align:center}
.sk-cyc__card.tl{grid-column:1;grid-row:1}.sk-cyc__card.tr{grid-column:3;grid-row:1}.sk-cyc__card.br{grid-column:3;grid-row:2}.sk-cyc__card.bl{grid-column:1;grid-row:2}
.sk-cyc__no{display:block;margin:12px 16px 8px;padding:4px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 13%,white);color:var(--sk-primary);font-size:12px;font-weight:800;letter-spacing:.1em}
.sk-cyc__card h3{font-size:20px;color:var(--sk-ink)}
.sk-cyc__card p{margin-top:4px!important;padding:0 18px;font-size:14px;line-height:1.5;color:var(--sk-muted)}

/* ───── value-circles ───── */
.sk-vc{display:flex;flex-direction:column;align-items:center;gap:16px}
.sk-vc__label{height:30px;padding:0 18px;font-size:14px}
.sk-vc__row{display:flex;justify-content:center}
.sk-vc__circle{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;width:216px;height:216px;border-radius:50%;color:#fff;text-align:center;border:1.5px solid rgba(255,255,255,.6);box-shadow:0 18px 30px -18px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-vc__circle + .sk-vc__circle{margin-left:-40px}
.sk-vc__circle.c0{background:radial-gradient(circle at 35% 28%,color-mix(in srgb,var(--sk-secondary) 88%,transparent),color-mix(in srgb,var(--sk-primary) 82%,transparent))}
.sk-vc__circle.c1{background:radial-gradient(circle at 35% 28%,color-mix(in srgb,var(--sk-primary) 86%,transparent),color-mix(in srgb,var(--sk-deep) 80%,transparent))}
.sk-vc__circle.c2{background:radial-gradient(circle at 35% 28%,color-mix(in srgb,var(--sk-deep) 82%,transparent),color-mix(in srgb,var(--sk-deep) 92%,black))}
.sk-vc__circle b{font-size:23px;font-weight:800;letter-spacing:-.01em}
.sk-vc__circle i{width:64px;height:1px;background:rgba(255,255,255,.6)}
.sk-vc__circle span{font-size:15px;font-weight:700;opacity:.95}
.sk-vc__text{max-width:720px;font-size:15px;line-height:1.65;color:var(--sk-muted);text-align:center;word-break:keep-all}

/* ───── photo-cards ───── */
/* 그림자는 아주 옅게: 사진과 글 상자가 떠 보이지 않도록 */
.sk-photo{--soft:0 6px 14px -10px color-mix(in srgb,var(--sk-deep) 40%,transparent);display:flex;align-items:flex-start;gap:14px}
.sk-photo figure{flex:1;min-width:0;display:grid;gap:10px;margin:0}
.sk-photo__img{position:relative;display:block;aspect-ratio:2 / 1;border-radius:14px;background-size:cover;background-position:center;overflow:hidden;box-shadow:var(--soft)}
.sk-photo__img::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 62%,color-mix(in srgb,var(--sk-deep) 45%,transparent))}
.sk-photo__img em{position:absolute;left:14px;bottom:10px;z-index:1;color:#fff;font-style:normal;font-size:13px;font-weight:800;letter-spacing:.12em}
/* 글 상자: 단계가 갈수록 테마색이 조금씩 짙어진다(흰 → 연한 테마색). 제목은 테마색 */
.sk-photo figcaption.card{display:grid;gap:4px;padding:14px 16px;text-align:center;box-shadow:var(--soft);border-color:color-mix(in srgb,var(--sk-secondary) calc(14% + var(--k) * 16%),white);background:color-mix(in srgb,var(--sk-secondary) calc(3% + var(--k) * 11%),white)}
.sk-photo figcaption b{font-size:17px;font-weight:800;color:var(--sk-primary)}
.sk-photo figcaption span{font-size:13.5px;line-height:1.45;color:var(--sk-muted);word-break:keep-all}
/* 사이 화살표: 두 사진 사이에 걸친 흰 원 + 테마색 꺾쇠 */
.sk-photo__arrow{position:relative;z-index:2;flex:none;width:0;height:34px;margin-top:calc((944px - 28px * var(--n)) / var(--n) / 4 - 17px)}
.sk-photo__arrow svg{position:absolute;left:-17px;top:0;width:34px;height:34px;max-width:none;box-sizing:border-box;padding:8px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--sk-secondary) 30%,white),0 4px 10px -4px color-mix(in srgb,var(--sk-deep) 32%,transparent);fill:none;stroke:var(--sk-primary);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}

/* ───── stair-blocks ───── */
.sk-sb{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;align-items:end;margin:0;padding:0;list-style:none}
.sk-sb > li{display:flex;flex-direction:column;gap:12px}
.sk-sb__text{display:grid;gap:3px;padding:0 4px}
.sk-sb__head{display:flex;align-items:center;gap:8px;margin-bottom:4px!important;font-size:16px;font-weight:800;color:var(--sk-ink)}
.sk-sb__text > p:not(.sk-sb__head){font-size:13.5px;line-height:1.5;color:var(--sk-muted)}
.sk-sb__block{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:var(--h);box-sizing:border-box;padding:14px 16px;border-radius:14px;color:#fff;overflow:hidden;box-shadow:var(--shadow)}
.sk-sb__block::after{content:'';position:absolute;right:-20%;top:-50%;width:70%;height:140%;background:radial-gradient(closest-side,rgba(255,255,255,.18),transparent);pointer-events:none}
/* 블록 글자는 단계 상관없이 흰색. 첫 단계 블록도 흰 글자가 읽히도록 최소 메인 50% 농도에서 시작 */
.sk-sb__block small{font-size:12px;font-weight:700;opacity:.85}
.sk-sb__block b{font-size:20px;font-weight:800;letter-spacing:-.02em}
.sk-sb__block .sk-sb__note{font-size:16px;line-height:1.35}
.sk-sb__icon{position:absolute;top:12px;right:12px;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,color-mix(in srgb,var(--sk-surface) 88%,white));box-shadow:0 0 0 3px rgba(255,255,255,.28),0 8px 16px -8px rgba(0,0,0,.35)}
/* 아이콘 원: 진한 블록에서도 아이콘이 묻히지 않게 반투명 대신 거의 흰 원으로 */
.sk-sb__block.light .sk-sb__icon{box-shadow:0 0 0 3px rgba(255,255,255,.6),0 8px 16px -10px color-mix(in srgb,var(--sk-deep) 40%,transparent)}

/* ───── phase-arrows ───── */
.sk-phase{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));padding:0;margin:0;list-style:none}
.sk-phase li{--c:color-mix(in srgb,var(--sk-deep) calc(100% - var(--k) * 72%),color-mix(in srgb,var(--sk-secondary) 75%,white));display:flex;flex-direction:column;align-items:center;text-align:center;gap:0;min-width:0}
.sk-phase__disc{position:relative;display:grid;place-items:center;width:84px;height:84px;margin-bottom:32px;border-radius:50%;background:var(--c);box-shadow:0 0 0 5px #fff,0 0 0 6.5px color-mix(in srgb,var(--c) 55%,white),0 12px 22px -14px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-phase__disc svg{width:40px;height:40px;fill:#fff}
.sk-phase__disc::after{content:'';position:absolute;left:50%;top:100%;width:2px;height:32px;margin-left:-1px;background:color-mix(in srgb,var(--c) 70%,white)}
.sk-phase__arrow{position:relative;align-self:stretch;display:grid;place-items:center;height:50px;margin:0 -12px 0 0;padding-left:18px;background:var(--c);color:#fff;font-size:15px;font-weight:800;letter-spacing:.08em;clip-path:polygon(0 0,calc(100% - 24px) 0,100% 50%,calc(100% - 24px) 100%,0 100%,24px 50%)}
.sk-phase li:last-child .sk-phase__arrow{margin-right:0}
.sk-phase__arrow.first{padding-left:54px;clip-path:polygon(0 0,calc(100% - 24px) 0,100% 50%,calc(100% - 24px) 100%,0 100%)}
.sk-phase__lead{position:absolute;left:10px;top:0;bottom:0;display:flex;gap:5px;align-items:stretch}
.sk-phase__lead b{width:6px;background:rgba(255,255,255,.85)}
.sk-phase__lead b + b{opacity:.6}
.sk-phase__lead b + b + b{opacity:.35}
.sk-phase h3{margin-top:18px;font-size:19px;color:var(--sk-ink)}
.sk-phase p{margin-top:6px;padding:0 12px;font-size:14px;line-height:1.55;color:var(--sk-muted)}
.sk-phase--band .sk-phase__arrow{display:flex;justify-content:center;align-items:center;gap:8px;height:56px;padding-right:22px;font-size:16px;letter-spacing:0;white-space:nowrap}
.sk-phase--band .sk-phase__arrow small{font-size:12px;font-weight:700;letter-spacing:.08em;opacity:.75}

/* ───── ribbon-process ───── */
.sk-ribbon{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:10px;padding-top:6px}
.sk-ribbon__band{position:absolute;left:-2%;width:104%;top:62px;height:48px}
.sk-ribbon__step{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px}
.sk-ribbon__num{position:absolute;left:calc(50% - 76px);top:-2px;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font-size:16px;font-weight:800;color:var(--sk-primary);background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-secondary) 35%,white));box-shadow:0 6px 12px -6px color-mix(in srgb,var(--sk-deep) 38%,transparent);z-index:2}
.sk-ribbon__step:first-child .sk-ribbon__num{color:var(--sk-accent);background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-accent) 35%,white))}
.sk-ribbon__bubble{position:relative;z-index:1;display:grid;place-items:center;width:128px;height:128px;border-radius:50%;background:radial-gradient(circle at 34% 26%,#fff 0%,#fff 40%,color-mix(in srgb,var(--sk-surface) 90%,white) 70%,color-mix(in srgb,var(--sk-secondary) 30%,white) 100%);box-shadow:0 0 0 4px rgba(255,255,255,.9),0 16px 26px -14px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-ribbon__chev{position:absolute;right:-5px;top:80px;transform:translate(50%,-50%);z-index:2;font-size:24px;font-weight:800;line-height:1;color:#fff}
.sk-ribbon__label{padding:8px 16px;border-radius:999px;font-size:15px;font-weight:800;color:var(--sk-primary);background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 90%,white));border:var(--edge);box-shadow:var(--shadow);white-space:nowrap}
.sk-ribbon__step:first-child .sk-ribbon__label{color:var(--sk-accent);background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-accent) 14%,white))}

/* ───── coverage-bars ───── */
.sk-cov{padding:22px 26px;display:grid;gap:14px}
.sk-cov .sk-cov__title{font-size:24px;color:var(--sk-deep)}
.sk-cov__sub{margin-top:-10px!important;font-size:14px;color:var(--sk-muted)}
.sk-cov__row b{font-size:17px}
.sk-cov__row small{font-size:13px;color:var(--sk-muted)}
.sk-cov__track{display:flex;align-items:center;gap:12px;margin-top:8px;padding:6px;border-radius:999px;background:#fff;box-shadow:var(--shadow),inset 0 0 0 1px color-mix(in srgb,var(--sk-primary) 12%,white)}
.sk-cov__bar{flex:1;display:flex;height:38px;border-radius:999px;overflow:hidden}
.sk-cov__bar span{display:grid;place-items:center;flex-basis:0;min-width:44px;color:#fff;font-size:15px;font-weight:800}
.sk-cov__ok{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--g-hero);color:#fff;font-weight:800}
.sk-cov__legend{display:flex;gap:18px;font-size:13.5px;font-weight:700}
.sk-cov__legend span{display:flex;align-items:center;gap:8px}
.sk-cov__legend i{width:26px;height:14px;border-radius:999px}

/* ───── insight-panel ───── */
.sk-panel{display:grid;grid-template-columns:1.25fr 1fr;grid-template-rows:auto 1fr;column-gap:20px;padding:20px 22px;border-radius:18px;background:linear-gradient(160deg,var(--sk-deep),color-mix(in srgb,var(--sk-deep) 75%,var(--sk-primary)));color:#fff;box-shadow:var(--shadow)}
.sk-panel header{grid-column:1 / -1;display:flex;align-items:center;gap:12px;margin-bottom:12px}
.sk-panel h3{font-size:20px}
.sk-panel__chart{padding:8px 10px 6px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.sk-panel__legend{display:flex;gap:16px;font-size:12px;opacity:.85}
.sk-panel__legend span{display:flex;align-items:center;gap:6px}
.sk-panel__legend i{width:20px;height:3px;border-radius:2px;background:color-mix(in srgb,var(--sk-secondary) 70%,#7ff3e3)}
.sk-panel__legend i.dash{background:repeating-linear-gradient(90deg,rgba(255,255,255,.7) 0 4px,transparent 4px 7px)}
.sk-panel svg{width:100%;height:auto;display:block}
.sk-panel .grid line{stroke:rgba(255,255,255,.08)}
.sk-panel .plan{fill:none;stroke:rgba(255,255,255,.6);stroke-width:2;stroke-dasharray:5 5}
.sk-panel .act{fill:none;stroke:color-mix(in srgb,var(--sk-secondary) 70%,#7ff3e3);stroke-width:3}
.sk-panel circle{fill:#fff;stroke:color-mix(in srgb,var(--sk-secondary) 70%,#7ff3e3);stroke-width:2.5}
.sk-panel circle.end{fill:var(--sk-secondary);stroke:#fff;stroke-width:3}
.sk-panel .co{fill:var(--sk-primary);stroke:rgba(255,255,255,.5)}
.sk-panel .cot{font-size:12px;font-weight:800;fill:#fff}
.sk-panel ul{align-self:center;margin:0;padding:0;list-style:none;display:grid}
.sk-panel li{display:grid;gap:2px;padding:9px 0;border-top:1px solid rgba(255,255,255,.12)}
.sk-panel li:first-child{border-top:0}
.sk-panel li b{font-size:15px;color:color-mix(in srgb,var(--sk-accent) 45%,#ffe08a)}
.sk-panel li span{font-size:13px;opacity:.85}

/* ───── swot ───── */
.sk-swot{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sk-swot__cell{display:flex;gap:14px;align-items:flex-start;padding:18px 22px;min-height:136px}
.sk-swot__cell.q1,.sk-swot__cell.q3{flex-direction:row-reverse;text-align:right}
.sk-swot__cell.q0,.sk-swot__cell.q2{padding-right:80px}
.sk-swot__cell.q1,.sk-swot__cell.q3{padding-left:80px}
.sk-swot__cell.q0{background:linear-gradient(135deg,color-mix(in srgb,var(--sk-primary) 12%,white),#fff 70%)}
.sk-swot__cell.q3{background:linear-gradient(315deg,color-mix(in srgb,var(--sk-accent) 12%,white),#fff 70%)}
.sk-swot__letter{flex:none;font-size:56px;line-height:.9;font-weight:900;background:var(--g-pill);-webkit-background-clip:text;background-clip:text;color:transparent}
.q1 .sk-swot__letter,.q3 .sk-swot__letter{background:var(--g-accent);-webkit-background-clip:text;background-clip:text}
.sk-swot h3{color:var(--sk-primary);margin-bottom:6px!important}
.sk-swot ul{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:14.5px;line-height:1.45}
.sk-swot__core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;place-items:center;width:118px;height:118px;border-radius:50%;background:var(--g-hero);color:#fff;font-size:17px;text-align:center;
  box-shadow:0 0 0 8px #fff,0 0 0 18px color-mix(in srgb,var(--sk-secondary) 16%,transparent),0 16px 30px -14px color-mix(in srgb,var(--sk-deep) 38%,transparent)}

/* ───── nested-scope ───── */
.sk-nest{display:grid;grid-template-columns:1fr 330px;gap:28px;align-items:center}
.sk-nest__notes{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.sk-nest__notes li{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border-radius:14px;background:var(--g-soft);border:var(--edge);box-shadow:var(--shadow)}
.sk-nest__notes b{font-size:16px;color:var(--sk-primary)}
.sk-nest__notes p{font-size:14px;color:var(--sk-muted);margin-top:2px}
.sk-nest__rings{position:relative;width:330px;height:310px}
.sk-nest__ring{position:absolute;bottom:0;left:50%;width:calc(310px * var(--s));height:calc(310px * var(--s));transform:translateX(-50%);border-radius:50%;display:flex;flex-direction:column;align-items:center;padding-top:calc(310px * var(--s) * .1);box-sizing:border-box;text-align:center}
.sk-nest__ring small{font-size:12.5px;font-weight:700}
.sk-nest__ring b{font-size:26px;letter-spacing:-.02em}
.sk-nest__ring.r0{background:radial-gradient(circle at 50% 30%,#fff,color-mix(in srgb,var(--sk-surface) 95%,var(--sk-secondary)));border:var(--edge);box-shadow:var(--shadow);color:var(--sk-primary)}
.sk-nest__ring.r1{background:linear-gradient(160deg,color-mix(in srgb,var(--sk-secondary) 55%,white),var(--sk-secondary));color:#fff;box-shadow:0 12px 24px -14px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-nest__ring.r2{background:var(--g-hero);color:#fff;justify-content:center;padding-top:0;box-shadow:0 0 0 4px rgba(255,255,255,.6)}
.sk-nest__ring.r2 b{color:color-mix(in srgb,var(--sk-accent) 45%,#ffe08a)}

/* ───── venn ───── */
.sk-venn{display:grid;gap:16px;justify-items:center}
.sk-venn__row{display:flex;align-items:center;justify-content:center}
.sk-venn__circle{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:236px;height:236px;margin:0 -22px;border-radius:50%;text-align:center;
  background:radial-gradient(circle at 40% 30%,color-mix(in srgb,var(--sk-surface) 70%,white),color-mix(in srgb,var(--sk-secondary) 30%,white));border:2px solid rgba(255,255,255,.9);box-shadow:var(--shadow);mix-blend-mode:multiply}
.sk-venn__circle.mid{z-index:1;mix-blend-mode:normal;background:var(--g-hero);color:#fff;box-shadow:0 18px 34px -16px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-venn__circle h3{font-size:18px}
.sk-venn__circle:not(.mid) h3{color:var(--sk-primary)}
.sk-venn__circle p{font-size:13.5px;max-width:150px;line-height:1.4;opacity:.85}
.sk-venn__plus{position:relative;z-index:2;display:grid;place-items:center;width:34px;height:34px;margin:0 -17px;border-radius:50%;background:#fff;color:var(--sk-accent);font-size:22px;font-weight:800;box-shadow:var(--shadow)}
.sk-venn__result{display:flex;align-items:center;gap:12px;padding:12px 26px 12px 12px;border-radius:999px;font-size:18px;font-weight:800;box-shadow:var(--shadow)}
.sk-venn__eq{position:relative;z-index:1;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--g-accent);font-size:18px}
/* +·= 는 글꼴 기호 대신 선으로 그려 원 정가운데에 둔다. +는 가운데 원 테두리에 걸치게 바깥쪽으로 */
.sk-venn__plus svg,.sk-venn__eq svg{display:block;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.sk-venn__eq svg{width:14px;height:14px;stroke-width:2.4}
.sk-venn__plus.l{transform:translateX(-16px)}
.sk-venn__plus.r{transform:translateX(16px)}

/* ───── kpi-tiles ───── */
.sk-kpi{display:grid;grid-template-columns:.9fr 1.6fr;gap:16px}
.sk-kpi__lead{display:flex;flex-direction:column;justify-content:center;gap:10px;padding:22px 24px}
.sk-kpi__lead h3{font-size:21px;position:relative;z-index:1}
.sk-kpi__lead p{font-size:14px;line-height:1.55;opacity:.88;position:relative;z-index:1}
.sk-kpi__tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.sk-kpi__tiles article{position:relative;padding:14px 18px}
.sk-kpi__value{font-size:18px;font-weight:800;color:var(--sk-primary)}
.sk-kpi__value b{font-size:42px;line-height:1;letter-spacing:-.04em;margin-right:2px;background:var(--g-pill);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-kpi__label{margin-top:4px!important;font-size:14.5px;font-weight:700}
.sk-kpi__delta{position:absolute;right:14px;top:14px;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--sk-accent) 13%,white);color:var(--sk-accent);font-size:12px;font-weight:800}

/* ───── kpi-text ───── */
.sk-kpit{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:20px;padding:12px 12px 12px 22px;border-radius:16px;background:linear-gradient(90deg,color-mix(in srgb,var(--sk-primary) 17%,white),color-mix(in srgb,var(--sk-primary) 7%,white))}
.sk-kpit__head{white-space:pre-line;font-size:18px;line-height:1.35;color:var(--sk-primary)}
.sk-kpit__items{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:12px;align-self:stretch}
.sk-kpit article{display:flex;align-items:center;gap:12px;padding:12px 14px}
.sk-kpit__disc{flex:none;width:54px;height:54px}
.sk-kpit__text{min-width:0}
.sk-kpit__tag{display:inline-block;padding:2px 10px;border-radius:999px;background:color-mix(in srgb,var(--sk-primary) 18%,white);color:var(--sk-deep);font-size:12px;font-weight:800}
.sk-kpit .sk-kpit__label{margin-top:5px;font-size:13px;color:var(--sk-muted)}
.sk-kpit .sk-kpit__value{margin-top:2px;font-size:16.5px;line-height:1.3;font-weight:800;white-space:pre-line}
.sk-kpit__value b{white-space:nowrap;font-size:17.5px;color:var(--sk-primary)}
.sk-kpit .sk-kpit__note{margin-top:2px;font-size:13px;color:var(--sk-muted)}
.sk-kpit--top{grid-template-columns:1fr;gap:10px;padding:12px}
.sk-kpit--top .sk-kpit__head{white-space:normal;padding-left:8px}
.sk-kpit--top article{position:relative;align-items:flex-start}
.sk-kpit--top .sk-kpit__disc{position:absolute;right:12px;top:10px;width:42px;height:42px}
.sk-kpit--top .sk-kpit__disc :deep(img){width:30px!important;height:30px!important}
.sk-kpit--top .sk-kpit__label{margin-top:9px}

/* ───── scene-card ───── */
.sk-scene{--ink:color-mix(in srgb,var(--c) 80%,var(--sk-ink));display:flex;flex-direction:column;align-items:center;text-align:center;width:100%;max-width:440px;margin:0 auto}
.sk-scene__tag{display:inline-flex;align-items:center;gap:12px;padding:4px 18px;overflow:hidden;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 28%,white),color-mix(in srgb,var(--c) 10%,white));font-size:13px;font-weight:800}
.sk-scene__tag b{margin:-4px 0 -4px -18px;padding:4px 13px;border-radius:999px;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 82%,white),var(--c));color:#fff}
.sk-scene h3{margin-top:8px;font-size:23px;color:var(--ink)}
.sk-scene .sk-scene__asis{margin-top:3px;font-size:13px;color:var(--sk-muted)}
.sk-scene__dome{position:relative;display:flex;justify-content:center;align-items:flex-end;width:88%;height:128px;margin-top:6px;padding-bottom:20px;box-sizing:border-box;border-radius:90px 90px 0 0;background:radial-gradient(closest-side,rgba(255,255,255,.75),transparent),linear-gradient(180deg,color-mix(in srgb,var(--c) 34%,white),color-mix(in srgb,var(--c) 8%,white))}
.sk-scene__dome i{position:absolute;left:19%;right:19%;bottom:12px;height:28px;border-radius:50%;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 7%,white),#fff);box-shadow:0 7px 0 color-mix(in srgb,var(--c) 30%,white),0 14px 14px -6px color-mix(in srgb,var(--sk-deep) 25%,transparent)}
.sk-scene__dome .sk-icon{position:relative}
.sk-scene__dome .sk-scene__sub{margin-left:-22px;margin-bottom:-4px}
.sk-scene__steps{position:relative;display:flex;align-items:stretch;gap:2px;width:100%;box-sizing:border-box;margin:0;padding:8px;list-style:none;border-radius:16px;border:1px solid #fff;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 26%,white),color-mix(in srgb,var(--c) 14%,white));box-shadow:var(--shadow)}
.sk-scene__steps li:not(.sk-scene__chev){flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:7px 3px;border-radius:9px;background:#fff;font-size:12px;letter-spacing:-.02em;line-height:1.3;font-weight:700;white-space:pre;box-shadow:var(--shadow)}
.sk-scene__steps svg{flex:none;width:19px;height:19px;fill:var(--c)}
.sk-scene__chev{display:grid;place-items:center;width:12px}
.sk-scene__chev i{width:6px;height:6px;margin-left:-3px;border-top:2.5px solid var(--c);border-right:2.5px solid var(--c);transform:rotate(45deg)}
.sk-scene .sk-scene__body{margin-top:9px;font-size:14px;line-height:1.45;white-space:pre-line}
.sk-scene .sk-scene__result{display:inline-flex;align-items:center;gap:10px;margin-top:9px;padding:5px 20px 5px 6px;border-radius:999px;border:1px solid color-mix(in srgb,var(--c) 50%,white);background:linear-gradient(90deg,color-mix(in srgb,var(--c) 20%,white),color-mix(in srgb,var(--c) 7%,white));font-size:16px;font-weight:800;color:var(--ink);box-shadow:var(--shadow)}
.sk-scene__result svg{width:26px;height:26px;padding:3px;box-sizing:border-box;border-radius:50%;background:var(--c);fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}

/* ───── quadrant ───── */
.sk-quad{display:grid;grid-template-columns:1fr;gap:20px}
.sk-quad--notes{grid-template-columns:1.5fr 1fr}
.sk-quad__plot{position:relative;height:300px;border-radius:16px;background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 70%,white));border:var(--edge);box-shadow:var(--shadow);overflow:hidden}
.sk-quad__hot{position:absolute;left:50%;top:0;right:0;bottom:50%;background:radial-gradient(circle at 70% 35%,color-mix(in srgb,var(--sk-primary) 16%,transparent),transparent 70%)}
.sk-quad__ax{position:absolute;background:color-mix(in srgb,var(--sk-primary) 25%,white)}
.sk-quad__ax--x{left:16px;right:16px;top:50%;height:2px}
.sk-quad__ax--y{top:16px;bottom:16px;left:50%;width:2px}
.sk-quad__lab{position:absolute;font-size:11.5px;font-weight:700;color:var(--sk-muted);background:#fff;padding:2px 8px;border-radius:999px}
.sk-quad__lab.xl{left:14px;top:calc(50% + 8px)}.sk-quad__lab.xh{right:14px;top:calc(50% + 8px);color:var(--sk-primary)}
.sk-quad__lab.yl{left:calc(50% + 8px);bottom:12px}.sk-quad__lab.yh{left:calc(50% + 8px);top:12px;color:var(--sk-primary)}
.sk-quad__pt{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px}
.sk-quad__pt i{width:calc(30px * var(--z));height:calc(30px * var(--z));border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,color-mix(in srgb,var(--sk-muted) 35%,white));box-shadow:0 6px 12px -6px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-quad__pt em{font-style:normal;font-size:12.5px;font-weight:700;white-space:nowrap;color:var(--sk-muted)}
.sk-quad__pt.us i{background:var(--g-hero);box-shadow:0 0 0 6px color-mix(in srgb,var(--sk-secondary) 25%,transparent),0 0 0 14px color-mix(in srgb,var(--sk-secondary) 12%,transparent),0 10px 20px -8px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-quad__pt.us em{padding:3px 10px;border-radius:999px;background:var(--g-accent);color:#fff;font-size:13px}
.sk-quad__notes{margin:0;padding:0;list-style:none;display:grid;gap:12px;align-content:center}
.sk-quad__notes li{padding:14px 18px}
.sk-quad__notes b{font-size:16px;position:relative;z-index:1}
.sk-quad__notes li:not(.hero) b{color:var(--sk-primary)}
.sk-quad__notes p{font-size:13.5px;line-height:1.5;margin-top:4px!important;opacity:.88;position:relative;z-index:1}

/* ───── donuts ───── */
.sk-donuts{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:16px}
.sk-donuts article{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:18px 14px}
.sk-donuts svg{width:132px;height:132px}
/* 숫자는 고리 안 정가운데: 고리와 같은 상자에 겹쳐 놓고 가운데 정렬 */
.sk-donuts__ring{position:relative;display:grid;place-items:center}
.sk-donuts__v{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:1px;font-size:16px;font-weight:800;line-height:1}
.sk-donuts__v b{transform:translateY(-1px)}
.sk-donuts__v b{font-size:32px;letter-spacing:-.03em}
.sk-donuts h3{margin-top:10px!important;font-size:16.5px}
.sk-donuts__note{font-size:13px;color:var(--sk-muted);margin-top:4px!important;line-height:1.4}

/* ───── org-chart ───── */
.sk-org{display:grid;justify-items:center}
.sk-org__head{width:100%;display:grid;grid-template-columns:1fr 46px auto 46px 1fr;align-items:center}
.sk-org__top{display:flex;align-items:center;gap:12px;padding:12px 22px 12px 12px}
.sk-org__top > div{position:relative;z-index:1;display:grid}
.sk-org__top b{font-size:18px}
.sk-org__top span{font-size:13px;opacity:.85}
.sk-org__side{justify-self:start;display:grid;padding:10px 16px;border-radius:14px;border:1.5px dashed var(--sk-secondary);background:#fff}
.sk-org__side.l{justify-self:end;text-align:right}
.sk-org__side b{font-size:15px;color:var(--sk-primary)}
.sk-org__side span{font-size:12.5px;color:var(--sk-muted)}
.sk-org__dash{height:0;border-top:2px dashed var(--sk-secondary)}
.sk-org__dash.off{border:0}
.sk-org__stem{width:2px;height:22px;background:var(--sk-secondary)}
.sk-org__teams{position:relative;width:100%;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;padding-top:22px}
.sk-org__teams::before{content:'';position:absolute;top:0;height:2px;left:calc((100% - (var(--n) - 1) * 14px) / var(--n) / 2);right:calc((100% - (var(--n) - 1) * 14px) / var(--n) / 2);background:var(--sk-secondary)}
.sk-org__team{position:relative;overflow:visible;padding:0}
.sk-org__team::before{content:'';position:absolute;top:-22px;left:50%;width:2px;height:22px;background:var(--sk-secondary)}
.sk-org__team header{padding:9px 12px;border-radius:15px 15px 0 0;background:var(--g-pill);color:#fff;font-size:15px;font-weight:800;text-align:center}
.sk-org__team ul{margin:0;padding:10px 14px 12px;list-style:none;display:grid;gap:6px}
.sk-org__team li{padding:6px 10px;border-radius:10px;background:color-mix(in srgb,var(--sk-surface) 70%,white);font-size:13.5px;text-align:center}

/* ───── tier-cards ───── */
.sk-tier{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:18px;align-items:center;padding-top:10px}
.sk-tier article{position:relative;display:flex;flex-direction:column;gap:6px;padding:22px 22px 20px}
.sk-tier article.hero{padding:30px 22px 28px;box-shadow:0 24px 40px -18px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-tier__badge{position:absolute!important;right:16px;top:16px;z-index:2}
.sk-tier h3{font-size:17px;color:var(--sk-primary);position:relative;z-index:1}
.sk-tier__value{position:relative;z-index:1;font-size:18px;font-weight:800}
.sk-tier__value b{font-size:46px;letter-spacing:-.04em;margin-right:2px}
.sk-tier article:not(.hero) .sk-tier__value b{background:var(--g-pill);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-tier__note{position:relative;z-index:1;font-size:13.5px;color:var(--sk-muted);padding-bottom:10px;border-bottom:1px solid color-mix(in srgb,var(--sk-line) 70%,white)}
.sk-tier .hero .sk-tier__note{color:rgba(255,255,255,.85);border-color:rgba(255,255,255,.2)}
.sk-tier ul{position:relative;z-index:1;margin:6px 0 0;padding:0;list-style:none;display:grid;gap:7px;font-size:14px}
.sk-tier li{display:flex;align-items:center}

/* ───── bar-growth ───── */
.sk-bars{display:grid;grid-template-columns:220px 1fr;gap:20px;align-items:center}
.sk-bars__stats{display:grid;gap:12px}
.sk-bars__stats article{display:grid;gap:2px;padding:16px 18px}
.sk-bars__stats b{position:relative;z-index:1;font-size:34px;letter-spacing:-.03em}
.sk-bars__stats article:not(.hero) b{color:var(--sk-primary)}
.sk-bars__stats span{position:relative;z-index:1;font-size:13.5px;opacity:.85}
.sk-bars svg{width:100%;height:auto;max-height:260px}
.bv{font-size:14px;font-weight:800;fill:var(--sk-deep)}
.bv.l{fill:#fff}
.sk-bars .co{fill:var(--sk-accent)}
.sk-bars .cot{font-size:13px;font-weight:800;fill:#fff}

/* ───── keyword-compare ───── */
.sk-kw{display:grid;gap:10px}
.sk-kw__head,.sk-kw__row{display:grid;grid-template-columns:1fr 150px 1fr;align-items:center;gap:0}
.sk-kw__head .tag{justify-self:center}
.sk-kw__before,.sk-kw__after{display:flex;align-items:center;padding:13px 18px;font-size:15px}
.sk-kw__before{background:linear-gradient(180deg,#fff,#f6f7f9);color:var(--sk-muted)}
.sk-kw__after{font-weight:700}
.sk-kw__key{display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:#fff;position:relative}
.sk-kw__key i{flex:1;height:2px;background:linear-gradient(90deg,var(--sk-line),var(--sk-secondary))}
.sk-kw__key i + i{background:linear-gradient(90deg,var(--sk-secondary),var(--sk-primary))}
.sk-kw__key{gap:0}
.sk-kw__key::before{content:'';position:absolute;inset:50% 22px auto;height:34px;transform:translateY(-50%);border-radius:999px;background:var(--g-hero);box-shadow:var(--shadow);z-index:0}
.sk-kw__key{isolation:isolate}
.sk-kw__key > i{position:relative;z-index:-1}
.sk-kw__key b{position:relative;z-index:1;padding:0 6px}
.sk-kw__sum{margin-top:6px!important;padding:12px 18px;border-radius:14px;text-align:center;font-size:15.5px;font-weight:800;color:var(--sk-primary);background:linear-gradient(90deg,color-mix(in srgb,var(--sk-surface) 40%,white),color-mix(in srgb,var(--sk-surface) 95%,white),color-mix(in srgb,var(--sk-surface) 40%,white))}

/* ───── qa-list ───── */
.sk-qa{display:grid;gap:12px}
.sk-qa article{padding:14px 18px;display:grid;gap:8px}
.sk-qa__q{display:flex;align-items:center;gap:12px;font-size:16px;font-weight:800}
.sk-qa__a{display:flex;align-items:center;gap:12px;font-size:14.5px;color:var(--sk-muted);padding:8px 12px 8px 8px;border-radius:12px;background:color-mix(in srgb,var(--sk-surface) 60%,white)}
.sk-qa__b{display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:50%;background:var(--g-hero);color:#fff;font-size:13px;font-weight:800;box-shadow:0 6px 12px -6px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-qa__b--a{width:28px;height:28px;margin-left:3px;background:var(--g-accent)}

/* ───── stairs ───── */
.sk-stairs{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px;align-items:end;min-height:300px}
.sk-stairs__arrow{position:absolute;inset:0;width:100%;height:100%;border-radius:16px}
.sk-stairs article{position:relative;display:flex;flex-direction:column;gap:8px;padding:16px 16px 18px;margin-bottom:calc(var(--i) * 44px)}
.sk-stairs article .pill{align-self:flex-start;position:relative;z-index:1}
.sk-stairs h3{font-size:17px;position:relative;z-index:1}
.sk-stairs article:not(.hero) h3{color:var(--sk-primary)}
.sk-stairs ul{position:relative;z-index:1;margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:13.5px}
.sk-stairs li::before{content:'·';margin-right:6px;font-weight:800;color:var(--sk-accent)}

/* ───── risk-response ───── */
.sk-risk{display:grid;gap:10px}
.sk-risk__head,.sk-risk__row{display:grid;grid-template-columns:1fr 50px 1fr;align-items:center}
.sk-risk .chev{justify-self:center}
.sk-risk__risk,.sk-risk__resp{display:flex;align-items:center;gap:10px;padding:13px 16px;font-size:15px}
.sk-risk__resp{font-weight:700;background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--sk-surface) 95%,white))}
.sk-risk__resp .check{margin-right:0}
.sk-risk__lv{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:10px;font-size:13px;font-weight:800;color:#fff}
.sk-risk__lv.hi{background:var(--g-accent)}
.sk-risk__lv.mid{background:var(--g-pill)}
.sk-risk__lv.lo{background:color-mix(in srgb,var(--sk-muted) 55%,white)}

/* ───── center-quad ───── */
.sk-cq{position:relative;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:18px 230px;min-height:290px}
.sk-cq__ring{position:absolute;left:50%;top:50%;width:250px;height:250px;transform:translate(-50%,-50%)}
.sk-cq__core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:150px;height:150px;border-radius:50%;background:var(--g-hero);color:#fff;font-size:17px;text-align:center;box-shadow:0 0 0 8px #fff,0 18px 34px -14px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.sk-cq__card{display:flex;align-items:center;gap:12px;padding:16px 18px}
.sk-cq__card.c1,.sk-cq__card.c3{flex-direction:row-reverse;text-align:right}
.sk-cq__card h3{font-size:16.5px;color:var(--sk-primary)}
.sk-cq__card p{font-size:13.5px;line-height:1.45;color:var(--sk-muted);margin-top:3px!important}

/* ───── raci ───── */
.tbl--raci thead th{background:var(--g-th);color:#fff;text-align:center}
.tbl--raci thead th:first-child{text-align:left}
.tbl--raci tbody th{text-align:left;padding:10px 16px;font-size:15px;border-top:1px solid color-mix(in srgb,var(--sk-line) 70%,white);width:30%}
.tbl--raci td{text-align:center}
/* 줄무늬는 업무 이름 칸까지 같은 색으로 */
.tbl--raci tbody tr:nth-child(even) th{background:color-mix(in srgb,var(--sk-surface) 55%,white)}
/* 범례 배지: '.tbl__legend span{display:flex}'에 덮여 글자가 왼쪽으로 붙던 것 */
.tbl__legend span.rc{display:inline-grid;place-items:center;flex:none;gap:0}
.rc{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:13px;font-weight:800;color:#fff;box-shadow:0 4px 10px -4px color-mix(in srgb,var(--sk-deep) 38%,transparent)}
.rc--s{width:18px;height:18px;font-size:10px;box-shadow:none}
.rc--R{background:var(--g-hero)}
.rc--A{background:var(--g-accent)}
.rc--C{background:linear-gradient(135deg,var(--sk-secondary),color-mix(in srgb,var(--sk-secondary) 60%,white))}
.rc--I{background:#fff;color:var(--sk-muted);box-shadow:inset 0 0 0 2px var(--sk-line)}

/* ───── closing ───── */
.sk-band{display:flex;align-items:center;gap:16px;padding:14px 24px;border-radius:18px;box-shadow:var(--shadow)}
.sk-band__label{flex:none;position:relative;z-index:1;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.25);font-size:14px}
.sk-band p{position:relative;z-index:1;font-size:19px;font-weight:600;line-height:1.4}
.sk-band em{font-style:normal;font-weight:800;color:color-mix(in srgb,var(--sk-accent) 45%,#ffe08a)}
.sk-soft{display:flex;align-items:center;gap:16px;padding:16px 22px;background:linear-gradient(120deg,color-mix(in srgb,var(--sk-accent) 14%,white),#fff 80%);border-color:color-mix(in srgb,var(--sk-accent) 22%,white)}
.sk-soft b{display:block;font-size:16px;color:var(--sk-accent);margin-bottom:4px}
.sk-soft p{font-size:16.5px;line-height:1.5}
.sk-effects{display:grid;grid-template-columns:auto repeat(var(--n),1fr);align-items:stretch;gap:12px}
.sk-effects__label{display:grid;place-items:center;padding:0 18px;border-radius:16px;font-size:15px;line-height:1.3;text-align:center;max-width:110px}
.sk-effects article{display:flex;align-items:center;gap:10px;padding:12px 14px}
.sk-effects h3{font-size:16px;color:var(--sk-primary)}
.sk-effects p{font-size:13px;line-height:1.4;color:var(--sk-muted);margin-top:2px}
.sk-ccheck{display:flex;align-items:center;justify-content:center;gap:14px;padding:16px 28px;border-radius:999px;box-shadow:var(--shadow)}
.sk-ccheck__ic{position:relative;z-index:1;display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:#fff;color:var(--sk-primary);font-weight:900}
.sk-ccheck p{position:relative;z-index:1;font-size:19px;font-weight:700}
.sk-ccheck em{font-style:normal;font-weight:900;color:color-mix(in srgb,var(--sk-accent) 45%,#ffe08a)}
.sk-csplit{display:grid;grid-template-columns:1fr 40px 1fr;align-items:stretch}
.sk-csplit > div{display:flex;align-items:center;gap:14px;padding:16px 20px}
.sk-csplit p{position:relative;z-index:1;font-size:17px;font-weight:700;line-height:1.45}
.sk-csplit .tag{flex:none;position:relative;z-index:1}
.tag--on{background:rgba(255,255,255,.18);color:#fff}
.sk-csplit__plus{align-self:center;justify-self:center;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--g-accent);color:#fff;font-weight:900;font-size:20px;z-index:1;margin:0 -16px}
.sk-cform{display:flex;align-items:center;justify-content:center;gap:12px}
.sk-cform__item{padding:13px 22px;border-radius:999px!important;font-size:16.5px;font-weight:800;color:var(--sk-primary)}
.sk-cform__op{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:#fff;color:var(--sk-secondary);font-size:20px;font-weight:900;box-shadow:var(--shadow)}
.sk-cform__op--eq{background:var(--g-accent);color:#fff}
.sk-cform__res{padding:14px 26px;border-radius:999px;font-size:17px;font-weight:800;box-shadow:var(--shadow)}
.sk-carrow{display:flex;align-items:stretch}
.sk-carrow__head{position:relative;z-index:1;display:flex;align-items:center;gap:10px;flex:none;padding:10px 46px 10px 14px;background:var(--g-hero);color:#fff;font-size:17px;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 50%,calc(100% - 30px) 100%,0 100%);border-radius:14px 0 0 14px}
.sk-carrow p{flex:1;display:flex;align-items:center;margin-left:-18px!important;padding:14px 22px 14px 36px;font-size:18px;font-weight:700;border-radius:0 14px 14px 0}
.sk-carrow em{font-style:normal;color:var(--sk-accent);font-weight:900}
.sk-cstats{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:14px 22px}
.sk-cstats__txt{display:flex;align-items:center;gap:14px}
.sk-cstats__txt p{font-size:18px;font-weight:700}
.sk-cstats__nums{display:flex;gap:10px}
.sk-cstats__nums span{display:grid;justify-items:center;min-width:92px;padding:8px 14px;border-radius:14px;background:var(--g-hero);color:#fff}
.sk-cstats__nums b{font-size:22px;line-height:1.1}
.sk-cstats__nums small{font-size:12px;opacity:.85}

.sk-quote{position:relative;text-align:center;padding:20px 40px 12px;border-radius:18px;background:radial-gradient(70% 120% at 50% 0%,color-mix(in srgb,var(--sk-surface) 90%,white),transparent)}
.sk-quote__mark{position:absolute;left:50%;top:-24px;transform:translateX(-50%);font-size:72px;line-height:1;font-family:Georgia,serif;background:var(--g-pill);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-quote p{position:relative;font-size:23px;font-weight:800;letter-spacing:-.02em}
.sk-quote em{font-style:normal;background:var(--g-pill);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-quote small{display:block;margin-top:8px;font-size:12px;color:var(--sk-muted)}

/* ───── 반쪽 칸 ───── */
@container (max-width: 560px){
  .sk-panel{grid-template-columns:1fr}
  .sk-panel ul{margin-top:12px}
  .sk-cascade{grid-template-columns:1fr 54px}
  .sk-cascade__level{grid-template-columns:40px 1fr;margin-inline:calc(var(--i) * 10px)}
  .sk-cascade__level p{grid-column:2}
  .sk-band{flex-wrap:wrap}
  .sk-band p{font-size:16px}
  .sk-quote p{font-size:18px}
  .sk-conv__pair{grid-template-columns:1fr 40px 1fr}
}
/* 그라데이션 카드의 테두리 자리에 그라데이션 반대쪽 끝이 비쳐 보이지 않게 (테두리까지 그라데이션을 한 장으로) */
.sk .card,.sk .hero{background-origin:border-box!important}
</style>
