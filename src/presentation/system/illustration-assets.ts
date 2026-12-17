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
 {id:'goal-target',label:'목표 달성',concept:'goal',tags:['목표','달성','과녁','KPI'],file:'goal-target.webp'},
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
 {id:'gear-play-soft',label:'운영 실행',concept:'operation',tags:['운영','실행','가동','안정화'],file:'gear-play-soft.webp'},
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
 // 2차 추가(2026-12-17) — JDC 제안요약서에서 자주 쓰인 의미. 반광·무광 한 쌍씩. 메타: icons/soft·matte/generation.json
 {id:'walking-path-soft',label:'수행 경험 · 실행',concept:'track-record',tags:['경험','실행','수행','길'],file:'walking-path-soft.webp'},
 {id:'walking-path-matte',label:'수행 경험 · 실행',concept:'track-record',tags:['경험','실행','수행','길'],file:'walking-path-matte.webp'},
 {id:'award-ribbon-soft',label:'인정 · 수상',concept:'award',tags:['수상','인증','최다','검증'],file:'award-ribbon-soft.webp'},
 {id:'award-ribbon-matte',label:'인정 · 수상',concept:'award',tags:['수상','인증','최다','검증'],file:'award-ribbon-matte.webp'},
 {id:'chat-bubbles-soft',label:'소통 · 협의',concept:'communication',tags:['소통','협의','문의','대화'],file:'chat-bubbles-soft.webp'},
 {id:'chat-bubbles-matte',label:'소통 · 협의',concept:'communication',tags:['소통','협의','문의','대화'],file:'chat-bubbles-matte.webp'},
 {id:'server-hourglass-soft',label:'노후 시스템 · 시간',concept:'time-limit',tags:['노후','시스템','시간','재구축'],file:'server-hourglass-soft.webp'},
 {id:'server-hourglass-matte',label:'노후 시스템 · 시간',concept:'time-limit',tags:['노후','시스템','시간','재구축'],file:'server-hourglass-matte.webp'},
 {id:'hourglass-soft',label:'시간 · 기한',concept:'time-limit',tags:['시간','기한','일정','지연'],file:'hourglass-soft.webp'},
 {id:'hourglass-matte',label:'시간 · 기한',concept:'time-limit',tags:['시간','기한','일정','지연'],file:'hourglass-matte.webp'},
 {id:'data-sync-soft',label:'데이터 동기화',concept:'converted-data',tags:['동기화','재구축','이관','무중단'],file:'data-sync-soft.webp'},
 {id:'data-sync-matte',label:'데이터 동기화',concept:'converted-data',tags:['동기화','재구축','이관','무중단'],file:'data-sync-matte.webp'},
 {id:'blueprint-pen-soft',label:'설계도 · 제도 반영',concept:'design-blueprint',tags:['설계','설계도','컨설팅','제도'],file:'blueprint-pen-soft.webp'},
 {id:'blueprint-pen-matte',label:'설계도 · 제도 반영',concept:'design-blueprint',tags:['설계','설계도','컨설팅','제도'],file:'blueprint-pen-matte.webp'},
 {id:'dashboard-check-soft',label:'검증된 성과관리',concept:'performance',tags:['성과관리','대시보드','검증','지표'],file:'dashboard-check-soft.webp'},
 {id:'dashboard-check-matte',label:'검증된 성과관리',concept:'performance',tags:['성과관리','대시보드','검증','지표'],file:'dashboard-check-matte.webp'},
 {id:'people-network-soft',label:'함께 만드는 참여',concept:'organization',tags:['참여','협업','현업','네트워크'],file:'people-network-soft.webp'},
 {id:'people-network-matte',label:'함께 만드는 참여',concept:'organization',tags:['참여','협업','현업','네트워크'],file:'people-network-matte.webp'},
 {id:'final-cutover-soft',label:'최종 전환',concept:'converted-data',tags:['전환','이행','오픈','반영'],file:'final-cutover-soft.webp'},
 {id:'final-cutover-matte',label:'최종 전환',concept:'converted-data',tags:['전환','이행','오픈','반영'],file:'final-cutover-matte.webp'},
 {id:'calendar-soft',label:'달력 · 일정',concept:'schedule',tags:['달력','일정','기간','날짜'],file:'calendar-soft.webp'},
 {id:'calendar-matte',label:'달력 · 일정',concept:'schedule',tags:['달력','일정','기간','날짜'],file:'calendar-matte.webp'},
 {id:'institution-soft',label:'공공기관',concept:'institution',tags:['공공기관','기관','발주처','고객사'],file:'institution-soft.webp'},
 {id:'institution-matte',label:'공공기관',concept:'institution',tags:['공공기관','기관','발주처','고객사'],file:'institution-matte.webp'},
 {id:'trophy-soft',label:'성취 · 1위',concept:'achievement',tags:['1위','성취','점유율','우승'],file:'trophy-soft.webp'},
 {id:'trophy-matte',label:'성취 · 1위',concept:'achievement',tags:['1위','성취','점유율','우승'],file:'trophy-matte.webp'},
 {id:'headset-soft',label:'운영 지원 · 상담',concept:'support',tags:['지원','상담','헬프데스크','유지관리'],file:'headset-soft.webp'},
 {id:'headset-matte',label:'운영 지원 · 상담',concept:'support',tags:['지원','상담','헬프데스크','유지관리'],file:'headset-matte.webp'},
 {id:'finish-flag-soft',label:'완주 · 오픈',concept:'milestone',tags:['완주','오픈','개통','마일스톤'],file:'finish-flag-soft.webp'},
 {id:'finish-flag-matte',label:'완주 · 오픈',concept:'milestone',tags:['완주','오픈','개통','마일스톤'],file:'finish-flag-matte.webp'},
 {id:'shield-lock-matte',label:'보안 · 잠금',concept:'security',tags:['보안','잠금','개인정보','권한'],file:'shield-lock-matte.webp'},
 {id:'lightbulb-soft',label:'아이디어 · 통찰',concept:'understanding',tags:['아이디어','통찰','제안','프로토타입'],file:'lightbulb-soft.webp'},
 {id:'compass-soft',label:'전략 방향',concept:'strategy',tags:['전략','방향','나침반','컨설팅'],file:'compass-soft.webp'},
 {id:'target-soft',label:'목표 달성',concept:'goal',tags:['목표','과녁','전략목표','KPI'],file:'target-soft.webp'},
 // 클린 세트(2026-12-17) — 파스텔 하늘색·무광, 포털 서비스 아이콘처럼 정돈된 느낌. 메타: icons/clean/generation.json
 {id:'doc-check-clean',label:'확인 완료 문서',concept:'verified',tags:['확인','승인','완료'],file:'doc-check-clean.webp'},
 {id:'gear-play-clean',label:'운영 실행',concept:'operation',tags:['운영','실행','가동'],file:'gear-play-clean.webp'},
 {id:'lock-shield-clean',label:'보안 · 잠금',concept:'security',tags:['보안','개인정보','권한'],file:'lock-shield-clean.webp'},
 {id:'data-check-clean',label:'데이터 검증',concept:'data-quality',tags:['데이터','검증','정합성'],file:'data-check-clean.webp'},
 {id:'monitor-gear-clean',label:'시스템 구축',concept:'platform',tags:['시스템','화면','구축'],file:'monitor-gear-clean.webp'},
 {id:'growth-bars-clean',label:'성과 상승',concept:'performance',tags:['성과','상승','지표'],file:'growth-bars-clean.webp'},
 {id:'team-clean',label:'구성원',concept:'people',tags:['구성원','직원','팀'],file:'team-clean.webp'},
 {id:'calendar-clean',label:'달력 · 일정',concept:'schedule',tags:['달력','일정','기간'],file:'calendar-clean.webp'},
 {id:'target-clean',label:'목표',concept:'goal',tags:['목표','과녁','KPI'],file:'target-clean.webp'},
 {id:'lightbulb-clean',label:'아이디어 · 통찰',concept:'understanding',tags:['아이디어','통찰','제안'],file:'lightbulb-clean.webp'},
 {id:'chat-clean',label:'소통 · 협의',concept:'communication',tags:['소통','협의','문의'],file:'chat-clean.webp'},
 {id:'doc-search-clean',label:'문서 검토',concept:'knowledge-search',tags:['문서','검토','분석'],file:'doc-search-clean.webp'},
 {id:'lightning-clean',label:'신속 · 즉시',concept:'speed',tags:['신속','즉시','자동'],file:'lightning-clean.webp'},
 {id:'award-clean',label:'인정 · 수상',concept:'award',tags:['수상','인증','최다'],file:'award-clean.webp'},
 {id:'building-clean',label:'기관 · 회사',concept:'institution',tags:['기관','회사','본사'],file:'building-clean.webp'},
 {id:'percent-badge-clean',label:'비율 · 달성률',concept:'rate',tags:['비율','달성률','충족률'],file:'percent-badge-clean.webp'},
] as const
const studioIcons = new Set<string>(['schedule','training','quality','performance-target','people','evaluation-criteria','calendar-notice','deliverable','analytics-review'])
/** 무광 세트 폴더. 기존 유리·스튜디오 아이콘은 그대로 두고 무광본을 별도 id로 추가 */
const matteIcons = new Set<string>(['people-matte','quality-matte','ai-assistant-matte','strategy-compass','standards-book','data-server','security-shield','insight-idea','milestone-calendar','goal-target','collaboration','organization-chart','growth-chart','system-settings','deliverable-docs','analysis-search','training-cap','portal-dashboard','roadmap-route','integration-puzzle','operations-support','evaluation-review','migration-transfer','walking-path-matte','award-ribbon-matte','chat-bubbles-matte','server-hourglass-matte','hourglass-matte','data-sync-matte','blueprint-pen-matte','dashboard-check-matte','people-network-matte','final-cutover-matte','calendar-matte','institution-matte','trophy-matte','headset-matte','finish-flag-matte','shield-lock-matte'])
export type IllustrationSet='matte'|'soft'|'clean'|'studio'|'glass'
/** 탭 분류: 유광(glass·studio) / 반광(soft) / 무광(matte) / 클린(clean) */
export type IllustrationFinish='gloss'|'semi'|'matte'|'clean'
export type Finish='all'|IllustrationFinish
export const finishOf=(set:IllustrationSet):IllustrationFinish=>set==='matte'?'matte':set==='soft'?'semi':set==='clean'?'clean':'gloss'
const softIcons = new Set<string>(['doc-search-soft','data-check-soft','monitor-gear-soft','cycle-coins-soft','doc-check-soft','gear-play-soft','lock-shield-soft','bar-chart-soft','team-soft','org-tree-soft','notepad-pen-soft','growth-arrow-soft','user-gear-soft','chart-flag-soft','cap-book-soft','user-star-soft','walking-path-soft','award-ribbon-soft','chat-bubbles-soft','server-hourglass-soft','hourglass-soft','data-sync-soft','blueprint-pen-soft','dashboard-check-soft','people-network-soft','final-cutover-soft','calendar-soft','institution-soft','trophy-soft','headset-soft','finish-flag-soft','lightbulb-soft','compass-soft','target-soft'])
const cleanIcons = new Set<string>(['doc-check-clean','gear-play-clean','lock-shield-clean','data-check-clean','monitor-gear-clean','growth-bars-clean','team-clean','calendar-clean','target-clean','lightbulb-clean','chat-clean','doc-search-clean','lightning-clean','award-clean','building-clean','percent-badge-clean'])
export const illustrationAssets = allIllustrationAssets.map(asset => ({
  ...asset,
  set: (cleanIcons.has(asset.id) ? 'clean' : softIcons.has(asset.id) ? 'soft' : matteIcons.has(asset.id) ? 'matte' : studioIcons.has(asset.id) ? 'studio' : 'glass') as IllustrationSet,
  file: cleanIcons.has(asset.id) ? `clean/${asset.id}.webp` : softIcons.has(asset.id) ? `soft/${asset.id}.webp` : matteIcons.has(asset.id) ? `matte/${asset.id}.webp` : studioIcons.has(asset.id) ? `studio/${asset.id}.webp` : 'jdc-glass/' + asset.file,
}))
export type IllustrationId = typeof illustrationAssets[number]['id']
export const illustrationById = Object.fromEntries(illustrationAssets.map(a=>[a.id,a])) as Record<IllustrationId,typeof illustrationAssets[number]>
export const illustrationUrl=(id:IllustrationId)=>presentationAssetUrl(`/presentation/illustrated/icons/${illustrationById[id].file}`)
/** 유광 기본본이 있으면 그것, 없으면(새 의미) 처음 등록된 반광·무광본 */
export const defaultIllustrationByConcept:Record<string,IllustrationId>={...Object.fromEntries([...illustrationAssets].reverse().map(a=>[a.concept,a.id])),...Object.fromEntries(baseIllustrationAssets.map(a=>[a.concept,a.id]))}
/** 유광(유리) 기본본이 있는 의미 — 대응표 [유광] 탭용 */
export const glossConcepts=new Set<string>(baseIllustrationAssets.map(a=>a.concept))
export const illustrationCoverage=proposalIcons.map(c=>({concept:c.key,label:c.label,illustration:defaultIllustrationByConcept[c.key]}))
export const strategyIllustrations={server:'legacy-server',system:'system-blocks',analytics:'analytics-review'} as const
export const comparisonIllustrations={data:'data-migration',system:'workflow-design',performance:'performance-target'} as const
