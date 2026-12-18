/**
 * 한 장짜리 슬라이드 템플릿 (표지 · 목차 · 마무리). 파츠와 달리 장 전체를 그린다.
 * 바꿀 수 있는 것: 글자(data) · 배경(bg) · 사진(photos) · 대표 아이콘(icon) · 색(theme).
 * SI에서 쓸 때는 data/bg/photos/icon/theme만 넘기면 된다.
 */
import type {IllustrationId} from '../system/illustration-assets'

export const isFeaturedIconToc = (id: string) => id === 'toc-arrow' || id === 'toc-icon-right'
export const defaultSlideIcon = (template: string): IllustrationId =>
  isFeaturedIconToc(template) ? 'growth-arrow-soft' : 'growth-chart'

export type TemplateKind = 'cover' | 'toc' | 'closing'
export type SlideBg = 'plain' | 'soft' | 'wave' | 'dots' | 'geo' | 'deep' | 'photo'
export const slideBgs: {id: SlideBg; name: string}[] = [
  {id: 'plain', name: '흰 바탕'}, {id: 'soft', name: '연한 그라데이션'}, {id: 'wave', name: '물결'},
  {id: 'dots', name: '점 무늬'}, {id: 'geo', name: '도형'}, {id: 'deep', name: '진한 색'}, {id: 'photo', name: '사진 배경'},
]

export interface CoverData {
  org: string
  eyebrow?: string
  /** 줄 단위 제목 */
  title: string[]
  /** 제목 안에서 메인 컬러로 강조할 말 */
  accent?: string
  english?: string
  subtitle?: string
  presenter?: string
  date?: string
  contacts?: string[]
  /** 링·타일 템플릿의 보조 라벨 */
  tags?: string[]
}
export interface TocItem { title: string; sub?: string[]; page?: string; icon?: IllustrationId }
export interface TocData { org: string; heading: string; desc?: string; items: TocItem[] }
/** 마지막 장(마무리 인사) */
export interface ClosingData {
  org: string
  /** 「마치며…」 같은 작은 라벨 */
  label?: string
  /** 마무리 한 줄 */
  heading?: string
  /** 우리가 가진 힘 (3개 안팎) */
  points?: string[]
  /** 줄 단위 마무리 다짐 */
  message?: string[]
  /** message 안에서 강조할 말 */
  accent?: string
  /** 아래 두 줄 슬로건 */
  quote?: string[]
  thanks: string
  thanksKo: string
  /** 감사 인사 아래 한 줄 */
  line?: string
  presenter?: string
  contacts?: string[]
}

export interface SlideTemplateDef {
  id: string
  kind: TemplateKind
  name: string
  note: string
  bg: SlideBg
  /** 이 템플릿이 쓰는 사진 칸 수 */
  photos: number
  usesIcon: boolean
  /** 목차 항목 수를 늘리고 줄일 수 있으면 [최소, 최대] */
  itemRange?: [number, number]
  /** 사진 흰 느낌(바랜 배경) 켜고 끄기를 보여 주고, 처음 값으로 쓴다 */
  wash?: boolean
  /** 처음 열 때 넣을 사진 (사진 카드형은 흐림 없는 사진이 어울림) */
  photo?: string
}

