/**
 * 한 장짜리 슬라이드 템플릿 (표지 · 목차). 파츠와 달리 장 전체를 그린다.
 * 바꿀 수 있는 것: 글자(data) · 배경(bg) · 사진(photos) · 대표 아이콘(icon) · 색(theme).
 * SI에서 쓸 때는 data/bg/photos/icon/theme만 넘기면 된다.
 */
import type {IllustrationId} from '../system/illustration-assets'

export type TemplateKind = 'cover' | 'toc'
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

export interface SlideTemplateDef {
  id: string
  kind: TemplateKind
  name: string
  note: string
  bg: SlideBg
  /** 이 템플릿이 쓰는 사진 칸 수 */
  photos: number
  usesIcon: boolean
}

export const coverTemplates: SlideTemplateDef[] = [
  {id: 'cover-tiles', kind: 'cover', name: '사진 타일형', note: '왼쪽 제목, 오른쪽 사진·색 타일 모자이크', bg: 'plain', photos: 2, usesIcon: false},
  {id: 'cover-hero-icon', kind: 'cover', name: '대표 아이콘형', note: '큰 입체 아이콘을 받침 위에', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'cover-big-word', kind: 'cover', name: '큰 영문형', note: '큰 영문 단어 + 한글 제목 + 강조 알약', bg: 'dots', photos: 0, usesIcon: true},
  {id: 'cover-wave', kind: 'cover', name: '물결 라인형', note: '두 줄 제목 + 영문 줄 + 흐르는 물결', bg: 'wave', photos: 0, usesIcon: false},
  {id: 'cover-ring', kind: 'cover', name: '링 궤도형', note: '사진 원 둘레에 키워드 아이콘', bg: 'soft', photos: 1, usesIcon: true},
  {id: 'cover-icon-grid', kind: 'cover', name: '아이콘 격자형', note: '원형 격자 속 아이콘 + 아래 연락처 띠', bg: 'plain', photos: 0, usesIcon: true},
  {id: 'cover-solid', kind: 'cover', name: '진한 바탕형', note: '메인 컬러 전면 + 선 도형', bg: 'deep', photos: 0, usesIcon: false},
  {id: 'cover-icon-circle', kind: 'cover', name: '아이콘 원형', note: '오른쪽 큰 원 안 아이콘만 바꿔 주제에 맞춤 · 위아래 흐린 원 · 알약 라벨', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'cover-photo', kind: 'cover', name: '사진 배경형', note: '사진 위에 흐려지는 제목 영역', bg: 'photo', photos: 1, usesIcon: false},
]
export const tocTemplates: SlideTemplateDef[] = [
  {id: 'toc-panel', kind: 'toc', name: '떠 있는 패널형', note: '왼쪽 Contents, 오른쪽 진한 목록 패널, 아래 사진 띠', bg: 'plain', photos: 1, usesIcon: false},
  {id: 'toc-index', kind: 'toc', name: '인덱스 2단형', note: '왼쪽 진한 기둥, 오른쪽 번호 4칸', bg: 'plain', photos: 0, usesIcon: false},
  {id: 'toc-cards', kind: 'toc', name: '아이콘 카드형', note: '챕터마다 아이콘 카드', bg: 'soft', photos: 0, usesIcon: false},
  {id: 'toc-timeline', kind: 'toc', name: '세로 타임라인형', note: '왼쪽 대표 아이콘, 오른쪽 선으로 이은 목록', bg: 'soft', photos: 0, usesIcon: true},
  {id: 'toc-rows', kind: 'toc', name: '큰 번호 행형', note: '큰 번호 + 챕터 + 세부 칩', bg: 'plain', photos: 0, usesIcon: false},
]
export const slideTemplates = [...coverTemplates, ...tocTemplates]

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

export const samplePhotos = [
  'jeju-village.webp', 'jeju-sea-trail.webp', 'jeju-ridge.webp', 'jeju-coastal-walk.webp', 'jeju-evening.webp', 'jeju-sunset.webp',
].map(f => `/presentation/samples/${f}`)
