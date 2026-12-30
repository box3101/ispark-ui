/**
 * 섹션 템플릿 카탈로그 (시험판, 2026-12-16)
 *
 * 기존 Layout Library(쓰임 기준 그룹)는 그대로 두고, AI·사용자가 "모양"으로 고를 수 있게
 * 별도 분류를 둔다. 각 항목은 받을 수 있는 칸 수와 글자 한도를 적어 두어
 * STEP07 레이아웃 초안의 블록(① ② ③)을 이 중 하나로 옮길 때 기준으로 쓴다.
 *
 * 참고: 팀장님 레이아웃 초안(JDC 인사포털 ST-01~25)과 JDC 제안요약서 완성본.
 * 완성본은 장마다 큰 그림 한 장이라 그대로 떼어 올 수 없어, 구성만 참고해 벡터로 다시 만들었다.
 */
import type {IllustrationId} from '../system/illustration-assets'

export type SectionShape = '흐름·단계' | '비교·전후' | '관계·구조' | '계층·순환' | '일정' | '수치 강조' | '카드·목록' | '표' | '결론 띠'
export const sectionShapes: SectionShape[] = ['흐름·단계', '비교·전후', '관계·구조', '계층·순환', '일정', '수치 강조', '카드·목록', '표']

/** th: 표 머리글 단색 [진한 색, 연한 색]. 없으면 머리글 그라데이션의 양 끝 색. 두 끝이 비슷하거나 뒤바뀐 테마만 적는다 */
export interface SectionTheme { th?: [string, string]; name: string; primary: string; secondary: string; accent: string; ink: string; muted: string; surface: string; line: string; deep: string
  /** 아이콘 색 버전 (icons/themed/<icons>). 없으면 기본 파랑 */
  icons?: 'orange' | 'teal' | 'navy' | 'lavender'
  /** 강조 그라데이션의 밝은 쪽 (없으면 기본 노랑 #ffd27a) */
  accent2?: string
  /** 큰 숫자 카드를 진한 바탕으로 (숫자는 포인트 색) */
  darkMetrics?: boolean
  /** 진한 카드 그라데이션 방향을 메인(밝은 쪽, 왼쪽 위) → 진한 배경(오른쪽 아래)으로 */
  heroLight?: boolean
  /** 현재→목표 대비의 목표 칸을 포인트 색 바탕으로, 체크는 메인 색으로 */
  tobeAccent?: boolean }
export const sectionThemes: SectionTheme[] = [
  {name: '파랑', primary: '#1F5FC4', secondary: '#58A3E8', accent: '#F07F2A', ink: '#122B49', muted: '#5B6E82', surface: '#EEF5FD', line: '#D3E3F4', deep: '#0F2E5C'},
  // 백업 (2026-12-17, 하늘색 바꾸기 전): accent: '#3D7CC9', accent2: '#A8CBEF'
  {name: '남색/하늘', primary: '#17377A', secondary: '#6C9CD6', accent: '#2E9BE6', accent2: '#8FD3F7', ink: '#0F1E3D', muted: '#5A6880', surface: '#EEF4FB', line: '#D4E1F1', deep: '#0D2352', icons: 'navy'},
  {name: '주황/차콜', primary: '#F2994A', secondary: '#F8BE85', accent: '#2E3135', accent2: '#55595F', ink: '#1F2326', muted: '#6B6F74', surface: '#F3F4F5', line: '#E0E2E5', deep: '#C8611F', icons: 'orange', heroLight: true, tobeAccent: true, th: ['#D9702A', '#F5A55E']},
  // 백업 (2026-12-17, Miri 화살표 색 뽑기 전):
  // {name: '청록 · 바다', primary: '#0F8F7E', secondary: '#3ED6BE', accent: '#18B89C', accent2: '#5EE6CD', ink: '#0B1A22', muted: '#56707A', surface: '#ECF8F6', line: '#CDEBE6', deep: '#0B1F27', icons: 'teal', darkMetrics: true},
  {name: '청록', primary: '#34CDBE', secondary: '#1FB0A1', accent: '#023C46', accent2: '#0A5F66', ink: '#07101F', muted: '#56707A', surface: '#ECF8F6', line: '#CDEBE6', deep: '#061226', icons: 'teal', darkMetrics: true, th: ['#0F7C74', '#2BC0B1']},
  // 백업 (2026-12-18, 노랑 포인트로 바꾸기 전): accent: '#F08A5D'
  {name: '라벤더', primary: '#6B5BB8', secondary: '#A598E6', accent: '#FDBF02', accent2: '#FFD95A', ink: '#25233D', muted: '#666479', surface: '#F3F1FB', line: '#DEDAF2', deep: '#2E2660', icons: 'lavender'},
]
export const themeStyle = (t: SectionTheme) => ({
  '--sk-primary': t.primary, '--sk-secondary': t.secondary, '--sk-accent': t.accent, '--sk-ink': t.ink,
  '--sk-muted': t.muted, '--sk-surface': t.surface, '--sk-line': t.line, '--sk-deep': t.deep, ...(t.accent2 ? {'--sk-accent-2': t.accent2} : {}),
  ...(t.th ? {'--sk-th-strong': t.th[0], '--sk-th-soft': t.th[1]} : {}),
  ...(t.heroLight ? {'--sk-hero': `linear-gradient(135deg, ${t.primary} 0%, color-mix(in srgb, ${t.primary} 50%, ${t.deep}) 55%, ${t.deep} 100%)`} : {}),
  ...(t.tobeAccent ? {'--sk-tobe-bg': `linear-gradient(135deg, ${t.accent}, ${t.accent2 ?? t.accent})`, '--sk-tobe-check': `linear-gradient(135deg, ${t.primary}, ${t.deep})`} : {}),
  ...(t.darkMetrics ? {'--sk-metric-bg': `linear-gradient(135deg, ${t.deep}, color-mix(in srgb, ${t.deep} 82%, ${t.primary}))`, '--sk-metric-unit': t.primary, '--sk-metric-num': `linear-gradient(135deg, ${t.primary}, color-mix(in srgb, ${t.primary} 60%, white))`, '--sk-metric-label': 'rgba(255,255,255,.74)'} : {}),
})

type Icon = IllustrationId
type Box = {icon?: Icon; title: string; body: string}
/** decision-triangle 의 담당자 칸: 이름 · 직함 · 맡은 일 · 근거 경력 */
type Person = {icon: Icon; name: string; role: string; duty: string; basis?: string}
export type SectionData =
  | {kind: 'step-flow'; steps: {icon: Icon; title: string; body: string}[]}
  | {kind: 'asis-tobe'; rows: {icon: Icon; label: string; asis: string; tobe: string}[]}
  | {kind: 'numbered-rows'; rows: {icon: Icon; title: string; points: string[]}[]}
  | {kind: 'icon-cards'; cards: {icon: Icon; title: string; body: string}[]}
  | {kind: 'big-metrics'; metrics: {icon: Icon; value: string; unit: string; label: string}[]}
  | {kind: 'swimlane'; lanes: {actor: string; icon: Icon; steps: string[]}[]}
  | {kind: 'hub-orbit'; center: {icon: Icon; title: string}; nodes: {icon: Icon; title: string; body: string}[]}
  | {kind: 'cascade'; levels: {icon: Icon; title: string; body: string}[]}
  | {kind: 'dual-track'; months: string[]; tracks: {label: string; bars: {start: number; end: number; label: string}[]}[]; milestones: {at: number; label: string}[]}
  | {kind: 'table'; head: string[]; rows: string[][]; icons?: Icon[]}
  | {kind: 'table-dark'; head: string[]; rows: string[][]}
  | {kind: 'table-rowhead'; rows: {label: string; icon?: Icon; cells: string[]}[]; head?: string[]}
  | {kind: 'table-compare'; head: string[]; rows: string[][]; pick: number; pickLabel?: string}
  | {kind: 'table-matrix'; head: string[]; rows: {label: string; marks: ('full' | 'half' | 'none')[]}[]; legend?: string}
  | {kind: 'table-grouped'; head: string[]; groups: {label: string; rows: string[][]}[]}
  | {kind: 'fan-out'; source: {icon?: Icon; title: string; body: string}; branches: {icon?: Icon; title: string; body: string; highlight?: boolean}[]; note?: {icon?: Icon; title: string; body: string}}
  | {kind: 'convert-flow'; source: Box; rule: Box; result: Box; exception: Box}
  /** start·end 는 착수부터 지난 개월 수(0 = 착수, 2.9 = 2.9개월 지점). after 칸은 months.length ~ +1. 글자의 \n 은 줄바꿈 */
  | {kind: 'gantt-results'; labelHead: string; resultHead: string; months: string[]; after?: string; hold?: {start: number; end: number; label: string}
    rows: {label: string; start: number; end: number; text: string; result: string; tone?: 'key' | 'extra'}[]}
  | {kind: 'decision-triangle'; top: {icon: Icon; title: string; body: string}; left: Person; right: Person; message: string; link: string}
  | {kind: 'decider-card'; icon: Icon; title: string; body: string}
  | ({kind: 'role-card'} & Person)
  /** photo 가 있으면 아이콘 대신 인물 사진. lead: 가장 중요한 사람(맡을 일 칸이 진해진다). 한 명이면 항상 진하다 */
  | {kind: 'profile-cards'; basisLabel: string; dutyLabel: string; people: {icon?: Icon; photo?: string; role: string; name: string; tags?: string[]; basis?: string; duty: string; lead?: boolean}[]}
  | {kind: 'story-wave'; items: Box[]}
  | {kind: 'relay-rows'; leftHead: string; rightHead: string; rows: {icon: Icon; from: string; who: string; to: string}[]}
  | {kind: 'icon-rows'; head?: string; rows: Box[]}
  | {kind: 'gantt-phases'; months: string[]; focus?: number; focusLabel?: string; rows: {label: string; start: number; end: number; bar: string; note?: string; highlight?: boolean}[]; footer?: {label: string; text: string}}
  | {kind: 'vertical-steps'; steps: Box[]}
  | {kind: 'index-cards'; cards: {code: string; tag: string; title: string; icon?: Icon}[]; current?: number}
  | {kind: 'step-chips'; steps: Box[]}
  | {kind: 'reason-columns'; columns: Box[]; effects: {title: string; items: string[]}}
  | {kind: 'match-check'; left: {title: string; items: string[]}; right: {title: string; items: string[]}; result: Box}
  | {kind: 'line-trend'; labels: string[]; series: {name: string; values: (number | null)[]; dashed?: boolean}[]; target?: {value: number; label: string}; unit?: string; callout?: string}
  | {kind: 'ribbon-process'; steps: {icon: Icon; title: string}[]}
  /** glyph: 평면 아이콘 이름 (presentation/icons/phosphor-glyphs.ts) */
  | {kind: 'phase-arrows'; steps: {glyph: string; label: string; title: string; body: string}[]}
  | {kind: 'phase-band'; steps: {label: string; title: string}[]}
  | {kind: 'ribbon-vertical'; steps: {icon: Icon; title: string; body?: string}[]}
  | {kind: 'arrow-stack'; steps: {icon: Icon; title: string; body?: string}[]}
  | {kind: 'ribbon-steps'; steps: Box[]}
  | {kind: 'loop-band'; steps: {title: string; group?: string; items?: string[]}[]; center?: {icon: Icon; title: string; body?: string}}
  | {kind: 'hub-base'; title: string; chips: {icon: Icon; title: string}[]}
  | {kind: 'layer-architecture'; actors: {icon: Icon; title: string}[]; channels: string[]; domains: {title: string; items: string[]}[]; services?: {label: string; items: string[]}; base: {label: string; items: {icon: Icon; title: string}[]}; side?: {title: string; items: {icon: Icon; title: string}[]}}
  | {kind: 'issue-goal'; left: string; right: string; rows: {issue: string; goal: string}[]}
  | {kind: 'needs-split'; left: {icon: Icon; title: string; items: string[]}; right: {icon: Icon; title: string; items: string[]}; summary?: string}
  | {kind: 'branch-columns'; heading: string; groups: {icon?: Icon; title: string; items: string[]}[]}
  | {kind: 'step-header-cards'; steps: {label?: string; title: string; subtitle: string; points: string[]}[]}
  | {kind: 'measure-cards'; cards: {tag: string; title: string; body: string; icon: Icon}[]}
  | {kind: 'table-dense'; corner?: string; head: string[]; rows: {label: string; cells: string[]}[]; total?: {label: string; cells: string[]}}
  | {kind: 'cycle-ring'; center: string; steps: {icon: Icon; title: string; body: string}[]}
  | {kind: 'value-circles'; label?: string; circles: {title: string; sub: string}[]; text?: string}
  | {kind: 'photo-cards'; cards: {photo: string; title: string; body: string}[]}
  /** note: 블록 안 짧은 글(산출물·다음 단계 조건). 없으면 블록 안에 단계 이름을 다시 쓴다 */
  | {kind: 'stair-blocks'; noteLabel?: string; steps: {title: string; lines: string[]; icon: Icon; note?: string}[]}
  | {kind: 'coverage-bars'; title: string; subtitle?: string; legend: string[]; rows: {label: string; code?: string; parts: number[]}[]}
  | {kind: 'swot'; center?: string; cells: {letter: string; title: string; items: string[]}[]}
  | {kind: 'nested-scope'; rings: {label: string; name: string; value: string}[]; notes: {title: string; body: string}[]}
  | {kind: 'venn'; circles: {icon: Icon; title: string; body: string}[]; result: string}
  | {kind: 'st-tabs'; items: string[]; current?: number}
  | {kind: 'condition-pills'; items: {icon: Icon; text: string; strong?: string; highlight?: boolean}[]; vertical?: boolean}
  | {kind: 'evidence-tags'; top?: {from: string; to: string; label?: string}; result: {icon: Icon; title: string}; tags: {icon: Icon; title: string}[]}
  | {kind: 'timeline-rows'; scale?: string[]; cols?: number; rows: {label: string; bars: {start: number; end: number; text: string; style?: 'dark' | 'main' | 'soft' | 'dash'}[]}[]; marker?: {at: number; text: string}; note?: string}
  | {kind: 'hero-number'; icon?: Icon; value: string; unit?: string; label: string; text: string; highlight?: string; points?: string[]}
  | {kind: 'photo-split'; photo: string; side?: 'left' | 'right'; label?: string; title: string; text?: string; points: {icon?: Icon; title: string; body: string}[]}
  | {kind: 'stack-layers'; layers: {label: string; text: string}[]; top?: string}
  | {kind: 'reason-split'; columns: Box[]; effects: {title: string; items: string[]}}
  | {kind: 'icon-feature'; cards: {icon: Icon; title: string; body: string}[]; feature?: number}
  | {kind: 'circle-flow'; steps: {icon: Icon; title: string; body: string}[]}
  | {kind: 'numbered-list'; items: string[]}
  | {kind: 'venn-overlap'; circles: {icon?: Icon; title: string; body?: string}[]; core?: string; result?: string; highlight?: string}
  | {kind: 'formula-cards'; items: {icon: Icon; title: string; body?: string}[]; result: {icon?: Icon; title: string; body?: string}}
  | {kind: 'closing-number'; value: string; unit?: string; label: string; text: string; highlight?: string}
  | {kind: 'closing-next'; label?: string; text: string; to?: string}
  | {kind: 'closing-keywords'; label: string; keywords: string[]; text: string; highlight?: string}
  | {kind: 'closing-standard'; label: string; text: string; highlight?: string}
  | {kind: 'kpi-tiles'; lead: {icon: Icon; title: string; body: string}; tiles: {value: string; unit?: string; label: string; delta?: string}[]}
  /** 숫자가 아닌 문장 목표. head: 제목 자리(left 기본 = 낮은 전폭 띠, top = 좁은 칸·긴 문장) */
  | {kind: 'kpi-text'; title: string; head?: 'left' | 'top'; items: {icon?: Icon; tag?: string; label: string; value: string; highlight?: string; note?: string}[]}
  /** 과제 한 개짜리 카드. 1~4개를 나란히 놓아 쓴다. 색은 tone 또는 color, 입체 아이콘 색 묶음은 iconSet. glyph 는 phosphorGlyphs 이름. 글자의 \n 은 줄바꿈 */
  | {kind: 'scene-card'; no?: string; tag?: string; title: string; asis?: string; icon: Icon; sub?: Icon; steps: {glyph?: string; text: string}[]; body?: string; result?: string; tone?: 'primary' | 'accent' | 'secondary'; color?: string; iconSet?: 'orange' | 'teal' | 'lavender' | 'navy'}
  | {kind: 'quadrant'; xAxis: [string, string]; yAxis: [string, string]; points: {label: string; x: number; y: number; size?: number; us?: boolean}[]; notes?: {title: string; body: string}[]}
  | {kind: 'donuts'; items: {value: number; label: string; note: string}[]}
  | {kind: 'org-chart'; top: {icon: Icon; role: string; name: string}; sides?: {role: string; name: string}[]; teams: {name: string; members: string[]}[]}
  | {kind: 'tier-cards'; tiers: {name: string; value: string; unit?: string; note: string; features: string[]; pick?: boolean}[]; pickLabel?: string}
  | {kind: 'bar-growth'; labels: string[]; values: number[]; unit: string; callout: string; stats: {value: string; label: string}[]}
  | {kind: 'keyword-compare'; left: string; right: string; rows: {before: string; keyword: string; after: string}[]; summary?: string}
  | {kind: 'qa-list'; items: {q: string; a: string}[]}
  | {kind: 'stairs'; steps: {when: string; title: string; items: string[]}[]}
  | {kind: 'risk-response'; rows: {risk: string; level: '상' | '중' | '하'; response: string}[]}
  | {kind: 'center-quad'; center: {icon: Icon; title: string}; cards: {icon: Icon; title: string; body: string}[]}
  | {kind: 'raci'; roles: string[]; tasks: {name: string; marks: ('R' | 'A' | 'C' | 'I' | '')[]}[]}
  | {kind: 'insight-panel'; icon: Icon; title: string; labels: string[]; actual: number[]; plan: number[]; callout: string; items: {title: string; body: string}[]}
  | {kind: 'takeaway-band'; icon: Icon; label: string; text: string; highlight?: string}
  | {kind: 'closing-soft'; icon: Icon; label: string; text: string}
  | {kind: 'closing-effects'; label: string; effects: {icon: Icon; title: string; body: string}[]}
  | {kind: 'closing-quote'; text: string; highlight?: string; source?: string}
  | {kind: 'closing-check'; text: string; highlight?: string}
  | {kind: 'closing-split'; left: {label: string; text: string}; right: {label: string; text: string}}
  | {kind: 'closing-formula'; items: string[]; result: string}
  | {kind: 'closing-arrow'; icon: Icon; label: string; text: string; highlight?: string}
  | {kind: 'closing-stats'; label: string; stats: {value: string; label: string}[]; text: string}