export const coverTemplates: SlideTemplateDef[] = [
  {id: 'cover-tiles', kind: 'cover', name: '사진 타일형', note: '왼쪽 제목, 오른쪽 사진·색 타일 모자이크', bg: 'plain', photos: 2, usesIcon: false},
  {id: 'cover-photo', kind: 'cover', name: '사진 배경형', note: '사진 위에 흐려지는 제목 영역', bg: 'photo', photos: 1, usesIcon: false},
  {id: 'cover-icon-circle', kind: 'cover', name: '아이콘 원형', note: '오른쪽 큰 원 안 아이콘만 바꿔 주제에 맞춤 · 위아래 흐린 원 · 알약 라벨', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'cover-split', kind: 'cover', name: '왼쪽 사진형', note: '왼쪽 사진 카드 · 오른쪽 제안 제목과 발표 정보', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-jeju-coast.webp'},
  {id: 'cover-ring', kind: 'cover', name: '링 궤도형', note: '사진 원 둘레에 키워드 아이콘', bg: 'soft', photos: 1, usesIcon: true},
  {id: 'cover-arrow', kind: 'cover', name: '상승 화살표형', note: '진한 바탕 + 막대 그래프 실루엣 + 입체 상승 화살표 · 두 줄 제목(둘째 줄 강조)', bg: 'plain', photos: 0, usesIcon: false},
  {id: 'cover-frame', kind: 'cover', name: '사선 액자형', note: '왼쪽 흰 테 사선 사진(바꿀 수 있음) · 오른쪽 진한 판에 오른쪽 정렬 제목 · 연한 알약', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-city-towers.webp', wash: false},
  {id: 'cover-diagonal', kind: 'cover', name: '사선 분할형', note: '진한 바탕 + 사선으로 자른 사진 + 포인트 사선 띠 · 사진 1 사선 칸, 2 바탕 질감', bg: 'plain', photos: 2, usesIcon: false, photo: '/presentation/samples/photo-batdam-sunset.webp'},
  {id: 'cover-stair', kind: 'cover', name: '계단 사선형', note: '진한 바탕 + 사선 사진 + 사진 경계를 따라 중간부터 내려오는 포인트 띠', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-batdam-canola.webp'},
  {id: 'cover-wave', kind: 'cover', name: '물결 라인형', note: '두 줄 제목 + 영문 줄 + 흐르는 물결', bg: 'wave', photos: 0, usesIcon: false},
  {id: 'cover-icon-grid', kind: 'cover', name: '아이콘 격자형', note: '원형 격자 속 아이콘 + 아래 연락처 띠', bg: 'plain', photos: 0, usesIcon: true},
  {id: 'cover-circle', kind: 'cover', name: '원형 패널형', note: '점 무늬 바탕 위 큰 원 패널에 제목 · 포인트 원 · ◀◀◀ 장식 · 배경은 오른쪽에서 (사진 배경도 가능)', bg: 'dots', photos: 0, usesIcon: false, photo: '/presentation/samples/photo-city-towers.webp', wash: true},
  {id: 'cover-hero-icon', kind: 'cover', name: '대표 아이콘형', note: '큰 입체 아이콘을 받침 위에', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'cover-big-word', kind: 'cover', name: '큰 영문형', note: '큰 영문 단어 + 한글 제목 + 강조 알약', bg: 'dots', photos: 0, usesIcon: true},
  {id: 'cover-solid', kind: 'cover', name: '진한 바탕형', note: '메인 컬러 전면 + 선 도형', bg: 'deep', photos: 0, usesIcon: false},
]
export const tocTemplates: SlideTemplateDef[] = [
  {id: 'toc-panel', kind: 'toc', name: '떠 있는 패널형', note: '왼쪽 Contents, 오른쪽 진한 목록 패널, 아래 사진 띠', bg: 'plain', photos: 1, usesIcon: false},
  {id: 'toc-timeline', kind: 'toc', name: '세로 타임라인형', note: '왼쪽 대표 아이콘, 오른쪽 선으로 이은 목록', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'toc-split', kind: 'toc', name: '왼쪽 사진형', note: '왼쪽 사진 카드 · 오른쪽 번호 목록 · 첫 장은 말풍선 배지로 강조', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-jeju-coast.webp'},
  {id: 'toc-arrow-v2', kind: 'toc', name: '상승 화살표형', note: '표지의 곡선 화살표와 막대를 왼쪽 아래에 배치한 목차', bg: 'plain', photos: 0, usesIcon: false},
  {id: 'toc-arrow', kind: 'toc', name: '대표 아이콘형', note: '왼쪽 아래 대표 아이콘을 선택하고 오른쪽에 목차를 3열로 배치', bg: 'plain', photos: 0, usesIcon: true},
  {id: 'toc-icon-right', kind: 'toc', name: '대표 아이콘형 (오른쪽)', note: '왼쪽에 목차를 3열로 배치하고 오른쪽 아래 대표 아이콘을 선택', bg: 'plain', photos: 0, usesIcon: true},
  {id: 'toc-index', kind: 'toc', name: '인덱스 2단형', note: '왼쪽 진한 기둥, 오른쪽 번호 4칸', bg: 'plain', photos: 0, usesIcon: false},
  {id: 'toc-stair', kind: 'toc', name: '계단 사선형', note: '오른쪽 사선 사진과 오른쪽으로 짙어지는 메인색 띠 · 설명 아래 시작 페이지', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-batdam-canola.webp'},
  {id: 'toc-arc', kind: 'toc', name: '반원 목차형', note: '왼쪽 반원 속 사진(바꿀 수 있음) 위로 메인 색 · 원호를 따라 번호 원 · 항목 3~6개', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-batdam-hills.webp', itemRange: [3, 6]},
  {id: 'toc-diagonal', kind: 'toc', name: '사선 분할형', note: '왼쪽 번호 목록 · 오른쪽 사선으로 자른 사진 + 포인트 띠', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-batdam-sunset.webp'},
  {id: 'toc-cards', kind: 'toc', name: '아이콘 카드형', note: '챕터마다 아이콘 카드', bg: 'soft', photos: 0, usesIcon: false},
  {id: 'toc-rows', kind: 'toc', name: '큰 번호 행형', note: '큰 번호 + 챕터 + 세부 칩', bg: 'plain', photos: 0, usesIcon: false},
]
export const closingTemplates: SlideTemplateDef[] = [
  {id: 'closing-split', kind: 'closing', name: '왼쪽 사진형', note: '왼쪽 사진 카드 · 오른쪽 감사 인사와 연락처', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-jeju-coast.webp'},
  {id: 'closing-arrow', kind: 'closing', name: '상승 화살표형', note: '감사 인사와 연락처 옆으로 표지의 입체 화살표가 올라가는 마무리', bg: 'plain', photos: 0, usesIcon: false},
  {id: 'closing-diagonal', kind: 'closing', name: '사선 분할형', note: '진한 바탕 + 큰 THANK YOU + 사선 사진 · 포인트 띠', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-jeju-oreum.webp'},
  {id: 'closing-stair', kind: 'closing', name: '계단 사선형', note: '진한 바탕 + 흰 Thank You + 사선 사진 · 포인트 띠', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-batdam-canola.webp'},
  {id: 'closing-thanks', kind: 'closing', name: '아이콘 중앙 정렬형', note: '가운데 큰 「감사합니다」 + 대표 아이콘 + 연락처 알약', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'closing-circle', kind: 'closing', name: '원형 패널형', note: '점 무늬 바탕 위 큰 원 패널에 THANK YOU · 포인트 원 · 배경은 오른쪽에서 (사진 배경도 가능)', bg: 'dots', photos: 0, usesIcon: false, photo: '/presentation/samples/photo-jeju-coast.webp', wash: true},
  {id: 'closing-message', kind: 'closing', name: '메시지형', note: '사진 전면 + 「마치며…」 · 세 가지 힘 · 다짐 · 슬로건', bg: 'plain', photos: 1, usesIcon: false, photo: '/presentation/samples/photo-jeju-olle.webp'},
]
export const slideTemplates = [...coverTemplates, ...tocTemplates, ...closingTemplates]

export const sampleCover: CoverData = {
  org: 'ISPARK',
  eyebrow: 'JDC 인사포털 및 성과관리시스템 재구축',
  title: ['제도가 화면이 되는', '통합 성과관리 제안'],
  accent: '통합 성과관리',
  english: 'A NEW PATH FOR A BETTER TOMORROW',
  subtitle: '컨설팅 결과를 그대로 동작하는 시스템으로 옮기는 방법을 제안합니다.',
  presenter: 'ISPARK 제안팀',
  date: '2026. 12',
  contacts: ['proposal@ispark.kr', '02-000-0000'],
  tags: ['제도', '시스템', '데이터', '운영'],
}
export const sampleToc: TocData = {
  org: 'ISPARK',
  heading: 'Contents',
  desc: '제안의 흐름을 다섯 장으로 정리했습니다.',
  items: [
    {title: '사업 이해', sub: ['추진 배경', '현황 진단'], page: '03', icon: 'analysis-search'},
    {title: '제도와 시스템 반영', sub: ['컨설팅 해석', '요구사항 매핑'], page: '09', icon: 'standards-book'},
    {title: '구축 방안', sub: ['기능 구성', '데이터 이관'], page: '17', icon: 'system-settings'},
    {title: '수행 관리', sub: ['일정', '조직·품질'], page: '28', icon: 'milestone-calendar'},
    {title: '기대 효과', sub: ['운영 인계', '성과'], page: '35', icon: 'growth-chart'},
  ],
}
export const sampleStairToc: TocData = {
  org: sampleToc.org,
  heading: sampleToc.heading,
  desc: 'JDC 성과관리시스템 재구축 범위와 추진 계획',
  items: [
    {title: '사업 이해', sub: ['추진 배경과 현황 진단'], page: '03'},
    {title: '제도 반영', sub: ['성과관리 기준의 적용'], page: '09'},
    {title: '시스템 구축', sub: ['기능 설계와 데이터 이관'], page: '17'},
    {title: '수행 관리', sub: ['추진 일정과 품질 관리'], page: '28'},
    {title: '기대 효과', sub: ['운영 인계와 개선 성과'], page: '35'},
  ],
}

/** 상승 화살표형 목차 예시 — 3열 두 줄에 맞춰 제안 내용을 여섯 장으로 구성한다. */
export const sampleArrowToc: TocData = {
  org: sampleToc.org,
  heading: sampleToc.heading,
  desc: '성과관리 제도 분석부터 시스템 구축과 운영 인계까지',
  items: [
    {title: '사업 이해', sub: ['추진 배경과 현황 진단']},
    {title: '제도 분석', sub: ['컨설팅 결과와 업무 요구사항']},
    {title: '시스템 구축', sub: ['기능 구성과 구현 방안']},
    {title: '데이터 이관', sub: ['기존 자료 이전과 이력 검증']},
    {title: '수행 관리', sub: ['추진 일정과 품질 관리']},
    {title: '운영 인계', sub: ['운영 전환과 기대 효과']},
  ],
}

/** 항목 수를 늘릴 때 이어 붙일 예시 */
export const extraTocItems: TocItem[] = [
  {title: '부록', sub: ['용어 정의', '참고 자료'], page: '41', icon: 'deliverable-docs'},
]

export const sampleClosing: ClosingData = {
  org: 'ISPARK',
  label: '마치며…',
  heading: '끊어진 길을 다시 잇고, JDC와 함께 걷겠습니다.',
  points: ['JDC를 아는 경험', '제도를 설계한 전문성', '끝까지 책임지는 실행력'],
  message: ['이 세 가지 힘으로,', 'JDC의 변화를 완성하겠습니다.'],
  accent: '세 가지 힘',
  quote: ['사람의 성장이 조직의 성과로', '조직의 성과가 JDC의 미래로'],
  thanks: 'THANK YOU',
  thanksKo: '감사합니다',
  line: '끝까지 들어 주셔서 감사합니다. 함께 만들 변화를 기대합니다.',
  presenter: 'ISPARK 제안팀',
  contacts: ['proposal@ispark.kr', '02-000-0000'],
}

/** 템플릿 예시 사진 — 사람 없는 넓은 실사 풍경(흐림 없음). 맨 앞 = JDC 제안서 표지 배경, 다음 = v5 돌담 장표 배경.
 * 2026-12-17: 사람·노트북 사진(photo-office-*)은 AI 티가 나서 뺌. 옛 jeju-*.webp는 다른 스토리가 써서 남겨 둠 */
export const samplePhotos = [
  'jeju-sunset.webp',
  'photo-batdam-sunset.webp', 'photo-batdam-dusk.webp', 'photo-batdam-coast.webp', 'photo-batdam-hills.webp', 'photo-batdam-canola.webp',
  'photo-jeju-olle.webp', 'photo-jeju-coast.webp', 'photo-jeju-oreum.webp', 'photo-city-towers.webp', 'photo-office-view.webp',
].map(f => `/presentation/samples/${f}`)
