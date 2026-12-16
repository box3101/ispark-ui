import {presentationAssetUrl} from './asset-url'
/** Stable asset IDs; labels may change without breaking stored slide specs. */
import {byKey,proposalIcons} from '../../../presentation/icons/icon-map'
const additionalConcepts=['people','quality','schedule','verified','next','converted-data','understanding','strategy','organization','staffing','risk','security','training','deliverable','stabilization','maintenance','integration','infrastructure','testing','requirements-traceability','evaluation-criteria','budget-cost','data-quality','user-experience','ai-assistant','knowledge-search','operations-handover'] as const
const baseIllustrationAssets = [
 {id:'legacy-server',label:'노후 시스템 · 이력',concept:'platform',tags:['서버','시스템','레거시','이력'],file:'legacy-server.png'},
 {id:'system-blocks',label:'제도 · 시스템 구현',concept:'mapping',tags:['제도','설계','블록','문서'],file:'system-blocks.png'},
 {id:'analytics-review',label:'성과 분석 · 검토',concept:'performance',tags:['성과','차트','분석','검토'],file:'analytics-review.png'},
 {id:'data-migration',label:'데이터 이관',concept:'data-migration',tags:['데이터','이관','통합','저장'],file:'data-migration.png'},
 {id:'workflow-design',label:'업무 · 제도 설계',concept:'workflow',tags:['업무','절차','제도','설계'],file:'workflow-design.png'},
 {id:'performance-target',label:'성과 · 목표 달성',concept:'performance',tags:['성과','목표','지표','KPI'],file:'performance-target.png'},
 ...additionalConcepts.map(id=>({id,label:byKey[id].label,concept:id,tags:byKey[id].terms,file:`${id}.png`})),
] as const
const allIllustrationAssets = [
 ...baseIllustrationAssets,
 {id:'project-lead',label:'프로젝트 책임자',concept:'organization',tags:["PM","책임자","프로젝트","총괄","관리자"],file:'project-lead.png'},
 {id:'business-design-team',label:'업무·설계팀',concept:'workflow',tags:["업무","설계","팀","요구사항","분석"],file:'business-design-team.png'},
 {id:'development-integration-team',label:'개발·연계팀',concept:'integration',tags:["개발","연계","팀","코드","DB"],file:'development-integration-team.png'},
 {id:'quality-assurance-team',label:'품질·검증팀',concept:'quality',tags:["품질","검증","QA","테스트","팀"],file:'quality-assurance-team.png'},
 {id:'cloud-service',label:'클라우드 서비스',concept:'infrastructure',tags:["클라우드","서버","서비스","인프라","SaaS"],file:'cloud-service.png'},
 {id:'api-connection',label:'API 연계',concept:'integration',tags:["API","연계","인터페이스","연결","통합"],file:'api-connection.png'},
 {id:'document-search',label:'문서 검색',concept:'understanding',tags:["문서","검색","조회","분석","탐색"],file:'document-search.png'},
 {id:'approval-workflow',label:'결재 승인',concept:'verified',tags:["결재","승인","검토","확인","완료"],file:'approval-workflow.png'},
 {id:'calendar-notice',label:'일정 안내 · 통지',concept:'schedule',tags:['일정','통지','안내'],file:'calendar-notice.webp'},
 // 무광 세트(2026-12-16) — JDC 완성본의 소재를 참고해 유리 광택 없이 새로 생성. 메타: icons/matte/generation.json
 {id:'people-matte',label:'인사·직무 (무광)',concept:'people',tags:['인사','직무','구성원','무광'],file:'people-matte.webp'},
 {id:'quality-matte',label:'품질 검증 (무광)',concept:'quality',tags:['품질','검증','보증','무광'],file:'quality-matte.webp'},
 {id:'ai-assistant-matte',label:'AI 지원 (무광)',concept:'ai-assistant',tags:['AI','인공지능','자동화','무광'],file:'ai-assistant-matte.webp'},
 {id:'strategy-compass',label:'전략 방향',concept:'strategy',tags:['전략','방향','나침반','추진'],file:'strategy-compass.webp'},
 {id:'standards-book',label:'기준 · 표준',concept:'evaluation-criteria',tags:['기준','표준','규정','매뉴얼'],file:'standards-book.webp'},
 {id:'data-server',label:'데이터 서버',concept:'infrastructure',tags:['서버','DB','데이터','인프라'],file:'data-server.webp'},
 {id:'security-shield',label:'보안 · 보호',concept:'security',tags:['보안','보호','개인정보','권한'],file:'security-shield.webp'},
 {id:'insight-idea',label:'아이디어 · 통찰',concept:'understanding',tags:['아이디어','통찰','제안','이해'],file:'insight-idea.webp'},
 {id:'milestone-calendar',label:'일정 · 마일스톤',concept:'schedule',tags:['일정','마일스톤','기한','오픈'],file:'milestone-calendar.webp'},
 {id:'goal-target',label:'목표 달성',concept:'performance',tags:['목표','달성','과녁','KPI'],file:'goal-target.webp'},
 {id:'collaboration',label:'협업 · 합의',concept:'organization',tags:['협업','합의','파트너','고객'],file:'collaboration.webp'},
 {id:'organization-chart',label:'조직 체계',concept:'organization',tags:['조직','체계','조직도','구성'],file:'organization-chart.webp'},
 {id:'growth-chart',label:'성장 · 향상',concept:'performance',tags:['성장','향상','개선','추이'],file:'growth-chart.webp'},
 {id:'system-settings',label:'시스템 설정',concept:'platform',tags:['시스템','설정','기능','구축'],file:'system-settings.webp'},
 {id:'deliverable-docs',label:'산출물 문서',concept:'deliverable',tags:['산출물','문서','보고서','제출'],file:'deliverable-docs.webp'},
 {id:'analysis-search',label:'분석 · 진단',concept:'knowledge-search',tags:['분석','진단','현황','조회'],file:'analysis-search.webp'},
 {id:'training-cap',label:'교육 · 역량',concept:'training',tags:['교육','역량','학습','CDP'],file:'training-cap.webp'},
 {id:'portal-dashboard',label:'포털 · 대시보드',concept:'user-experience',tags:['포털','대시보드','화면','모니터링'],file:'portal-dashboard.webp'},
 {id:'roadmap-route',label:'로드맵 · 경로',concept:'next',tags:['로드맵','경로','단계','여정'],file:'roadmap-route.webp'},
 {id:'integration-puzzle',label:'연계 · 통합',concept:'integration',tags:['연계','통합','결합','호환'],file:'integration-puzzle.webp'},
 {id:'operations-support',label:'운영 지원',concept:'operations-handover',tags:['운영','지원','헬프데스크','유지관리'],file:'operations-support.webp'},
 {id:'evaluation-review',label:'평가 · 심사',concept:'evaluation-criteria',tags:['평가','심사','점수','다면평가'],file:'evaluation-review.webp'},
 {id:'migration-transfer',label:'데이터 이전',concept:'data-migration',tags:['이관','이전','전환','마이그레이션'],file:'migration-transfer.webp'},
 // 반광 세트(2026-12-16) — JDC 완성본의 작은 아이콘처럼 적당한 광, 유리·투명 제외. 메타: icons/soft/generation.json
 {id:'doc-search-soft',label:'문서 검토',concept:'knowledge-search',tags:['문서','검토','분석','조회'],file:'doc-search-soft.webp'},
 {id:'data-check-soft',label:'데이터 검증',concept:'data-quality',tags:['데이터','검증','정합성','품질'],file:'data-check-soft.webp'},
 {id:'monitor-gear-soft',label:'시스템 구축',concept:'platform',tags:['시스템','화면','설정','구축'],file:'monitor-gear-soft.webp'},
 {id:'cycle-coins-soft',label:'예산 · 순환',concept:'budget-cost',tags:['예산','비용','순환','재정'],file:'cycle-coins-soft.webp'},
 {id:'doc-check-soft',label:'확인 완료 문서',concept:'verified',tags:['확인','승인','완료','문서'],file:'doc-check-soft.webp'},
 {id:'gear-play-soft',label:'운영 실행',concept:'stabilization',tags:['운영','실행','가동','안정화'],file:'gear-play-soft.webp'},
 {id:'lock-shield-soft',label:'보안 · 잠금',concept:'security',tags:['보안','잠금','개인정보','권한'],file:'lock-shield-soft.webp'},
 {id:'bar-chart-soft',label:'성과 상승',concept:'performance',tags:['성과','상승','지표','추이'],file:'bar-chart-soft.webp'},
 {id:'team-soft',label:'구성원',concept:'people',tags:['구성원','직원','팀','인사'],file:'team-soft.webp'},
 {id:'org-tree-soft',label:'조직 구조',concept:'organization',tags:['조직','구조','계층','인원'],file:'org-tree-soft.webp'},
 {id:'notepad-pen-soft',label:'기록 · 작성',concept:'deliverable',tags:['기록','작성','문서','산출물'],file:'notepad-pen-soft.webp'},
 {id:'growth-arrow-soft',label:'성장 추이',concept:'performance',tags:['성장','향상','KPI','목표'],file:'growth-arrow-soft.webp'},
 {id:'user-gear-soft',label:'담당자 · 운영자',concept:'staffing',tags:['담당자','운영자','인력','관리자'],file:'user-gear-soft.webp'},
 {id:'chart-flag-soft',label:'목표 달성 지표',concept:'performance',tags:['목표','달성','지표','마일스톤'],file:'chart-flag-soft.webp'},
 {id:'cap-book-soft',label:'교육 · 학습',concept:'training',tags:['교육','학습','역량','CDP'],file:'cap-book-soft.webp'},
 {id:'user-star-soft',label:'우수 인재 · 평가',concept:'evaluation-criteria',tags:['평가','우수','인재','역량'],file:'user-star-soft.webp'},
] as const
const studioIcons = new Set<string>(['schedule','training','quality','performance-target','people','evaluation-criteria','calendar-notice','deliverable','analytics-review'])
/** 무광 세트 폴더. 기존 유리·스튜디오 아이콘은 그대로 두고 무광본을 별도 id로 추가 */
const matteIcons = new Set<string>(['people-matte','quality-matte','ai-assistant-matte','strategy-compass','standards-book','data-server','security-shield','insight-idea','milestone-calendar','goal-target','collaboration','organization-chart','growth-chart','system-settings','deliverable-docs','analysis-search','training-cap','portal-dashboard','roadmap-route','integration-puzzle','operations-support','evaluation-review','migration-transfer'])
export type IllustrationSet='matte'|'soft'|'studio'|'glass'
/** 탭 분류: 유광(glass·studio) / 반광(soft) / 무광(matte) */
export type IllustrationFinish='gloss'|'semi'|'matte'
export type Finish='all'|IllustrationFinish
export const finishOf=(set:IllustrationSet):IllustrationFinish=>set==='matte'?'matte':set==='soft'?'semi':'gloss'
const softIcons = new Set<string>(['doc-search-soft','data-check-soft','monitor-gear-soft','cycle-coins-soft','doc-check-soft','gear-play-soft','lock-shield-soft','bar-chart-soft','team-soft','org-tree-soft','notepad-pen-soft','growth-arrow-soft','user-gear-soft','chart-flag-soft','cap-book-soft','user-star-soft'])
export const illustrationAssets = allIllustrationAssets.map(asset => ({
  ...asset,
  set: (softIcons.has(asset.id) ? 'soft' : matteIcons.has(asset.id) ? 'matte' : studioIcons.has(asset.id) ? 'studio' : 'glass') as IllustrationSet,
  file: softIcons.has(asset.id) ? `soft/${asset.id}.webp` : matteIcons.has(asset.id) ? `matte/${asset.id}.webp` : studioIcons.has(asset.id) ? `studio/${asset.id}.webp` : 'jdc-glass/' + asset.file,
}))
export type IllustrationId = typeof illustrationAssets[number]['id']
export const illustrationById = Object.fromEntries(illustrationAssets.map(a=>[a.id,a])) as Record<IllustrationId,typeof illustrationAssets[number]>
export const illustrationUrl=(id:IllustrationId)=>presentationAssetUrl(`/presentation/illustrated/icons/${illustrationById[id].file}`)
export const defaultIllustrationByConcept:Record<string,IllustrationId>=Object.fromEntries(baseIllustrationAssets.map(a=>[a.concept,a.id]))
export const illustrationCoverage=proposalIcons.map(c=>({concept:c.key,label:c.label,illustration:defaultIllustrationByConcept[c.key]}))
export const strategyIllustrations={server:'legacy-server',system:'system-blocks',analytics:'analytics-review'} as const
export const comparisonIllustrations={data:'data-migration',system:'workflow-design',performance:'performance-target'} as const