/** 부품이 들어가는 자리 — 제목 / 본문 / 하단 결론 */
export type PartSlot = 'title' | 'body' | 'closing'

export interface SectionEntry {
  id: SectionData['kind']; name: string; shape: SectionShape
  /** 들어가는 자리 */
  slot: Exclude<PartSlot, 'title'>
  /** 좌우 2단의 반쪽 칸(약 450px)에도 들어가는가 */
  fitsHalf: boolean
  /** 언제 쓰는가 */
  purpose: string
  /** 칸 수 범위 — 넘치면 글자를 줄이지 말고 장을 나눈다 */
  slots: string
  /** 칸별 글자 한도 */
  limits: string
  /** 팀장님 레이아웃 초안에서 이 모양으로 옮길 수 있는 블록 */
  fromDraft: string
  /** 참고한 JDC 완성본 장면 */
  reference: string
  /** 섹션 영역 높이(px, 1040 폭 기준) */
  height: number
  sample: SectionData
}

export const sectionCatalog: SectionEntry[] = [
  {id: 'step-flow', slot: 'body', fitsHalf: false, name: '곡선 단계 흐름', shape: '흐름·단계', purpose: '순서가 있는 3~5단계 수행 절차', slots: '단계 3~5', limits: '제목 12자 · 설명 40자', fromDraft: 'ST-02 4단계 카드, ST-12 위→아래 흐름', reference: '2코스 「제도가 화면이 되기까지」 곡선 4단계', height: 300,
    sample: {kind: 'step-flow', steps: [
      {icon: 'analysis-search', title: '컨설팅 결과 분석', body: '직무기반 인사관리 컨설팅 산출물을 요구사항으로 정리'},
      {icon: 'standards-book', title: '요구사항 매핑', body: '제도 항목별로 화면·기능·데이터 기준을 연결'},
      {icon: 'system-settings', title: '설계 반영', body: '화면 설계서와 업무 규칙에 제도 기준을 반영'},
      {icon: 'quality-matte', title: '구현 검증', body: '테스트 시나리오로 제도 의도와 일치 여부 확인'},
    ]}},
  {id: 'asis-tobe', slot: 'body', fitsHalf: false, name: '현재 → 목표 대비', shape: '비교·전후', purpose: '문제와 해결을 짝으로 보여줄 때', slots: '행 2~4', limits: '구분 8자 · 현재/목표 각 34자', fromDraft: '전략 방향 개요 「선정 이유」, ST-09 개정 전/후', reference: '시점 「끊어진 세 개의 길」 AS-IS / TO-BE', height: 300,
    sample: {kind: 'asis-tobe', rows: [
      {icon: 'data-server', label: '데이터', asis: '10여 년 인사·평가 이력이 시스템별로 흩어짐', tobe: '단절 없는 이관으로 이력 자산화'},
      {icon: 'standards-book', label: '제도', asis: '컨설팅 보고서 속에 머문 직무기반 제도', tobe: '화면과 업무 규칙으로 구현된 제도'},
      {icon: 'growth-chart', label: '성과', asis: '전략·경영평가·개인 성과가 따로 관리', tobe: '목표부터 개인까지 연결된 성과체계'},
    ]}},
  {id: 'numbered-rows', slot: 'body', fitsHalf: false, name: '번호 행 + 세부 항목', shape: '카드·목록', purpose: '세부 추진 과제 2~4개를 근거와 함께 나열', slots: '행 2~4 · 항목 1~3', limits: '제목 14자 · 항목 36자', fromDraft: 'ST-05 사용자별 변화, 전략 방향 개요의 세부추진전략', reference: '2코스 「직무관리 운영체계 정립」 01·02·03 행', height: 320,
    sample: {kind: 'numbered-rows', rows: [
      {icon: 'organization-chart', title: '직무관리 운영체계', points: ['직무분류·직무기술서·직무평가 기준 정립', '직무 단위 정원·현원 관리 기준 수립']},
      {icon: 'people-matte', title: '직무 인사제도 연계', points: ['직무 정보 기반 배치·이동 기준 적용', '경력개발(CDP)·교육 이력과 연결']},
      {icon: 'portal-dashboard', title: '업무·시스템 요구사항', points: ['제도 운영 기준을 화면 요구사항으로 전환', '부서별 업무 흐름을 포털 기능에 반영']},
    ]}},
  {id: 'icon-cards', slot: 'body', fitsHalf: false, name: '아이콘 카드 나열', shape: '카드·목록', purpose: '대등한 강점·원칙 3~5개', slots: '카드 3~5', limits: '제목 10자 · 설명 36자', fromDraft: '전략 방향 5개 개요, ST 장표 ① 블록의 대등 항목', reference: '시점 「이 길을 이미 걸고 있고」 강점 5카드', height: 280,
    sample: {kind: 'icon-cards', cards: [
      {icon: 'roadmap-route', title: '이미 걷고 있는 자', body: '현행 성과관리시스템 구축·운영 경험'},
      {icon: 'standards-book', title: '설계도를 그린 자', body: '직무기반 인사관리 컨설팅 수행 경험'},
      {icon: 'collaboration', title: '가장 많이 안내한 자', body: '공공기관 성과관리 150여 기관 구축'},
      {icon: 'operations-support', title: '끝까지 지키는 자', body: '20년 이상 유지관리 전담 조직 운영'},
    ]}},
  {id: 'big-metrics', slot: 'body', fitsHalf: false, name: '큰 숫자 강조', shape: '수치 강조', purpose: '실적·규모를 숫자로 증명', slots: '수치 2~4', limits: '숫자 5자 · 단위 4자 · 설명 18자', fromDraft: 'ST-21 수행 실적, 회사 소개', reference: '3코스 「공공기관 최다 구축」 15년간·150여 기관', height: 220,
    sample: {kind: 'big-metrics', metrics: [
      {icon: 'milestone-calendar', value: '15', unit: '년간', label: '축적된 프로젝트 경험'},
      {icon: 'organization-chart', value: '150', unit: '여 기관', label: '성과관리 프로젝트 수행'},
      {icon: 'operations-support', value: '70', unit: '여 기관', label: '성과관리시스템 운영 지원'},
    ]}},
  {id: 'swimlane', slot: 'body', fitsHalf: false, name: '역할별 처리 흐름', shape: '흐름·단계', purpose: '누가 어떤 순서로 처리하는지 (신청·승인)', slots: '역할 2~3 · 단계 2~4', limits: '역할 6자 · 단계 14자', fromDraft: 'ST-08 신청자/승인자 처리 흐름', reference: '4코스 「인사업무 통합 관리」 역할별 흐름', height: 260,
    sample: {kind: 'swimlane', lanes: [
      {actor: '직원', icon: 'people-matte', steps: ['휴가 유형 선택·제출', '잔여 일수 자동 확인', '승인 결과 알림 확인']},
      {actor: '승인자', icon: 'evaluation-review', steps: ['대기 건 한 화면 확인', '규정 기준 자동 검토', '승인·반려 처리']},
    ]}},
  {id: 'hub-orbit', slot: 'body', fitsHalf: false, name: '중심 + 주변 연결', shape: '관계·구조', purpose: '하나의 기준이 여러 업무로 이어질 때', slots: '주변 3~6', limits: '중심 10자 · 제목 10자 · 설명 24자', fromDraft: 'ST-04·ST-10 「직무 정보」 중심 구조', reference: '2코스 「보고서를 그대로 썼습니다」 ONE TEAM 중심', height: 340,
    sample: {kind: 'hub-orbit', center: {icon: 'people-matte', title: '직무 정보'}, nodes: [
      {icon: 'organization-chart', title: '배치·전보', body: '직무 요건 기준 배치 검토'},
      {icon: 'training-cap', title: '교육·경력개발', body: '직무별 필요 역량과 교육 연결'},
      {icon: 'evaluation-review', title: '평가', body: '직무 기준 성과·역량 평가'},
      {icon: 'deliverable-docs', title: '직무기술서', body: '직무 변경 시 이력 자동 관리'},
    ]}},
  {id: 'cascade', slot: 'body', fitsHalf: true, name: '계단식 계층', shape: '계층·순환', purpose: '상위 목표가 하위로 이어지는 구조', slots: '계층 3~5', limits: '제목 12자 · 설명 30자', fromDraft: 'ST-05 경영전략 → 개인성과 계층 화살표', reference: '3코스 「전략에서 개인까지」 피라미드', height: 320,
    sample: {kind: 'cascade', levels: [
      {icon: 'strategy-compass', title: '전사 전략목표', body: '경영목표와 전략과제 정의'},
      {icon: 'goal-target', title: '경영평가 지표', body: '정부경영평가 대응 지표 연결'},
      {icon: 'organization-chart', title: '부서 성과지표', body: '조직별 KPI 할당과 실적 집계'},
      {icon: 'people-matte', title: '개인 성과목표', body: '직무 기준 개인목표 수립·평가'},
    ]}},
  {id: 'dual-track', slot: 'body', fitsHalf: false, name: '병행 트랙 일정', shape: '일정', purpose: '두세 갈래 작업을 같은 기간에 병행', slots: '트랙 2~3 · 월 4~12', limits: '트랙 8자 · 막대 12자', fromDraft: 'ST-23 8개월 일정, 수행 일정표', reference: '1코스 「두 갈래 길을 나란히」 M1~M8 두 트랙', height: 260,
    sample: {kind: 'dual-track', months: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'], tracks: [
      {label: '컨설팅·제도', bars: [{start: 1, end: 2, label: '분석·설계'}, {start: 3, end: 5, label: '제도 반영'}]},
      {label: '시스템 구축', bars: [{start: 2, end: 4, label: '개발·데이터 이관'}, {start: 5, end: 7, label: '테스트·교육'}, {start: 8, end: 8, label: '오픈'}]},
    ], milestones: [{at: 3, label: '통합 착수'}, {at: 8, label: '시스템 오픈'}]}},
  {id: 'takeaway-band', slot: 'closing', fitsHalf: true, name: '진한 결론 띠', shape: '결론 띠', purpose: '장표 마지막 한 문장 (③ 블록)', slots: '1문장', limits: '라벨 8자 · 문장 60자', fromDraft: 'ST 장표 ③ 박스 (관리 산출물·고객이 얻는 효과·수행 원칙)', reference: '시점 「본 사업의 본질」 하단 띠', height: 96,
    sample: {kind: 'takeaway-band', icon: 'insight-idea', label: '고객이 얻는 효과', text: '시스템 교체가 아니라, 직무성과 중심 제도 전환의 완성입니다.', highlight: '직무성과 중심 제도 전환의 완성'}},
  {id: 'table', slot: 'body', fitsHalf: true, name: '기본 표 (아이콘)', shape: '표', purpose: '대상별·항목별로 비교하거나 기준을 정리', slots: '열 2~4 · 행 2~6', limits: '머리글 8자 · 칸 30자', fromDraft: 'ST 장표 ② 블록 대부분 (사용자별 변화, 실제 적용 예시)', reference: '2코스 「컨설팅 수행」 표 영역', height: 240,
    sample: {kind: 'table', head: ['사용자', '확인할 질문'], icons: ['strategy-compass', 'organization-chart', 'people-matte'], rows: [['경영진', '어느 지표의 이행이 지연되는가'], ['부서장', '어떤 과제에 추가 지원이 필요한가'], ['직원', '내 업무가 어느 목표에 기여하는가']]}},
  {id: 'fan-out', slot: 'body', fitsHalf: false, name: '분기 정리', shape: '관계·구조', purpose: '하나의 대상을 여러 갈래로 나눠 처리할 때', slots: '갈래 2~4 · 옆 메모 0~1', limits: '원천 제목 12자 · 갈래 제목 8자 · 설명 20자', fromDraft: 'ST-16 이관 대상 분류, ST-22 직무 통합 영향 범위', reference: '초안 ST-16 · ST-22', height: 230,
    sample: {kind: 'fan-out', source: {icon: 'data-server', title: '기존 데이터 관계도', body: '인사기준 · 평가 결과 · 증빙\n직원–평가–첨부파일 연결 확인'}, branches: [
      {icon: 'migration-transfer', title: '이관 대상', body: '새 포털에서 조회할 이력', highlight: true}, {icon: 'deliverable-docs', title: '별도 보관 대상', body: '포털 밖에 보존할 기록'}, {icon: 'doc-check-soft', title: '제외 대상', body: '이관하지 않는 기록'}],
      note: {icon: 'collaboration', title: 'JDC와 범위 합의', body: '보존 연도와 판단 근거를 함께 기록'}}},
  {id: 'convert-flow', slot: 'body', fitsHalf: true, name: '변환 흐름 + 예외', shape: '흐름·단계', purpose: '원천을 기준에 따라 바꾸고 예외는 따로 검토', slots: '원천 · 기준 · 결과 · 예외 4칸', limits: '제목 8자 · 설명 30자', fromDraft: 'ST-17 코드 변환 규칙', reference: '초안 ST-17', height: 330,
    sample: {kind: 'convert-flow', source: {icon: 'data-server', title: '원천 기록', body: '구 조직코드 · 구 직원 식별값 · 평가등급 코드'}, rule: {icon: 'system-settings', title: '변환 기준', body: '평가 시점 조직·유효기간 · 신구 식별값 대응 · 연도별 등급 의미'},
      result: {icon: 'data-check-soft', title: '새 기록', body: '올바른 직원과 당시 소속에 연결'}, exception: {icon: 'analysis-search', title: '예외 검토', body: '대응 코드 없음·후보 여럿 → 담당자 확인 후 반영'}}},
  {id: 'gantt-phases', slot: 'body', fitsHalf: false, name: '단계 간트 + 설명', shape: '일정', purpose: '단계별 기간과 그 단계의 산출·판단을 함께', slots: '단계 3~5 · 월 4~12', limits: '단계 10자 · 막대 14자 · 설명 26자', fromDraft: 'ST-23 8개월 주요 일정안', reference: '초안 ST-23', height: 290,
    sample: {kind: 'gantt-phases', months: ['1개월', '2개월', '3개월', '4개월', '5개월', '6개월', '7개월', '8개월'], focus: 3, focusLabel: '현업 검토', rows: [
      {label: '착수~2개월 차', start: 1, end: 2, bar: '컨설팅과 분석·설계 병행', note: '우선 구현할 업무와 쟁점'},
      {label: '3개월 차', start: 3, end: 3, bar: '시제품 검토', note: '현업 의견과 설계 보완 사항', highlight: true},
      {label: '4~6개월 차', start: 4, end: 6, bar: '기능 개발과 모의 이관', note: '기능별 시험 결과와 전환 소요 시간'},
      {label: '7~8개월 차', start: 7, end: 8, bar: '통합 검증·교육·개통 준비', note: '현업 검증 결과와 개통 판단 자료'}],
      footer: {label: '평가·전환 일정', text: 'JDC 평가 개시일·실적 마감일을 확인해 표시하고, 전환 일정이 겹치지 않게 조정'}}},
  {id: 'decision-triangle', slot: 'body', fitsHalf: false, name: '삼각 의사결정', shape: '관계·구조', purpose: '두 책임자가 함께 조율해 의사결정자에게 올리는 구조 (두 카드에서 올라온 선이 하나로 모여 결정자에게)', slots: '결정자 1 · 책임자 2 · 가운데 메시지 1', limits: '이름 10자 · 맡은 일 24자 · 근거 40자 · 메시지 26자', fromDraft: '36쪽 자사 강점 (로드맵 수립자 + 구축 책임자)', reference: '장표 레이아웃 36쪽', height: 368,
    sample: {kind: 'decision-triangle', top: {icon: 'award-ribbon-soft', title: '발주처 의사결정자', body: '업무 기준과 변경 범위 승인'},
      left: {icon: 'roadmap-route', name: '제도 컨설팅 책임자', role: 'PMO', duty: '제도 쟁점의 일정 영향 정리 · 의사결정 지원', basis: '직무중심 인사관리 추진 로드맵 수립 · 조직인력 진단 자문'},
      right: {icon: 'user-gear-soft', name: '구축 책임자', role: 'PM', duty: '전체 일정·범위·품질 책임', basis: '공공기관 인사·성과관리시스템 구축 다수 수행'},
      message: '제도 쟁점이 일정에 미치는\n영향을 대안과 함께 올립니다', link: '함께 조율'}},
  {id: 'decider-card', slot: 'body', fitsHalf: true, name: '의사결정자 카드', shape: '카드·목록', purpose: '진한 강조 카드에 결정자 한 명(아이콘 · 이름 · 결정하는 일). 관계도 맨 위나 반쪽 칸 머리에 (decision-triangle 의 위 카드)', slots: '카드 1', limits: '이름 12자 · 설명 20자', fromDraft: '삼각 의사결정 위 칸', reference: 'decision-triangle 에서 분리', height: 120,
    sample: {kind: 'decider-card', icon: 'award-ribbon-soft', title: '발주처 의사결정자', body: '업무 기준과 변경 범위 승인'}},
  {id: 'role-card', slot: 'body', fitsHalf: true, name: '책임자 카드', shape: '카드·목록', purpose: '한 사람의 직함 알약 · 맡은 일 · 근거 경력을 흰 카드 하나에. 반쪽 칸이나 관계도 양옆에 (decision-triangle 의 아래 카드)', slots: '사람 1', limits: '이름 10자 · 직함 6자 · 맡은 일 24자 · 근거 40자', fromDraft: '삼각 의사결정 아래 칸', reference: 'decision-triangle 에서 분리', height: 240,
    sample: {kind: 'role-card', icon: 'roadmap-route', name: '제도 컨설팅 책임자', role: 'PMO', duty: '제도 쟁점의 일정 영향 정리 · 의사결정 지원', basis: '직무중심 인사관리 추진 로드맵 수립 · 조직인력 진단 자문'}},
  {id: 'profile-cards', slot: 'body', fitsHalf: true, name: '담당자 카드', shape: '카드·목록', purpose: '사람마다 근거 경험(기관 태그)과 이번에 맡을 일을 한 장에. 맡을 일이 가장 먼저 읽힌다', slots: '사람 1~3 · 태그 0~5', limits: '이름 10자 · 태그 10자 · 경험 26자 · 맡을 일 24자', fromDraft: '투입 인력 · 의사결정자 카드', reference: '장표 레이아웃 담당자 칸', height: 356,
    sample: {kind: 'profile-cards', basisLabel: '근거 경험', dutyLabel: '맡을 일', people: [
      {icon: 'user-gear-soft', role: 'PM', name: '홍길동 수석', tags: ['공항 운영 기관', '에너지 공기업', '수자원 관리 기관'], basis: '인사·성과관리시스템 구축', duty: '전체 일정·범위·품질 책임', lead: true},
      {icon: 'roadmap-route', role: 'PMO', name: '성춘향 매니저', tags: ['직무중심 로드맵 수립', '조직인력 진단'], basis: '공공기관 인사제도 컨설팅', duty: '제도 쟁점 정리 · 의사결정 지원'}]}},
  {id: 'story-wave', slot: 'body', fitsHalf: false, name: '물결 이야기', shape: '흐름·단계', purpose: '하나의 값·기록이 여러 사람을 거쳐 이어지는 장면. 카드가 위아래로 엇갈리고 마지막만 강조', slots: '장면 3~5', limits: '제목 8자 · 설명 55자(3줄)', fromDraft: '10쪽 사업 완료 후 업무 장면', reference: '장표 v3 10쪽', height: 400,
    sample: {kind: 'story-wave', items: [
      {icon: 'user-star-soft', title: '직원', body: '희망 직무를 고르면 부족한 역량과 관련 교육이 보이고, 같은 경로에서 교육을 신청합니다.'},
      {icon: 'doc-check-soft', title: '부서장', body: '직원이 선택한 현재 직무를 승인하고, 직무별 역량 현황을 직무부여·평가에 활용합니다.'},
      {icon: 'analysis-search', title: '인사담당자', body: '승진·전보를 검토할 때 역량 분석과 과거 평가 결과를 포털 한 곳에서 확인합니다.'},
      {icon: 'calendar-soft', title: '근태담당자', body: '연차촉진 대상자가 자동으로 산출되고, 통보와 회신 기한을 시스템이 관리합니다.'},
      {icon: 'growth-chart', title: '성과담당자', body: '개인 실적이 연계된 부서지표에 반영되고, 득점과 추이를 연중 확인합니다.'}]}},
  {id: 'relay-rows', slot: 'body', fitsHalf: false, name: '이어달리기 줄', shape: '관계·구조', purpose: '근거 경험이 사람을 거쳐 이번 역할로 이어진다 (왼쪽 흰 칸 → 오른쪽 진하게)', slots: '줄 2~4', limits: '경험 40자(3줄) · 이름 12자(2줄) · 역할 24자', fromDraft: '13쪽 투입 인력 근거 경험 → 역할', reference: '장표 v3 13쪽', height: 356,
    sample: {kind: 'relay-rows', leftHead: '근거 경험', rightHead: '이번 사업 역할', rows: [
      {icon: 'strategy-compass', from: '전년도 직무기반 인사관리\n컨설팅 수행', who: '제도 컨설턴트', to: '컨설팅 파트 리드 ·\n직무분류·역량모델 감수'},
      {icon: 'roadmap-route', from: '직무중심 인사관리 추진 로드맵 수립 ·\n조직인력 진단 자문', who: '컨설팅 책임자', to: '컨설팅 총괄 겸 PMO'},
      {icon: 'user-gear-soft', from: '공공기관 인사·성과관리시스템\n구축 다수 수행', who: '구축 책임자', to: 'PM(프로젝트 책임자)'}]}},
  {id: 'icon-rows', slot: 'body', fitsHalf: true, name: '아이콘 줄 목록', shape: '카드·목록', purpose: '이름 + 한 줄 설명을 아이콘과 함께 나열. 수행 실적·기능·산출물 목록에 (반쪽 칸 권장)', slots: '줄 3~5', limits: '이름 20자 · 설명 28자', fromDraft: '24쪽 관련 수행 실적', reference: '장표 v3 24쪽 왼쪽 목록', height: 330,
    sample: {kind: 'icon-rows', head: '관련 수행 실적', rows: [
      {icon: 'institution-soft', title: '공항 운영 기관', body: '성과관리시스템 재구축 사업 1차·2차'},
      {icon: 'security-shield', title: '안전 관리 기관', body: '인사·성과관리시스템 고도화 및 재구축'},
      {icon: 'notepad-pen-soft', title: '기술 인증 기관', body: '인사성과관리시스템 재구축'},
      {icon: 'headset-soft', title: '중앙부처 · 지자체 · 지방공기업', body: '성과관리시스템 유지관리·유지보수'}]}},
  {id: 'gantt-results', slot: 'body', fitsHalf: false, name: '간트 + 확인 결과', shape: '일정', purpose: '글이 많은 일정표: 비워 둘 기간을 먼저 표시하고, 줄마다 할 일과 확인 결과를 함께', slots: '줄 4~7 · 월 4~12 · 비워 둘 기간 0~1', limits: '시기 8자 · 할 일 22자(2줄) · 결과 16자', fromDraft: '37쪽 8개월 주요 일정', reference: '장표 v3 37쪽', height: 366,
    sample: {kind: 'gantt-results', labelHead: '시기', resultHead: '확인 결과', months: ['1개월', '2개월', '3개월', '4개월', '5개월', '6개월', '7개월', '8개월'], after: '구축 후', hold: {start: 4.12, end: 5.57, label: '평가 기간'}, rows: [
      {label: '착수', start: 0, end: .55, text: '과업수행계획서 제출 · 착수보고회', result: '일정·산출물·보고 체계 확정'},
      {label: '초기', start: 0, end: 2.87, text: '컨설팅과 분석·설계 병행', result: '우선 구현 업무와 제도 쟁점'},
      {label: '3개월 차', start: 2, end: 2.95, text: '직무·CDP·교육\n프로토타입 현업 워크숍', result: '설계 보완 사항', tone: 'key'},
      {label: '개발 단계', start: 3, end: 6.27, text: '기능 개발 · 단위테스트 · 모의 이관', result: '결함 추세와 이관 소요 시간'},
      {label: '구축 후반', start: 5.92, end: 7.73, text: '통합테스트 ·\n사용자 교육 · 최종 전환', result: '개통 판단 자료', tone: 'key'},
      {label: '구축 후 1개월', start: 8.08, end: 9, text: '안정화 지원(추가 제안)', result: '문의·장애 조치와 운영 인계', tone: 'extra'}]}},
  {id: 'vertical-steps', slot: 'body', fitsHalf: true, name: '세로 단계', shape: '흐름·단계', purpose: '처리 순서를 위에서 아래로, 마지막 단계 강조', slots: '단계 3~6', limits: '제목 8자 · 설명 20자', fromDraft: 'ST-25 문의 처리 5단계, ST-19 집계 흐름', reference: '초안 ST-25', height: 366,
    sample: {kind: 'vertical-steps', steps: [{icon: 'operations-support', title: '문의 접수', body: '반복 문의·오류 접수'}, {icon: 'doc-search-soft', title: '원인 확인', body: '권한·소속·적용일 점검'}, {icon: 'gear-play-soft', title: '조치', body: '재현 조건·담당자·후속 일정'}, {icon: 'notepad-pen-soft', title: '안내서 반영', body: '화면 위치와 처리 순서'}, {icon: 'cap-book-soft', title: '담당자 실습', body: '대표 사례 직접 처리'}]}},
  {id: 'step-chips', slot: 'body', fitsHalf: false, name: '가로 단계 칩', shape: '흐름·단계', purpose: '짧은 단계 3~5개를 한 줄로, 마지막이 결과', slots: '단계 3~5', limits: '제목 8자 · 설명 24자', fromDraft: 'ST-02 · 11 · 13 · 14 · 24 상단 단계 (초안에 가장 많음)', reference: '초안 ST-14 「근거 조회」', height: 130,
    sample: {kind: 'step-chips', steps: [{icon: 'evaluation-review', title: '평가 항목', body: '업적평가 · 역량평가 · 다면평가'}, {icon: 'system-settings', title: '가중치 산식', body: '목표별 가중치와 달성률 산식'}, {icon: 'bar-chart-soft', title: '최종 점수', body: '원점수 · 점수 조정 이력 포함'}, {icon: 'doc-search-soft', title: '근거 조회', body: '점수 한 칸에서 산식과 근거 확인'}]}},
  {id: 'index-cards', slot: 'body', fitsHalf: false, name: '전략 번호 카드', shape: '카드·목록', purpose: '세부 전략·과제를 코드 번호와 함께 한 줄로 (목차형 미리보기)', slots: '카드 3~5', limits: '코드 6자 · 분류 10자 · 제목 30자', fromDraft: '전략 방향 개요 하단 「세부추진전략 ST-01~05」', reference: '초안 전략 방향 01 개요', height: 178,
    sample: {kind: 'index-cards', cards: [
      {code: 'ST-01', tag: '자사 강점 + 테마', title: '첫돌을 어디에 놓았는지, 우리가 가장 잘 압니다', icon: 'standards-book'},
      {code: 'ST-02', tag: '해결책 + 테마', title: '제도와 시스템 사이, 작은 틈까지 맞춥니다', icon: 'integration-puzzle'},
      {code: 'ST-03', tag: '수행 방법', title: '컨설팅과 설계를 동시에 시작해 구축 시간을 확보합니다', icon: 'milestone-calendar'},
      {code: 'ST-04', tag: '업무 전문성', title: '직무 중심 인사관리를 위한 제도와 운영체계 정립', icon: 'people-matte'},
      {code: 'ST-05', tag: '고객 가치', title: '경영평가부터 개인성과까지 하나의 성과체계로 연결', icon: 'goal-target'}]}},
  {id: 'reason-columns', slot: 'body', fitsHalf: false, name: '이유 3단', shape: '카드·목록', purpose: '현재 상황 · 선택 이유 · 기대효과를 나란히', slots: '글 2단 + 효과 3~5', limits: '단 제목 8자 · 본문 120자 · 효과 22자', fromDraft: '전략 방향 개요 5장 (전략 내용 · 선정 이유 · 기대효과)', reference: '초안 전략 방향 01~05 개요', height: 250,
    sample: {kind: 'reason-columns', columns: [
      {icon: 'strategy-compass', title: '전략 내용', body: '전년도 컨설팅에서 수립한 직무체계와 성과관리 기준을 화면, 승인 흐름, 데이터 항목으로 구현합니다. 요구사항마다 근거 문서를 연결해 설계 단계에서 확인합니다.'},
      {icon: 'insight-idea', title: '선정 이유', body: 'JDC는 컨설팅 결과를 실제 업무에 적용해야 하는 시점입니다. 제도 의도가 화면에서 달라지지 않도록 원저자가 직접 참여하는 방식이 필요합니다.'}],
      effects: {title: '기대효과', items: ['컨설팅 결과의 현업 적용', '제도 의도와 화면의 일치', '설계 변경 근거 확보', '착수 후 재해석 비용 감소']}}},
  {id: 'match-check', slot: 'body', fitsHalf: false, name: '두 화면 대조', shape: '비교·전후', purpose: '기존과 신규를 나란히 놓고 결과가 같은지 확인', slots: '양쪽 항목 2~4 · 결과 1', limits: '제목 10자 · 항목 16자 · 결과 30자', fromDraft: 'ST-20 기존 시스템과 신규 포털 대조', reference: '초안 ST-20', height: 200,
    sample: {kind: 'match-check', left: {title: '기존 시스템', items: ['연도별 평가 결과', '등급·점수', '평가자 이력']}, right: {title: '신규 포털', items: ['같은 연도 이력 조회', '변환된 등급·점수', '평가자·확정일']},
      result: {icon: 'data-check-soft', title: '불일치 조치', body: '원천 데이터 · 변환 규칙 · 적재 결과 중 원인 확인'}}},
  {id: 'line-trend', slot: 'body', fitsHalf: true, name: '추세 선 그래프', shape: '수치 강조', purpose: '실적 추이와 예측, 목표선을 함께', slots: '계열 1~3 · 점 4~8', limits: '계열명 10자 · 목표 라벨 10자', fromDraft: 'ST-15 연말 목표 도달 예측', reference: '초안 ST-15', height: 280,
    sample: {kind: 'line-trend', labels: ['1분기', '2분기', '3분기', '4분기(예측)'], unit: '%', target: {value: 100, label: '연말 목표'}, series: [
      {name: '실적', values: [72, 81, 88, null]}, {name: '현재 속도 유지', values: [null, null, 88, 94], dashed: true}, {name: '보완 조치 시', values: [null, null, 88, 101], dashed: true}], callout: '연말 목표 달성 전망'}},
  {id: 'table-dark', slot: 'body', fitsHalf: true, name: '진한 머리글 표', shape: '표', purpose: '머리글을 또렷하게, 칸 구분이 많은 표', slots: '열 2~4 · 행 2~6', limits: '머리글 8자 · 칸 30자', fromDraft: 'ST-25 사용자별 지원, 운영 인계 예시 (초안 기본 표)', reference: '초안 ST-25', height: 200,
    sample: {kind: 'table-dark', head: ['상황', '남길 자료'], rows: [['같은 문의가 반복됨', '화면 위치와 처리 순서를 담은 안내서'], ['일부 사용자만 조회가 안 됨', '권한·소속·적용일 점검 순서'], ['추가 수정이 필요함', '재현 조건과 담당자, 후속 일정']]}},
  {id: 'table-rowhead', slot: 'body', fitsHalf: true, name: '왼쪽 머리글 표', shape: '표', purpose: '항목 이름이 왼쪽에 오는 정의·기준 표', slots: '행 2~6 · 값 열 1~3', limits: '항목 8자 · 칸 30자', fromDraft: 'ST-14 평가 항목별 기준, ST-18 전환 시점', reference: '초안 ST-14', height: 216,
    sample: {kind: 'table-rowhead', head: ['항목', '설정 기준', '산출 방식'], rows: [{label: '성과평가', icon: 'goal-target', cells: ['목표별 가중치와 달성률', '가중 평균']}, {label: '역량평가', icon: 'user-star-soft', cells: ['직무 공통·직무별 역량', '척도 점수']}, {label: '다면평가', icon: 'team-soft', cells: ['평가자 구분별 반영 비율', '구분별 평균']}]}},
  {id: 'table-compare', slot: 'body', fitsHalf: false, name: '선택안 강조 비교표', shape: '표', purpose: '여러 안을 비교하고 제안안 한 열을 강조', slots: '안 2~4 · 기준 3~6', limits: '머리글 10자 · 칸 20자', fromDraft: '대안 비교, 이관 방식 비교', reference: '3코스 SFR 커버리지 비교', height: 230,
    sample: {kind: 'table-compare', head: ['비교 기준', '일괄 전환', '단계 전환', '병행 운영 후 전환'], pick: 3, pickLabel: '제안', rows: [['평가 시즌 영향', '높음', '중간', '없음'], ['데이터 검증 기간', '1주', '2주', '4주 (실데이터)'], ['현업 부담', '전환 주간 집중', '부서별 분산', '병행 입력 최소화'], ['복구 가능성', '낮음', '중간', '높음']]}},
  {id: 'table-matrix', slot: 'body', fitsHalf: false, name: '적용 매트릭스', shape: '표', purpose: '대상 × 항목 적용 여부를 기호로', slots: '행 3~8 · 열 3~6', limits: '머리글 6자 · 행 이름 10자', fromDraft: '요구사항 커버리지, 사용자별 기능 범위', reference: '3코스 「요구기능의 대부분」', height: 280,
    sample: {kind: 'table-matrix', head: ['기능', '직원', '부서장', '인사팀', '경영진'], legend: '● 전체 사용 · ◐ 조회만 · ○ 해당 없음', rows: [
      {label: '목표 등록', marks: ['full', 'full', 'half', 'none']}, {label: '실적 입력', marks: ['full', 'half', 'half', 'none']}, {label: '평가 확정', marks: ['none', 'full', 'full', 'half']}, {label: '성과 대시보드', marks: ['half', 'full', 'full', 'full']}]}},
  {id: 'table-grouped', slot: 'body', fitsHalf: false, name: '묶음 표', shape: '표', purpose: '구분별로 행을 묶어 정리 (구분 칸 병합)', slots: '구분 2~4 · 구분당 행 1~3', limits: '구분 6자 · 칸 26자', fromDraft: 'ST-21 수행 경험 활용, 의사결정 역할', reference: '초안 ST-21', height: 250,
    sample: {kind: 'table-grouped', head: ['구분', '역할', '맡는 일'], groups: [
      {label: '제안사', rows: [['컨설팅 책임자', '제도 원칙 해석과 설계 검토'], ['PM', '일정·범위 조정과 보고']]},
      {label: 'JDC', rows: [['업무 담당자', '현업 기준 확인과 시험'], ['의사결정자', '범위 변경과 개통 승인']]}]}},
  {id: 'phase-arrows', slot: 'body', fitsHalf: false, name: '단계 화살표', shape: '흐름·단계', purpose: '단계(PHASE)별 목표를 화살표 띠 하나로 — 위 색 원 속 평면 아이콘, 가운데 단계 띠, 아래 설명', slots: '단계 3~5', limits: '단계 이름 12자 · 설명 40자', fromDraft: '추진 일정·단계별 전략, 장 도입부 로드맵', reference: '참고 시안 PHASE 1~4 화살표 띠', height: 300,
    sample: {kind: 'phase-arrows', steps: [
      {glyph: 'clipboard-text', label: 'PHASE 1', title: '현황 분석', body: '인사·성과 업무와 컨설팅 결과를 한 번에 정리합니다.'},
      {glyph: 'gear-six', label: 'PHASE 2', title: '설계·구축', body: '제도 규칙을 화면과 데이터 구조로 옮깁니다.'},
      {glyph: 'users-three', label: 'PHASE 3', title: '시범 운영', body: '부서별 시범 적용으로 쓰임새를 확인합니다.'},
      {glyph: 'chart-line-up', label: 'PHASE 4', title: '확산·안정화', body: '전사 오픈 뒤 운영 인계까지 책임집니다.'},
    ]}},
  {id: 'phase-band', slot: 'body', fitsHalf: false, name: '단계 화살표 띠', shape: '흐름·단계', purpose: '단계 화살표에서 아이콘과 아래 설명을 뺀 띠만 — 그 아래 단계별 상자·표를 이어 붙이는 머리줄로', slots: '단계 3~6', limits: '단계 이름 10자', fromDraft: '단계별 산출물·기록 장표, 이관·전환 절차의 머리줄', reference: '단계 화살표의 띠 부분', height: 120,
    sample: {kind: 'phase-band', steps: [
      {label: 'PHASE 1', title: '현황 분석'},
      {label: 'PHASE 2', title: '설계·구축'},
      {label: 'PHASE 3', title: '시범 운영'},
      {label: 'PHASE 4', title: '확산·안정화'},
    ]}},
  {id: 'ribbon-process', slot: 'body', fitsHalf: false, name: '리본 프로세스', shape: '흐름·단계', purpose: '전체 업무 순서를 한 줄 리본으로 (표지형 프로세스)', slots: '단계 4~6', limits: '단계 이름 10자', fromDraft: 'ST-05·ST-12 성과관리 전체 흐름, 장 도입부 프로세스', reference: '3코스 「조직성과 관리 프로세스」 리본', height: 220,
    sample: {kind: 'ribbon-process', steps: [{icon: 'org-tree-soft', title: '성과조직·지표설정'}, {icon: 'goal-target', title: '목표·실적관리'}, {icon: 'quality-matte', title: '비계량·지시사항'}, {icon: 'bar-chart-soft', title: '평가결과 산출'}, {icon: 'portal-dashboard', title: '성과조회·환류'}]}},
  {id: 'ribbon-vertical', slot: 'body', fitsHalf: true, name: '세로 리본 프로세스', shape: '흐름·단계', purpose: '리본 프로세스를 세로로. 표·설명 장표의 왼편에 세워 전체 순서를 보여줄 때', slots: '단계 3~6 · 설명 선택', limits: '단계 이름 10자 · 설명 16자', fromDraft: 'ST-05·ST-12 성과관리 전체 흐름, 세로 단계 장표의 왼쪽 기둥', reference: '리본 프로세스 세로형', height: 520,
    sample: {kind: 'ribbon-vertical', steps: [{icon: 'org-tree-soft', title: '성과조직·지표설정'}, {icon: 'goal-target', title: '목표·실적관리'}, {icon: 'quality-matte', title: '비계량·지시사항'}, {icon: 'bar-chart-soft', title: '평가결과 산출', body: '산식·가중치 자동 적용'}, {icon: 'portal-dashboard', title: '성과조회·환류'}]}},
  {id: 'arrow-stack', slot: 'body', fitsHalf: true, name: '세로 화살 칩', shape: '흐름·단계', purpose: '짧은 단계를 아래로 이어지는 화살 칩으로. 뒤로 갈수록 색이 깊어짐', slots: '단계 3~6 · 설명 선택', limits: '단계 이름 10자 · 설명 18자', fromDraft: '성과관리·평가 절차, 장표 왼편 요약 흐름', reference: '리본 프로세스 세로형 (칩)', height: 490,
    sample: {kind: 'arrow-stack', steps: [{icon: 'org-tree-soft', title: '성과조직·지표설정', body: '조직·지표 기준 확정'}, {icon: 'goal-target', title: '목표·실적관리', body: '월별 실적 입력·점검'}, {icon: 'quality-matte', title: '비계량·지시사항'}, {icon: 'bar-chart-soft', title: '평가결과 산출'}, {icon: 'portal-dashboard', title: '성과조회·환류', body: '결과 공개와 다음 해 반영'}]}},
  {id: 'ribbon-steps', slot: 'body', fitsHalf: true, name: '세로 리본 단계', shape: '흐름·단계', purpose: '세로 단계에 리본 기둥과 원형 아이콘을 더해, 순서가 아래로 흐르게', slots: '단계 3~6', limits: '제목 8자 · 설명 20자', fromDraft: 'ST-25 문의 처리 5단계, ST-19 집계 흐름 (세로 단계가 심심할 때)', reference: '세로 단계 + 리본 프로세스', height: 380,
    sample: {kind: 'ribbon-steps', steps: [{icon: 'operations-support', title: '문의 접수', body: '반복 문의·오류 접수'}, {icon: 'doc-search-soft', title: '원인 확인', body: '권한·소속·적용일 점검'}, {icon: 'gear-play-soft', title: '조치', body: '재현 조건·담당자·후속 일정'}, {icon: 'notepad-pen-soft', title: '안내서 반영', body: '화면 위치와 처리 순서'}, {icon: 'cap-book-soft', title: '담당자 실습', body: '대표 사례 직접 처리'}]}},
  {id: 'loop-band', slot: 'body', fitsHalf: false, name: '순환 띠', shape: '계층·순환', purpose: '6~8단계가 한 바퀴 도는 전체 과정과 단계별 세부를 한 장에 (아래 기반은 「기반 띠 + 가운데 원」과 조합)', slots: '단계 6~8 (짝수) · 단계당 항목 0~3', limits: '단계 10자 · 묶음 8자 · 항목 12자', fromDraft: '성과관리 연간 주기, 데이터 처리 전 과정, 내용이 많은 사업 이해 장표', reference: '참고 시안 「데이터 전 과정 순환」', height: 400,
    sample: {kind: 'loop-band', center: {icon: 'growth-chart', title: '성과관리 연간 주기', body: '계획에서 환류까지 한 시스템에서'},
      steps: [{title: '전략·지표 설정', group: '전략', items: ['경영목표·전략과제', '성과지표 정의']}, {title: '목표 할당', group: '조직', items: ['부서 KPI 배분', '개인 목표 연결']},
        {title: '실적 입력', group: '실행', items: ['월별 실적 등록', '증빙 첨부']}, {title: '중간 점검', group: '점검', items: ['달성률 모니터링', '미달 조기 경보']},
        {title: '평가 확정', group: '평가', items: ['계량·비계량 평가', '이의 신청']}, {title: '결과 산출', group: '산출', items: ['가중치 자동 적용', '등급 산출']},
        {title: '보상 연계', group: '연계', items: ['성과급·승진 반영']}, {title: '환류·개선', group: '환류', items: ['다음 해 지표 보완', '경영 보고']}]}},
  {id: 'hub-base', slot: 'body', fitsHalf: false, name: '기반 띠 + 가운데 원', shape: '관계·구조', purpose: '도식 아래에 깔리는 공통 기반 (데이터·플랫폼), 가운데 핵심 원 양옆에 칩', slots: '칩 2~6', limits: '원 6자 · 칩 6자', fromDraft: '시스템 구성도·순환 도식 하단의 공통 데이터, 연계 기반', reference: '참고 시안 「데이터 전 과정 순환」 하단 AI 기반', height: 120,
    sample: {kind: 'hub-base', title: '통합 DB', chips: [{icon: 'org-tree-soft', title: '조직'}, {icon: 'people-matte', title: '인사'}, {icon: 'data-server', title: '평가 이력'}, {icon: 'integration-puzzle', title: 'ERP 연계'}]}},
  {id: 'layer-architecture', slot: 'body', fitsHalf: false, name: '계층 아키텍처', shape: '관계·구조', purpose: '사용자 → 채널 → 업무 영역 → 공통 → 기반까지 시스템 전체 구성을 한 장에 (내용 많은 구성도)', slots: '사용자 3~7 · 채널 2~6 · 업무 영역 3~6 (영역당 2~5) · 기반 3~8 · 옆 패널 0~1', limits: '영역 10자 · 칩 9자 · 기반 8자', fromDraft: '시스템 구성도, 목표 시스템 아키텍처, 연계 구성', reference: '참고 시안 「디지털 전환 아키텍처」 · JDC 1코스 시스템 구성도', height: 540,
    sample: {kind: 'layer-architecture',
      actors: [{icon: 'people-matte', title: '일반직원'}, {icon: 'user-star-soft', title: '부서장'}, {icon: 'evaluation-review', title: '평가자'}, {icon: 'user-gear-soft', title: '인사담당자'}, {icon: 'team-soft', title: '성과담당자'}, {icon: 'lock-shield-soft', title: '시스템관리자'}],
      channels: ['업무포털 제누리', 'SSO 통합인증', 'IAM 계정권한', '모바일 조회'],
      domains: [{title: '인사정보·직무', items: ['기본인사정보', '직무분류', '직무 정원관리', '직무기술서']}, {title: '교육·경력', items: ['교육관리', '경력개발(CDP)', '직무역량수준']}, {title: '인사평가', items: ['평가기준·실적', '평가 실시', '승진·인턴평가']},
        {title: '성과모니터링', items: ['전략 모니터링', '부서별 현황', '지시사항']}, {title: '조직성과평가', items: ['계량지표', '비계량평가', '결과 산출']}, {title: '정부경영평가', items: ['경평지표', '실적결과', '증빙 관리']}],
      services: {label: '공통 관리', items: ['메뉴관리', '권한관리', '공통코드', '조직·사용자', '운영현황']},
      base: {label: '연계 · 기반', items: [{icon: 'integration-puzzle', title: 'ERP 연계'}, {icon: 'doc-check-soft', title: '전자결재'}, {icon: 'deliverable-docs', title: '리포팅 툴'}, {icon: 'notepad-pen-soft', title: '웹 기안기'}, {icon: 'data-server', title: '통합 DB'}, {icon: 'security-shield', title: '보안·감사'}]},
      side: {title: '운영 지원', items: [{icon: 'migration-transfer', title: '데이터 이관'}, {icon: 'monitor-gear-soft', title: '모니터링'}, {icon: 'operations-support', title: '유지관리'}]}}},
  {id: 'issue-goal', slot: 'body', fitsHalf: true, name: '과제 → 목표', shape: '비교·전후', purpose: '현상 과제를 왼쪽, 바꿀 목표를 오른쪽 알약으로 짝지어', slots: '행 3~5', limits: '머리글 6자 · 각 20자', fromDraft: '현황 문제와 개선 목표, 사업 추진 배경', reference: '참고 시안 「현상의 과제와 개선 목표」', height: 300,
    sample: {kind: 'issue-goal', left: '현상 과제', right: '개선 목표', rows: [{issue: '시스템마다 흩어진 인사·평가 이력', goal: '한 포털에서 10년 이력 조회'}, {issue: '엑셀로 취합하는 부서 실적', goal: '입력과 동시에 자동 집계'}, {issue: '담당자만 아는 평가 산식', goal: '점수 옆에서 산식·근거 공개'}, {issue: '제도 변경 때마다 재개발', goal: '가중치·등급을 설정으로 변경'}]}},
  {id: 'needs-split', slot: 'body', fitsHalf: false, name: '양쪽 니즈', shape: '비교·전후', purpose: '두 주체(발주처·사용자 등)의 요구를 가운데 원을 나눠 좌우로', slots: '쪽마다 3~5 · 요약 0~1', limits: '주체 8자 · 항목 10자 · 요약 44자', fromDraft: '이해관계자 요구 분석, 사용자별 기대', reference: '참고 시안 「학생·보호자의 주요 니즈」', height: 360,
    sample: {kind: 'needs-split', left: {icon: 'organization-chart', title: '경영진 니즈', items: ['경영평가 대응', '전략 이행 점검', '의사결정 근거', '성과 공정성']}, right: {icon: 'people-matte', title: '직원 니즈', items: ['평가 근거 확인', '입력 부담 감소', '내 목표 한눈에', '이력 조회', '모바일 확인']},
      summary: '경영진은 판단 근거를, 직원은 공정성과 편의를 원합니다'}},
  {id: 'branch-columns', slot: 'body', fitsHalf: false, name: '분기형 항목도', shape: '관계·구조', purpose: '한 주제를 여러 영역으로 나누고 영역마다 세부 항목을 나란히', slots: '주제 1 · 영역 3~5(아이콘 선택) · 영역당 항목 2~4', limits: '주제 24자 · 영역명 8자 · 항목 14자', fromDraft: '구축 범위, 업무 영역별 세부 과업', reference: '참고 시안 「가지형 채널 구분」', height: 330,
    sample: {kind: 'branch-columns', heading: '성과관리시스템 구축 범위', groups: [
      {icon: 'target-soft', title: '성과 목표', items: ['기관 목표 설정', '부서별 목표 배분', '개인 목표 합의']},
      {icon: 'clipboard-star-soft', title: '평가 기준', items: ['직무별 지표 정의', '등급 기준 설정', '가중치 배분']},
      {icon: 'bar-chart-soft', title: '실적 관리', items: ['실적 입력', '증빙 자료 첨부', '달성률 집계']},
      {icon: 'calendar-soft', title: '평가 운영', items: ['평가 일정 설정', '평가자 배정', '이의 신청 처리']},
      {icon: 'growth-arrow-soft', title: '결과 활용', items: ['결과 조회', '개인별 피드백', '연도별 추이 분석']},
    ]}},
  {id: 'step-header-cards', slot: 'body', fitsHalf: false, name: 'STEP 머리 카드', shape: '흐름·단계', purpose: '3~4단계 방향을 카드로, 머리 알약 색이 단계마다 깊어짐', slots: '단계 3~4 · 단계당 2~3줄', limits: '제목 8자 · 부제 18자 · 줄 26자', fromDraft: '추진 방향 단계, 사업 추진 전략 3단', reference: '참고 시안 「집객 전략의 방향성」', height: 320,
    sample: {kind: 'step-header-cards', steps: [{title: '진단', subtitle: '현행 제도·시스템 분석', points: ['컨설팅 산출물을 요구사항으로 정리', '10년 이력 데이터 품질 점검']}, {title: '설계', subtitle: '제도를 화면과 규칙으로', points: ['평가 산식·가중치 설정 구조 설계', '현업 검토로 설계 확정']}, {title: '정착', subtitle: '개통 후 첫 평가 주기까지', points: ['평가 시즌 상주 지원', '담당자 실습과 운영 안내서']}]}},
  {id: 'measure-cards', slot: 'body', fitsHalf: false, name: '주요 시책 카드', shape: '카드·목록', purpose: '핵심 시책·과제 3~4개를 큰 제목 카드로, 아이콘은 오른쪽 아래', slots: '카드 3~4', limits: '태그 6자 · 제목 14자 · 설명 40자', fromDraft: '주요 추진 과제, 핵심 제안 요약', reference: '참고 시안 「3가지 주요 시책」', height: 330,
    sample: {kind: 'measure-cards', cards: [{tag: '과제 01', title: '흩어진 이력의 통합', body: '인사·평가·교육 이력을 하나의 포털로 옮기고 원본은 따로 보관', icon: 'migration-transfer'}, {tag: '과제 02', title: '평가 근거의 공개', body: '점수 한 칸에서 산식·가중치·증빙까지 바로 확인', icon: 'doc-search-soft'}, {tag: '과제 03', title: '제도 변경의 설정화', body: '가중치·등급 구간을 개발 없이 화면에서 변경', icon: 'gear-play-soft'}]}},
  {id: 'table-dense', slot: 'body', fitsHalf: false, name: '많은 양 표', shape: '표', purpose: '행·열이 많은 계획표 (예산·과업·일정)를 알약 머리글로 정돈', slots: '열 3~5 · 행 4~8 · 합계 0~1', limits: '머리글 8자 · 행 이름 8자 · 칸 30자', fromDraft: '과업 내역, 투입 계획, 예산 계획', reference: '참고 시안 「예산 계획」', height: 400,
    sample: {kind: 'table-dense', corner: '구분', head: ['주요 과업', '산출물', '투입 시기', '투입 인력'], rows: [
      {label: '컨설팅', cells: ['직무체계·평가기준 정립', '직무기술서, 평가 매뉴얼', '1~3개월', '3명']}, {label: '분석·설계', cells: ['업무·화면·데이터 설계', '요구사항 정의서, 화면 설계서', '1~3개월', '4명']},
      {label: '개발', cells: ['인사포털·성과관리 구현', '소스, 단위시험 결과', '3~6개월', '6명']}, {label: '데이터 이관', cells: ['10년 이력 변환·검증', '이관 계획서, 검증 결과서', '4~7개월', '2명']},
      {label: '시험·전환', cells: ['통합시험·병행 운영', '통합시험 결과서', '6~8개월', '4명']}, {label: '교육·안정화', cells: ['담당자 실습·평가 시즌 지원', '운영 안내서, 교육 결과', '7~8개월', '2명']}],
      total: {label: '합계', cells: ['6개 과업', '산출물 14종', '8개월', '21명']}}},
  {id: 'cycle-ring', slot: 'body', fitsHalf: false, name: '원 사이클 + 네 카드', shape: '계층·순환', purpose: '네 단계가 도는 개선 주기, 가운데 핵심어', slots: '단계 4', limits: '핵심어 8자 · 제목 8자 · 설명 26자', fromDraft: '품질 관리 주기(PDCA), 운영 개선 주기', reference: '참고 시안 「효과 측정과 개선 방법」', height: 380,
    sample: {kind: 'cycle-ring', center: '성과 환류', steps: [{icon: 'bar-chart-soft', title: '측정', body: '지표별 실적과 달성률을 월마다 집계'}, {icon: 'analysis-search', title: '분석', body: '미달 지표의 원인과 부서별 편차 확인'}, {icon: 'gear-play-soft', title: '개선', body: '지표·가중치를 조정하고 지원 과제 결정'}, {icon: 'growth-arrow-soft', title: '확산', body: '잘된 사례를 다음 해 목표에 반영'}]}},
  {id: 'value-circles', slot: 'body', fitsHalf: true, name: '겹친 가치 원', shape: '관계·구조', purpose: '핵심 가치·원칙 3~4개를 겹친 원으로, 아래 한 문단', slots: '원 3~4 · 문단 0~1', limits: '원 제목 12자 · 부제 8자 · 문단 90자', fromDraft: '수행 원칙, 핵심 가치, 사업 비전', reference: '참고 시안 「핵심가치」 겹친 원', height: 330,
    sample: {kind: 'value-circles', label: '수행 원칙', circles: [{title: 'Understand', sub: '제도를 이해하고'}, {title: 'Build', sub: '시스템으로 구현하며'}, {title: 'Sustain', sub: '운영까지 책임집니다'}], text: '컨설팅 원저자가 제도를 해석하고(Understand), 같은 구조를 구축한 팀이 화면으로 옮기며(Build), 첫 평가 주기까지 곁에서 운영합니다(Sustain).'}},
  {id: 'photo-cards', slot: 'body', fitsHalf: false, name: '사진 카드 흐름', shape: '카드·목록', purpose: '테마에 맞는 사진 3~4장을 가로로 긴 사진 칸에 넣고 설명 칸을 아래에', slots: '카드 3~4', limits: '제목 10자 · 설명 30자', fromDraft: '사업 이해, 추진 단계 소개, 장 도입 장표', reference: '참고 시안 「금융시장의 구조」 (사진은 가로로 긴 직사각형)', height: 300,
    sample: {kind: 'photo-cards', cards: [{photo: '/presentation/photos/jeju-batdam-day.webp', title: '돌을 고르다', body: '10년 인사·평가 이력을 확인하고 옮길 기록을 고릅니다'}, {photo: '/presentation/photos/jeju-batdam-field.webp', title: '돌을 쌓다', body: '제도 기준에 맞춰 인사포털과 성과관리를 하나로 구축합니다'}, {photo: '/presentation/photos/jeju-batdam-dusk.webp', title: '담을 지키다', body: '첫 평가 주기까지 곁에서 운영하고 다음 해에 반영합니다'}]}},
  {id: 'stair-blocks', slot: 'body', fitsHalf: false, name: '오르는 단계 블록', shape: '흐름·단계', purpose: '단계가 올라갈수록 블록이 높아지고 색이 깊어지는 로드맵, 설명은 블록 위', slots: '단계 3~5 · 단계당 1~2줄 · 블록 안 글 0~1', limits: '제목 8자 · 줄 20자 · 블록 안 글 16자', fromDraft: '학습·정착 로드맵, 단계별 확장, 단계별 완료 조건', reference: '참고 시안 「학습 로드맵」', height: 360,
    sample: {kind: 'stair-blocks', steps: [{title: '현황 이해', icon: 'doc-search-soft', lines: ['현행 제도와 화면 흐름 파악', '이관 대상 이력 확정']}, {title: '설계 확정', icon: 'notepad-pen-soft', lines: ['평가 산식·권한 설계', '현업 검토로 확정']}, {title: '구축·이관', icon: 'gear-play-soft', lines: ['포털·평가 기능 개발', '모의 이관과 검증']}, {title: '운영 정착', icon: 'growth-arrow-soft', lines: ['평가 시즌 상주 지원', '다음 해 지표 반영']}]}},
  {id: 'coverage-bars', slot: 'body', fitsHalf: true, name: '커버리지 막대', shape: '수치 강조', purpose: '항목별 비율 구성을 막대로 (충족·변경·개발 등)', slots: '행 2~5 · 구성 2~4', limits: '행 이름 14자 · 범례 6자', fromDraft: '요구사항 충족률, 이관 대상 비율', reference: '3코스 「SFR 요구사항 커버리지」', height: 340,
    sample: {kind: 'coverage-bars', title: 'SFR 요구사항 커버리지', subtitle: '제안서 상세 매트릭스 수록', legend: ['기본기능 충족', '설정 변경', '맞춤 개발'], rows: [{label: '성과관리', code: 'SFR-019~029', parts: [80, 15, 5]}, {label: '인사평가', code: 'SFR-007~013', parts: [75, 15, 10]}]}},
  {id: 'insight-panel', slot: 'body', fitsHalf: true, name: '분석 패널', shape: '수치 강조', purpose: '진한 패널에 추이 그래프와 기능 설명을 함께', slots: '그래프 1 · 항목 2~4', limits: '제목 18자 · 항목 제목 12자 · 설명 34자', fromDraft: 'ST-15 연말 목표 예측, 분석 기능 소개', reference: '3코스 「통계 분석·실적 예측 시뮬레이션」', height: 330,
    sample: {kind: 'insight-panel', icon: 'growth-arrow-soft', title: '통계 분석 · 실적 예측', labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월'], actual: [8, 18, 27, 33, 44, 48, 58, 72], plan: [12, 22, 31, 40, 49, 57, 65, 74], callout: '연말 달성 전망',
      items: [{title: '목표 대비 달성 예측', body: '지표별 실적 추이로 연말 달성률 전망, 미달 위험 조기 경보'}, {title: '평가등급 분포 시뮬레이션', body: '반영비율·등급 구간 변경 시 결과 분포를 미리 확인'}, {title: '통계 기반 의사결정', body: '평가·교육·직무 데이터 교차 분석으로 기초자료 제공'}]}},
  {id: 'swot', slot: 'body', fitsHalf: false, name: 'SWOT 4분면', shape: '관계·구조', purpose: '강점·약점·기회·위협을 네 칸에', slots: '4칸 · 칸당 2~3줄', limits: '칸 제목 10자 · 줄 22자', fromDraft: '사업 이해, 수행 환경 분석', reference: '참고 템플릿 SWOT 분석', height: 330,
    sample: {kind: 'swot', center: '수행 환경', cells: [
      {letter: 'S', title: '강점', items: ['컨설팅 원저자 직접 참여', '동일 제도 구축 경험']}, {letter: 'W', title: '약점', items: ['현업 일정과 평가 시즌 겹침', '레거시 이력 품질 편차']},
      {letter: 'O', title: '기회', items: ['직무기반 제도 전환 시점', '포털 통합 요구 증가']}, {letter: 'T', title: '위협', items: ['이관 지연 시 개통 일정 영향', '사용자 적응 기간']}]}},
  {id: 'nested-scope', slot: 'body', fitsHalf: false, name: '범위 겹원', shape: '수치 강조', purpose: '전체 → 대상 → 우선 범위를 겹친 원으로', slots: '원 3 · 설명 2~3', limits: '원 이름 8자 · 값 8자', fromDraft: '적용 대상 범위, 이관 대상 규모', reference: '참고 템플릿 TAM·SAM·SOM', height: 330,
    sample: {kind: 'nested-scope', rings: [{label: '전체', name: '전 직원', value: '1,200명'}, {label: '1차 개통', name: '평가 대상', value: '860명'}, {label: '시범', name: '시범 부서', value: '120명'}],
      notes: [{title: '전체 범위', body: '포털 조회·신청 기능은 전 직원 대상'}, {title: '1차 개통', body: '성과평가 대상자부터 평가 기능 적용'}, {title: '시범 운영', body: '3개 부서에서 먼저 써 보고 보완'}]}},
  {id: 'venn', slot: 'body', fitsHalf: false, name: '세 요소 결합', shape: '관계·구조', purpose: '세 가지가 합쳐져 하나의 결과를 만든다', slots: '원 3 · 결과 1', limits: '원 제목 8자 · 설명 20자 · 결과 30자', fromDraft: '차별화 요인 결합, 성공 방정식', reference: '참고 템플릿 핵심 성공 방정식', height: 330,
    sample: {kind: 'venn', circles: [{icon: 'standards-book', title: '제도 이해', body: '컨설팅 원저자의 해석'}, {icon: 'system-settings', title: '구축 경험', body: '같은 구조의 시스템 구축'}, {icon: 'collaboration', title: '현업 참여', body: '단계마다 담당자 검토'}], result: '처음부터 제도 그대로 동작하는 시스템'}},
  // ── PPTX 테스트(밭담 26장)에서 손으로 그려진 반복 패턴을 등록 (2026-12-18). PowerPoint 짝: presentation/pptx-parts ──
  {id: 'st-tabs', slot: 'body', fitsHalf: false, name: '세부 전략 진행 탭', shape: '흐름·단계', purpose: '같은 전략 안 ST 2~5개 중 지금 장이 어디인지', slots: '탭 2~5', limits: '코드 6자 · 이름 14자', fromDraft: 'ST-01~ST-14 장 위쪽 진행 알약', reference: 'JDC 밭담 테스트 ST 진행 알약', height: 44,
    sample: {kind: 'st-tabs', items: ['ST-01 설계 감수와 경력경로', 'ST-02 부족역량과 교육 연결', 'ST-03 3개월 차 시제품 검증', 'ST-04 역량 근거 이력'], current: 1}},
  {id: 'condition-pills', slot: 'body', fitsHalf: true, name: '조건 알약', shape: '카드·목록', purpose: '순서 없는 짧은 조건·전제·조회 정보 2~5개', slots: '알약 2~5', limits: '글 24자', fromDraft: '사업 조건 3개, 함께 조회하는 정보, 추가 제안 칩', reference: 'JDC 밭담 테스트 사업 조건', height: 64,
    sample: {kind: 'condition-pills', items: [{icon: 'milestone-calendar', text: '계약체결일로부터 8개월(240일)', strong: '8개월(240일)'}, {icon: 'standards-book', text: '전년도 직무성과 중심 컨설팅 결과 반영', strong: '컨설팅 결과 반영'}, {icon: 'portal-dashboard', text: '인사포털 + 성과관리시스템 함께 재구축', strong: '함께 재구축'}]}},
  {id: 'evidence-tags', slot: 'body', fitsHalf: true, name: '결과 + 근거 태그', shape: '관계·구조', purpose: '결과 하나가 근거 3~6개로 뒷받침됨 (선택: 위에 대응 관계)', slots: '근거 3~6', limits: '결과 14자 · 근거 8자', fromDraft: 'ST-04 역량 측정 결과 + 근거 이력 5개', reference: 'JDC 밭담 테스트 ST-04', height: 300,
    sample: {kind: 'evidence-tags', top: {from: '자사 평가·역량 데이터 모델 항목', to: 'JDC 직무요건', label: '대응'}, result: {icon: 'goal-target', title: '역량 측정 결과'}, tags: [{icon: 'milestone-calendar', title: '측정 시점'}, {icon: 'roadmap-route', title: '경력 근거 이력'}, {icon: 'award-ribbon-soft', title: '자격 근거 이력'}, {icon: 'cap-book-soft', title: '교육 근거 이력'}, {icon: 'standards-book', title: '산정 기준'}]}},
  {id: 'timeline-rows', slot: 'body', fitsHalf: false, name: '시간축 줄 비교', shape: '일정', purpose: '같은 눈금 위에 일정 줄 2~4개를 나란히 (일정 비교·구축→안정화→인계)', slots: '줄 2~4 · 막대 줄당 1~5', limits: '줄 이름 8자 · 막대 10자', fromDraft: 'ST-08 JDC 평가 일정 vs 이관·전환, ST-13 구축→안정화→인수인계', reference: 'JDC 밭담 테스트 ST-08 · ST-13', height: 230,
    sample: {kind: 'timeline-rows', scale: ['1~2월', '3월', '4월', '5월', '6월', '7월'], rows: [{label: 'JDC 평가 일정', bars: [{start: 1, end: 1, text: '개인실적 제출'}, {start: 2, end: 2, text: '1·2차 평가'}, {start: 3, end: 3, text: '결과 보정'}, {start: 4, end: 4, text: '결과 조회'}]}, {label: '이관·전환', bars: [{start: 5, end: 5, text: '최종 전환', style: 'main'}, {start: 6, end: 6, text: '병행 검증', style: 'dash'}]}], marker: {at: 5, text: '전환 시점'}, note: '예시 · 일정은 착수 시 확정'}},
  // ── 무게가 다른 파츠 · 변형 · 자주 쓰인 모양 (장표 v1 테스트 후 추가, 2026-12-21) ──
  {id: 'hero-number', slot: 'body', fitsHalf: false, name: '주인공 숫자', shape: '수치 강조', purpose: '숫자 하나가 장표의 주인공. 크게 보여 주고 옆에 뜻과 근거 2~3개', slots: '숫자 1 · 근거 0~3', limits: '숫자 5자 · 라벨 16자 · 문장 50자 · 근거 30자', fromDraft: '48시간 내 결정, 8개월 구축, 불일치 0건 같은 약속 수치', reference: '장표 v1 테스트 — 같은 밀도 반복을 깨는 쉬어 가는 장', height: 300,
    sample: {kind: 'hero-number', icon: 'milestone-calendar', value: '48', unit: '시간', label: '쟁점 결정까지', text: '제도·설계·개발 책임자가 주 1회 협의해 쟁점을 48시간 안에 정합니다', highlight: '48시간 안에', points: ['주 1회 정기 협의', '쟁점 등록부터 결정까지 기록', 'JDC 승인 후 설계에 반영']}},
  {id: 'photo-split', slot: 'body', fitsHalf: false, name: '사진 + 메시지', shape: '카드·목록', purpose: '큰 사진 한 장과 메시지·요점 2~3개를 나란히. 장 도입이나 현장감이 필요할 때', slots: '사진 1 · 요점 2~3', limits: '제목 30자 · 문장 60자 · 요점 제목 12자 · 설명 30자', fromDraft: '장 첫 장표, 사업 이해, 현장·운영 장면', reference: '장표 v1 테스트 — 사진 결합형 무게', height: 320,
    sample: {kind: 'photo-split', photo: '/presentation/photos/jeju-batdam-field.webp', label: '운영 정착', title: '개통 뒤 한 달, 담당자 곁에서 지원합니다', text: '8개월 구축 뒤 1개월 동안 실제 신청·승인 업무를 함께 처리하며 조치합니다.', points: [{icon: 'collaboration', title: '현장 지원', body: '담당자 요청마다 조치 결과를 기록'}, {icon: 'doc-check-soft', title: '조치대장', body: '요청·조치·담당자를 한 장부에'}, {icon: 'goal-target', title: '인수인계', body: '운영 매뉴얼과 함께 마무리'}]}},
  {id: 'stack-layers', slot: 'body', fitsHalf: false, name: '쌓아 올리는 층', shape: '계층·순환', purpose: '아래 기반부터 위 결과까지 층을 쌓는 큰 도식 (기반 → 결과)', slots: '층 3~5 · 맨 위 결과 0~1', limits: '층 이름 10자 · 설명 36자 · 결과 16자', fromDraft: '기반 데이터 → 기능 → 활용, 단계적 완성, 맞쌓기 테마', reference: '장표 v1 테스트 — 큰 도식형 무게', height: 320,
    sample: {kind: 'stack-layers', top: '하나로 완성된 성과관리', layers: [{label: '기록 이관', text: '10년치 인사·평가 이력을 원천과 대사해 옮깁니다'}, {label: '직무·역량 기준', text: '전년도 컨설팅 결과로 직무·역량·교육을 잇습니다'}, {label: '목표·실적 연결', text: '경영평가부터 개인평가까지 지표를 연결합니다'}, {label: '운영 정착', text: '개통 뒤 1개월 안정화로 업무에 자리 잡습니다'}]}},
  {id: 'reason-split', slot: 'body', fitsHalf: false, name: '이유 강조형', shape: '카드·목록', purpose: 'reason-columns 변형. 첫 글을 크게, 나머지 글과 기대효과는 오른쪽에 쌓는다', slots: '글 2 + 효과 3~5', limits: '단 제목 8자 · 본문 160자 · 효과 22자', fromDraft: '전략 개요 장이 여러 번 나올 때 reason-columns 와 번갈아', reference: '장표 v1 테스트 — 전략 개요 4장이 같은 3단으로 반복', height: 330,
    sample: {kind: 'reason-split', columns: [{icon: 'strategy-compass', title: '전략 내용', body: '전년도 컨설팅에서 수립한 직무체계와 성과관리 기준을 화면, 승인 흐름, 데이터 항목으로 구현합니다. 요구사항마다 근거 문서를 연결해 설계 단계에서 확인합니다.'}, {icon: 'insight-idea', title: '선정 이유', body: '제도 의도가 화면에서 달라지지 않도록 원저자가 직접 참여하는 방식이 필요합니다.'}],
      effects: {title: '기대효과', items: ['컨설팅 결과의 현업 적용', '제도 의도와 화면의 일치', '설계 변경 근거 확보']}}},
  {id: 'icon-feature', slot: 'body', fitsHalf: false, name: '대표 카드 + 목록', shape: '카드·목록', purpose: 'icon-cards 변형. 가장 중요한 하나를 큰 강조 카드로, 나머지는 옆 목록으로', slots: '카드 3~5 (대표 1)', limits: '제목 10자 · 대표 설명 60자 · 목록 설명 36자', fromDraft: '대등하지만 하나가 핵심인 항목, 강점 중 대표 강점', reference: '장표 v1 테스트 — 카드 크기가 모두 같아 단조로움', height: 300,
    sample: {kind: 'icon-feature', feature: 0, cards: [{icon: 'system-settings', title: '현행 시스템 운영사', body: 'JDC 인사평가 SaaS를 직접 구축해 지금도 운영 중이라, 데이터 구조와 운영 이력을 처음부터 압니다'}, {icon: 'standards-book', title: '컨설팅 원저자', body: '직무중심 인사관리 로드맵을 수립한 컨설턴트가 참여'}, {icon: 'growth-chart', title: '성과관리 구축', body: '공공기관 성과관리시스템 재구축 1·2차 수행'}, {icon: 'collaboration', title: '안정화 지원', body: '개통 뒤 1개월 현장 지원'}]}},
  {id: 'circle-flow', slot: 'body', fitsHalf: false, name: '원형 단계 흐름', shape: '흐름·단계', purpose: '주체나 단계가 차례로 이어지는 흐름. 큰 원 아이콘 + 굵은 화살 띠, 마지막 단계 강조', slots: '단계 3~5', limits: '제목 8자 · 설명 18자', fromDraft: '신청 → 승인 → 기록 → 조회 같은 업무 흐름', reference: '장표 v1 테스트에서 잘 뽑혀 자주 쓰인 모양', height: 210,
    sample: {kind: 'circle-flow', steps: [{icon: 'user-star-soft', title: '신청자', body: '직원이 휴가·교육 신청'}, {icon: 'user-gear-soft', title: '승인자', body: '승인 또는 반려 처리'}, {icon: 'doc-check-soft', title: '업무 기록', body: '잔여 일수·이수 이력 반영'}, {icon: 'portal-dashboard', title: '사용자 재조회', body: '권한에 따라 결과 재조회'}]}},
  {id: 'venn-overlap', slot: 'body', fitsHalf: false, name: '겹치는 세 원', shape: '관계·구조', purpose: '세 주체·요소가 겹치는 지점에서 하나로 합의된다. 가운데 겹침 + 아래 결론', slots: '원 3 · 가운데 0~1 · 결론 0~1', limits: '원 제목 8자 · 설명 16자 · 가운데 6자 · 결론 36자', fromDraft: '제도·설계·개발 협업, 세 조직의 공동 책임', reference: '장표 v1 테스트에서 자주 쓰인 모양을 다듬음', height: 380,
    sample: {kind: 'venn-overlap', core: '협의', circles: [{icon: 'standards-book', title: '제도 컨설턴트', body: '제도 의도와 기준'}, {icon: 'system-settings', title: '개발 리더', body: '구현 방식과 일정'}, {icon: 'collaboration', title: '업무 설계자', body: '화면과 업무 흐름'}], result: '쟁점은 48시간 안에 처리 방안을 정합니다', highlight: '48시간 안에'}},
  {id: 'formula-cards', slot: 'body', fitsHalf: false, name: '더하기 공식 카드', shape: '관계·구조', purpose: '요소 카드들이 더해져 하나의 결과가 된다 (closing-formula 의 본문 크기판)', slots: '요소 2~4 · 결과 1', limits: '요소 제목 8자 · 설명 20자 · 결과 18자 · 결과 설명 30자', fromDraft: '협업 구성, 성공 요인 결합', reference: '장표 v1 테스트에서 자주 쓰인 모양을 다듬음', height: 220,
    sample: {kind: 'formula-cards', items: [{icon: 'standards-book', title: '제도', body: '컨설팅 원저자의 기준'}, {icon: 'collaboration', title: '설계', body: '업무 흐름과 화면'}, {icon: 'system-settings', title: '개발', body: '현행 운영사의 구현'}], result: {icon: 'goal-target', title: '한 담을 함께 맞쌓습니다', body: '세 역할이 한 팀으로 같은 기준을 지킵니다'}}},
  {id: 'numbered-list', slot: 'body', fitsHalf: true, name: '번호 목록', shape: '카드·목록', purpose: '순서가 있는 짧은 문장 2~5개를 번호 원과 함께 한 줄씩', slots: '줄 2~5', limits: '문장 60자', fromDraft: '조치 순서, 확인 절차, 처리 원칙', reference: '장표 v1 테스트에서 잘 뽑혀 자주 쓰인 모양', height: 220,
    sample: {kind: 'numbered-list', items: ['발견한 문제에 재현 조건과 업무 영향을 기록합니다.', '수정 후 같은 조건으로 다시 시험하고 연결된 기능도 확인합니다.', '해결하지 못한 항목은 임시 대응과 조치 기한을 정해 개통 판단 자료에 포함합니다.']}},
  {id: 'kpi-tiles', slot: 'body', fitsHalf: false, name: '핵심 수치 타일', shape: '수치 강조', purpose: '설명 한 칸 + 수치 타일 4개', slots: '타일 2~4', limits: '수치 6자 · 라벨 12자', fromDraft: '기대 효과 정량, 수행 실적', reference: '참고 템플릿 한 눈에 보는 주요 수치', height: 290,
    sample: {kind: 'kpi-tiles', lead: {icon: 'growth-chart', title: '개통 후 달라지는 숫자', body: '평가 한 주기를 기준으로 시범 부서 측정값을 전체에 적용한 예상치'},
      tiles: [{value: '70', unit: '%', label: '평가 취합 시간 단축', delta: '▼ 5일 → 1.5일'}, {value: '0', unit: '건', label: '수기 점수 재입력', delta: '전량 자동 반영'}, {value: '3', unit: '클릭', label: '근거 조회까지', delta: '▼ 기존 4화면'}, {value: '100', unit: '%', label: '평가 이력 이관', delta: '10년치'}]}},
  {id: 'kpi-text', slot: 'body', fitsHalf: false, name: '문장형 지표 카드', shape: '수치 강조', purpose: '숫자가 아니라 문장으로 정한 목표 2~4개. 구분 배지 + 지표 이름 + 목표 문장', slots: '지표 2~4', limits: '지표 이름 16자 · 목표 24자 · 조건 24자 · 구분 7자', fromDraft: '전략 개요 장의 핵심 성과지표(지표·목표·구분)', reference: '제안 장표 14·20쪽 시험에서 kpi-tiles 로 담지 못한 문장형 KPI', height: 128,
    sample: {kind: 'kpi-text', title: '핵심\n성과지표', items: [{icon: 'hourglass-soft', tag: '제안 목표', label: '실적 취합 소요 기간', value: '현행 기준선 대비 단축', highlight: '단축'}, {icon: 'gear-play-soft', tag: '요구사항 기준', label: '검색 응답시간', value: '3초 이내 응답률 90% 이상', highlight: '90% 이상'}, {icon: 'clipboard-star-soft', tag: '제안 목표', label: '미달 위험 지표 점검', value: '점검 주기마다 조치 기록', highlight: '조치 기록'}]}},
  {id: 'scene-card', slot: 'body', fitsHalf: true, name: '입체 장면 카드', shape: '카드·목록', purpose: '개선 과제 하나를 입체 장면 + 단계 + 설명으로. 1~4개를 나란히 놓고 색·아이콘만 바꿔 쓴다', slots: '카드 1 · 아이콘 1~2 · 단계 2~3 · 효과 0~1', limits: '제목 14자 · 구분 14자 · 단계 6자×2줄 · 설명 20자×2줄 · 효과 14자', fromDraft: '인사포털 중점개선처럼 기존 방식 → 온라인 절차로 바뀌는 과제', reference: '4코스 인사포털 중점개선 장표의 한 갈래', height: 300,
    sample: {kind: 'scene-card', no: '02', tag: '온라인 신청·발급 지원', title: '증명서 신청·발급 온라인화', asis: '이메일 신청·수작업 발급', icon: 'doc-check-soft', sub: 'award-ribbon-soft', steps: [{glyph: 'pen-nib', text: '온라인\n신청'}, {glyph: 'check-circle', text: '신청내용\n확인'}, {glyph: 'files', text: '리포트\n출력'}], body: '직원은 온라인으로 신청하고\n담당자는 확인 후 리포트로 발급'}},
  {id: 'quadrant', slot: 'body', fitsHalf: false, name: '포지션 매트릭스', shape: '관계·구조', purpose: '두 기준으로 대안·경쟁의 위치를 표시', slots: '점 3~6 · 설명 0~3', limits: '점 이름 10자 · 축 이름 8자', fromDraft: '대안 비교, 구축 방식 선택', reference: '참고 템플릿 경쟁 포지션', height: 340,
    sample: {kind: 'quadrant', xAxis: ['제도 반영 낮음', '제도 반영 높음'], yAxis: ['구축 위험 높음', '구축 위험 낮음'], points: [{label: '패키지 도입', x: 28, y: 64}, {label: '전면 신규 개발', x: 70, y: 26}, {label: '기존 시스템 보수', x: 22, y: 30}, {label: '제안 방식', x: 78, y: 76, size: 1.5, us: true}],
      notes: [{title: '제안 방식', body: '검증된 구조 위에 제도만 반영해 위험을 낮춤'}, {title: '전면 신규 개발', body: '반영도는 높지만 일정·품질 위험이 큼'}]}},
  {id: 'donuts', slot: 'body', fitsHalf: true, name: '비율 도넛', shape: '수치 강조', purpose: '비율 2~3개를 도넛으로', slots: '도넛 2~3', limits: '라벨 10자 · 설명 24자', fromDraft: '요구사항 충족 비율, 재사용률', reference: '참고 템플릿 비중 그래프', height: 250,
    sample: {kind: 'donuts', items: [{value: 80, label: '기본 기능 충족', note: '설정만으로 바로 쓰는 요구사항'}, {value: 15, label: '설정 변경', note: '화면·규칙 설정으로 대응'}, {value: 5, label: '맞춤 개발', note: 'JDC 고유 제도 반영'}]}},
  {id: 'org-chart', slot: 'body', fitsHalf: false, name: '수행 조직도', shape: '계층·순환', purpose: 'PM 아래 팀과 인력 구성', slots: '보조 0~2 · 팀 2~5 · 팀원 2~4', limits: '팀 이름 8자 · 인력 14자', fromDraft: '수행 조직, 투입 인력', reference: '참고 템플릿 인력 구성도', height: 340,
    sample: {kind: 'org-chart', top: {icon: 'people-matte', role: '사업 책임 (PM)', name: '사업 총괄 · 일정·범위'}, sides: [{role: 'JDC 협의체', name: '의사결정 · 승인'}, {role: '품질 보증 (QA)', name: '단계별 산출물 검토'}],
      teams: [{name: '컨설팅', members: ['제도 설계 책임', '직무 분석']}, {name: '분석·설계', members: ['업무 분석', '화면 설계', 'DB 설계']}, {name: '개발', members: ['포털 개발', '평가 개발', '연계 개발']}, {name: '이관·운영', members: ['데이터 이관', '교육·안정화']}]}},
  {id: 'tier-cards', slot: 'body', fitsHalf: false, name: '단계형 옵션 카드', shape: '카드·목록', purpose: '지원 범위·옵션을 등급으로, 제안안 강조', slots: '옵션 2~4', limits: '이름 8자 · 기능 18자', fromDraft: '운영 지원 범위, 추가 제안', reference: '참고 템플릿 패키지 구성', height: 340,
    sample: {kind: 'tier-cards', pickLabel: '제안', tiers: [{name: '기본 지원', value: '3', unit: '개월', note: '개통 후 하자 보수', features: ['오류 조치', '월 1회 점검']},
      {name: '안정화 지원', value: '6', unit: '개월', note: '첫 평가 주기까지 상주', features: ['평가 시즌 상주', '담당자 실습', '운영 안내서'], pick: true}, {name: '확장 지원', value: '12', unit: '개월', note: '연간 운영 전담', features: ['기능 개선 반영', '분기 보고', '추가 교육']}]}},
  {id: 'bar-growth', slot: 'body', fitsHalf: false, name: '성장 막대 + 수치', shape: '수치 강조', purpose: '늘어나는 추세를 막대와 화살표로', slots: '막대 4~7 · 수치 2', limits: '라벨 6자 · 말풍선 12자', fromDraft: '수행 실적 추이, 사용자 증가', reference: '참고 템플릿 연속 데이터 그래프', height: 300,
    sample: {kind: 'bar-growth', labels: ['2021', '2022', '2023', '2024', '2025'], values: [18, 26, 34, 47, 62], unit: '건', callout: '5년간 3.4배',
      stats: [{value: '150+', label: '공공기관 성과관리 구축'}, {value: '62건', label: '2025년 수행 프로젝트'}]}},
  {id: 'keyword-compare', slot: 'body', fitsHalf: false, name: '키워드 대비', shape: '비교·전후', purpose: '전·후 사이에 바뀌는 핵심어를 가운데', slots: '행 3~5 · 요약 0~1', limits: '좌우 24자 · 키워드 8자', fromDraft: '개선 방향, 제도 반영 전후', reference: '참고 템플릿 2가지 비교 레이아웃', height: 300,
    sample: {kind: 'keyword-compare', left: '지금', right: '개통 후', summary: '세 가지 변화가 모두 「한 화면에서 근거까지」로 모입니다',
      rows: [{before: '부서마다 엑셀로 점수 취합', keyword: '자동 집계', after: '입력과 동시에 평가표 반영'}, {before: '산식은 담당자만 알고 있음', keyword: '근거 공개', after: '점수 옆에서 산식·근거 조회'}, {before: '연도별 이력이 흩어져 있음', keyword: '이력 통합', after: '10년 이력을 한 포털에서'}]}},
  {id: 'qa-list', slot: 'body', fitsHalf: true, name: '질문과 답', shape: '카드·목록', purpose: '예상 질문에 바로 답하기', slots: '질문 2~4', limits: '질문 30자 · 답 50자', fromDraft: '평가위원 예상 질의, 우려 해소', reference: '참고 템플릿 QA형 소개', height: 380,
    sample: {kind: 'qa-list', items: [{q: '평가 시즌과 개통이 겹치면 어떻게 하나요?', a: '병행 운영 기간을 두고 시즌이 끝난 뒤 전환합니다.'}, {q: '기존 10년 이력은 그대로 볼 수 있나요?', a: '변환 기준으로 옮기고 원본은 별도 보관합니다.'}, {q: '제도가 바뀌면 다시 개발해야 하나요?', a: '가중치·등급은 화면에서 설정으로 바꿉니다.'}]}},
  {id: 'stairs', slot: 'body', fitsHalf: false, name: '계단 로드맵', shape: '일정', purpose: '단계가 올라가며 쌓이는 로드맵', slots: '단계 3~5 · 단계당 2~3줄', limits: '시기 8자 · 제목 12자 · 줄 16자', fromDraft: '단계별 확장 계획, 중장기 로드맵', reference: '참고 템플릿 성장 로드맵', height: 340,
    sample: {kind: 'stairs', steps: [{when: '1단계 · 8개월', title: '통합 포털 개통', items: ['인사·성과 통합', '10년 이력 이관']}, {when: '2단계 · 1년차', title: '운영 안정화', items: ['평가 주기 지원', '사용자 교육']},
      {when: '3단계 · 2년차', title: '분석 고도화', items: ['달성 예측', '등급 시뮬레이션']}, {when: '4단계 · 3년차', title: '경영 의사결정', items: ['교차 분석', '경영 대시보드']}]}},
  {id: 'risk-response', slot: 'body', fitsHalf: false, name: '리스크와 대응', shape: '비교·전후', purpose: '예상 위험과 등급, 대응을 짝지어', slots: '행 3~5', limits: '리스크 24자 · 대응 30자', fromDraft: '위험 관리, 이관·일정 리스크', reference: '참고 템플릿 리스크 및 대응', height: 270,
    sample: {kind: 'risk-response', rows: [{risk: '평가 시즌과 개통 일정 충돌', level: '상', response: '병행 운영 후 시즌 종료 시점에 전환'}, {risk: '레거시 코드 불일치', level: '중', response: '변환 기준표 + 예외 검토 단계 운영'}, {risk: '현업 검토 지연', level: '하', response: '단계별 검토 일정을 착수 때 확정'}]}},
  {id: 'center-quad', slot: 'body', fitsHalf: false, name: '중심 + 네 칸', shape: '관계·구조', purpose: '한 주제를 둘러싼 네 가지 관점', slots: '칸 4', limits: '칸 제목 10자 · 설명 26자', fromDraft: '사업 환경 분석, 고려 요소 정리', reference: '참고 템플릿 사업 환경 분석', height: 300,
    sample: {kind: 'center-quad', center: {icon: 'strategy-compass', title: '사업 환경'}, cards: [{icon: 'standards-book', title: '제도 변화', body: '직무기반 인사제도 전면 시행'}, {icon: 'portal-dashboard', title: '사용 환경', body: '흩어진 포털을 하나로 통합 요구'},
      {icon: 'data-server', title: '데이터', body: '10년 이력의 품질 편차'}, {icon: 'security-shield', title: '보안·규정', body: '공공기관 보안 기준 준수'}]}},
  {id: 'raci', slot: 'body', fitsHalf: true, name: '역할 매트릭스 (RACI)', shape: '표', purpose: '업무별 누가 실행·승인·협의·공유하는지', slots: '업무 3~7 · 역할 3~5', limits: '업무 14자 · 역할 6자', fromDraft: '추진 체계와 역할, 의사결정 구조', reference: '참고 템플릿 추진 체계 및 역할', height: 300,
    sample: {kind: 'raci', roles: ['PM', '컨설팅', '개발', 'JDC'], tasks: [{name: '제도 해석·설계', marks: ['A', 'R', 'C', 'C']}, {name: '화면·기능 개발', marks: ['A', 'C', 'R', 'I']}, {name: '데이터 이관 검증', marks: ['A', 'I', 'R', 'C']}, {name: '개통 승인', marks: ['C', 'I', 'I', 'A']}]}},
  {id: 'closing-soft', slot: 'closing', fitsHalf: true, name: '연한 결론 상자', shape: '결론 띠', purpose: '반쪽 칸이나 표 아래 짧은 결론 (③ 박스)', slots: '1~2문장', limits: '라벨 10자 · 문장 70자', fromDraft: 'ST-05 ③ 「고객이 체감하는 변화」 박스', reference: '1코스 「무결점 이관」 하단 한 줄', height: 120,
    sample: {kind: 'closing-soft', icon: 'growth-chart', label: '고객이 체감하는 변화', text: '직원과 부서장은 같은 지표를 보며 목표 달성에 필요한 다음 행동을 정할 수 있습니다.'}},
  {id: 'closing-effects', slot: 'closing', fitsHalf: false, name: '효과 3칸', shape: '결론 띠', purpose: '결론을 효과 2~3개로 나눠 보여줄 때', slots: '효과 2~3', limits: '제목 10자 · 설명 26자', fromDraft: 'ST 장표 ③ 「고객이 얻는 효과」가 여러 항목일 때', reference: '1코스 「무결점 이관」 정합성·연속성·보호 3칸', height: 130,
    sample: {kind: 'closing-effects', label: '고객이 얻는 효과', effects: [
      {icon: 'data-server', title: '정합성 검증', body: '원천·목표 건수와 집계값 대사'},
      {icon: 'system-settings', title: '업무 연속성', body: '평가 시즌·실적 마감 병행 검증'},
      {icon: 'security-shield', title: '개인정보 보호', body: '최소권한·암호화 전송·로그 관리'},
    ]}},
  {id: 'closing-quote', slot: 'closing', fitsHalf: true, name: '한 문장 강조', shape: '결론 띠', purpose: '장 마지막에 메시지 한 문장만 크게', slots: '1문장', limits: '문장 50자', fromDraft: '전략 방향 개요 마지막 문장, 간지 직전 장표', reference: 'Summary 「제도를 이해하고, 시스템으로 구현하며」', height: 110,
    sample: {kind: 'closing-quote', text: '제도를 이해하고, 시스템으로 구현하며, 운영까지 책임지겠습니다.', highlight: '운영까지 책임지겠습니다', source: 'JDC 인사포털 및 성과관리시스템 재구축'}},
  {id: 'closing-check', slot: 'closing', fitsHalf: true, name: '체크 결론 띠', shape: '결론 띠', purpose: '확인된 결론을 체크와 함께 가운데 한 줄로', slots: '1문장', limits: '문장 44자', fromDraft: '분석 장표 마무리', reference: '참고 템플릿 결론 띠', height: 90,
    sample: {kind: 'closing-check', text: '세 가지 지표 모두 개통 후 한 화면에서 확인할 수 있습니다', highlight: '한 화면에서'}},
  {id: 'closing-split', slot: 'closing', fitsHalf: false, name: '두 갈래 결론', shape: '결론 띠', purpose: '발주처가 얻는 것 / 사용자가 얻는 것을 나란히', slots: '2칸', limits: '라벨 8자 · 문장 34자', fromDraft: '기대 효과 마무리', reference: '참고 템플릿 기대효과 2단', height: 110,
    sample: {kind: 'closing-split', left: {label: 'JDC가 얻는 것', text: '제도 의도 그대로 운영되는 성과관리 체계'}, right: {label: '직원이 얻는 것', text: '내 목표와 평가 근거를 한 화면에서 확인'}}},
  {id: 'closing-formula', slot: 'closing', fitsHalf: false, name: '결합 공식', shape: '결론 띠', purpose: '요소들이 합쳐져 하나의 결론', slots: '요소 2~4 · 결과 1', limits: '요소 8자 · 결과 20자', fromDraft: '차별화 요약, 전략 요약', reference: '참고 템플릿 키워드 + 결합', height: 90,
    sample: {kind: 'closing-formula', items: ['제도 이해', '구축 경험', '현업 참여'], result: '처음부터 제도대로 동작하는 시스템'}},
  {id: 'closing-arrow', slot: 'closing', fitsHalf: true, name: '화살 결론', shape: '결론 띠', purpose: '왼쪽 라벨 화살에서 오른쪽 결론 문장으로', slots: '라벨 1 · 1문장', limits: '라벨 8자 · 문장 40자', fromDraft: '고객 가치, So what', reference: '참고 템플릿 화살 띠', height: 100,
    sample: {kind: 'closing-arrow', icon: 'goal-target', label: '그래서', text: '평가 시즌에도 멈추지 않고 새 시스템으로 넘어갑니다', highlight: '멈추지 않고'}},
  {id: 'closing-stats', slot: 'closing', fitsHalf: false, name: '수치 결론 띠', shape: '결론 띠', purpose: '결론 문장 + 작은 수치 2~3개', slots: '수치 2~3 · 1문장', limits: '수치 6자 · 문장 30자', fromDraft: '기대 효과 정량 마무리', reference: '참고 템플릿 요약 및 기대효과', height: 100,
    sample: {kind: 'closing-stats', label: '기대 효과', text: '취합·재입력·조회 시간이 함께 줄어듭니다', stats: [{value: '70%', label: '취합 시간'}, {value: '0건', label: '재입력'}, {value: '3클릭', label: '근거 조회'}]}},
  {id: 'closing-number', slot: 'closing', fitsHalf: false, name: '숫자 결론 띠', shape: '결론 띠', purpose: '결론을 숫자 하나로 못 박을 때 (메인 색)', slots: '숫자 1 · 1문장', limits: '숫자 5자 · 라벨 8자 · 문장 44자', fromDraft: '약속 수치로 끝나는 장', reference: '장표 v1 테스트 — 결론 파츠 반복 줄이기', height: 100,
    sample: {kind: 'closing-number', value: '0', unit: '건', label: '점수 불일치', text: '협의 범위의 과거 점수·근거가 원천과 모두 일치하는지 대사표로 확인합니다', highlight: '모두 일치'}},
  {id: 'closing-next', slot: 'closing', fitsHalf: false, name: '다음 장 질문 띠', shape: '결론 띠', purpose: '장 끝에서 다음 장으로 넘기는 질문 (진한 바탕)', slots: '질문 1 · 다음 장 이름 0~1', limits: '질문 40자 · 장 이름 16자', fromDraft: '스토리의 「다음 장으로」 질문', reference: '장표 v1 테스트 — 결론 파츠 반복 줄이기', height: 100,
    sample: {kind: 'closing-next', text: '그렇다면 네 과제를 무엇으로 확실히 해낼 수 있을까요?', to: '02 제안 개요'}},
  {id: 'closing-keywords', slot: 'closing', fitsHalf: false, name: '키워드 결론 띠', shape: '결론 띠', purpose: '키워드 2~4개를 앞에 세우고 한 문장으로 맺기 (밝은 바탕)', slots: '키워드 2~4 · 1문장', limits: '라벨 8자 · 키워드 8자 · 문장 40자', fromDraft: '여러 요소를 묶어 말하는 결론', reference: '장표 v1 테스트 — 결론 파츠 반복 줄이기', height: 100,
    sample: {kind: 'closing-keywords', label: '세 가지 연결', keywords: ['교육', '이력', '실적'], text: '세 기록이 한 시스템에서 이어져 담당자가 바로 확인합니다', highlight: '바로 확인'}},
  {id: 'closing-standard', slot: 'closing', fitsHalf: false, name: '기준 결론 띠', shape: '결론 띠', purpose: '적용 기준·판단 기준을 한 문장으로 선언 (진한 바탕, 체크 원 + 구분선)', slots: '라벨 1 · 1문장', limits: '라벨 8자 · 문장 50자', fromDraft: '「적용 기준」 「판단 기준」으로 끝나는 장', reference: '장표 v1 테스트에서 잘 뽑혀 자주 쓰인 모양', height: 90,
    sample: {kind: 'closing-standard', label: '적용 기준', text: '핵심 업무의 시험 결과와 미해결 결함의 영향을 확인해 JDC와 개통 여부를 결정합니다.', highlight: '개통 여부를 결정'}},
]

export const partSlots: {id: PartSlot; name: string; note: string}[] = [
  {id: 'title', name: '제목 파츠', note: '챕터 라벨 · 제목 · 소제목. 덱 전체에 한 가지로 통일'},
  {id: 'body', name: '본문 구조 파츠', note: '① ② 블록에 들어가는 도식·표. 모양으로 고른다'},
  {id: 'closing', name: '하단 결론 파츠', note: '③ 블록. 장표를 한 문장으로 닫는다'},
]

export type TitleVariant = 'scenery' | 'bar' | 'eyebrow' | 'badge' | 'center' | 'side' | 'keyword' | 'tab' | 'course' | 'number' | 'chip' | 'stack'
  | 'icon' | 'crumb' | 'navtabs' | 'headmsg' | 'progress' | 'ghost' | 'ribbon'
export const titleVariants: {id: TitleVariant; name: string; note: string}[] = [
  {id: 'scenery', name: '풍경 머리형', note: '위쪽에 넓고 밝은 풍경, 「02 장 이름 | 장표 유형」 + 제목 + (선택) 소제목. 같은 장(챕터)은 같은 풍경'},
  {id: 'eyebrow', name: '영문 머리말형', note: '자간 넓은 영문 한 줄 + 강조어 그라데이션'},
  {id: 'badge', name: '번호 배지형', note: '둥근 사각 번호 + 작은 라벨 + 제목'},
  {id: 'center', name: '가운데 정렬형', note: '알약 라벨 + 가운데 제목, 표·도식이 넓은 장에'},
  {id: 'side', name: '왼쪽 블록형', note: '왼쪽 색 블록에 번호·장 이름, 오른쪽 제목'},
  {id: 'keyword', name: '형광 키워드형', note: '제목 속 핵심어에 형광펜'},
  {id: 'icon', name: '아이콘형', note: '아이콘 원 + 장 라벨 + 제목'},
  {id: 'course', name: '코스 라벨형', note: 'JDC 완성본 방식. 작은 아이콘 + 「1코스 · 챕터」 + 제목 + 영문 부제'},
  {id: 'number', name: '큰 번호형', note: '챕터 번호를 크게, 제목은 오른쪽. 장 구분이 분명'},
  {id: 'chip', name: '챕터 칩형', note: '챕터를 둥근 칩으로, 아래 핵심 메시지 한 줄'},
  {id: 'tab', name: '탭형', note: '위 탭 라벨 · 오른쪽 장표 코드, 아래 제목'},
  {id: 'bar', name: '상단 띠형', note: '얇은 진한 띠 하나로 제목 영역을 대신한다. 왼쪽 회사·사업명, 오른쪽 문서명 · 쪽 번호'},
  {id: 'stack', name: '초안 경로형', note: '왼쪽 「ST-05 · 고객 가치」, 오른쪽 「전략 01 · …」. 팀장님 레이아웃 초안과 1:1'},
  {id: 'crumb', name: '경로 내비형', note: '「Ⅱ. 제안 개요 › 2. 장 이름」 경로 + 제목 + 가는 구분선. 국내 제안서에서 가장 흔한 형식'},
  {id: 'navtabs', name: '장 탭 내비형', note: '위에 전체 장 이름을 나열하고 지금 장만 강조. 발표 중 위치가 보인다'},
  {id: 'headmsg', name: '헤드 메시지형', note: '작은 장 라벨 + 제목, 아래 연한 상자에 핵심 메시지(거버닝 메시지) 한두 줄'},
  {id: 'progress', name: '진행 점형', note: '왼쪽 장 라벨·제목, 오른쪽 「02 / 05」와 진행 점'},
  {id: 'ghost', name: '배경 큰 영문형', note: '제목 뒤에 크고 옅은 영문 단어를 깔아 표지 같은 무게감'},
  {id: 'ribbon', name: '리본 라벨형', note: '장 번호·이름을 화살표 리본에 넣고 같은 줄에 제목'},
]
