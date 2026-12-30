import { ComponentOptionsMixin } from 'vue';
import { ComponentProvideOptions } from 'vue';
import { DefineComponent } from 'vue';
import { PublicProps } from 'vue';

/**
 * 공개 발표 장표. 1040×720 캔버스를 컨테이너 폭에 맞춰 축소·확대해 그린다.
 * 내용 검사에 실패하면 장표 대신 문제 목록을 보여준다(렌더 중 오류를 던지지 않는다).
 */
declare type __VLS_Props = {
    layoutId: string;
    content: Record<string, unknown>;
    /** 발주처 강조색 (#RRGGBB) */
    accentColor?: string;
    /** 하단 페이지 번호 */
    page?: number;
    /** false면 내부 클릭을 막는다(썸네일용) */
    interactive?: boolean;
};

/** 렌더 전에 호출한다. 문제가 없으면 빈 배열. 오류를 던지지 않는다. */
export declare function checkSlideContent(layoutId: string, content: unknown): string[];

export declare interface FieldSpec {
    path: string;
    label: string;
    type: FieldType;
    required?: boolean;
    maxLength?: number;
    minItems?: number;
    maxItems?: number;
    /** list 항목의 하위 필드. path는 항목 기준 */
    fields?: FieldSpec[];
    /** AI·편집자에게 보여줄 작성 기준 */
    hint?: string;
}

export declare type FieldType = 'text' | 'textarea' | 'icon' | 'boolean' | 'list';

export declare function getPath(target: unknown, path: string): unknown;

export declare const illustrationAssets: ({
    set: IllustrationSet;
    file: string;
    id: "next" | "organization" | "people" | "quality" | "schedule" | "verified" | "converted-data" | "understanding" | "strategy" | "staffing" | "risk" | "security" | "training" | "deliverable" | "stabilization" | "maintenance" | "integration" | "infrastructure" | "testing" | "requirements-traceability" | "evaluation-criteria" | "budget-cost" | "data-quality" | "user-experience" | "ai-assistant" | "knowledge-search" | "operations-handover";
    label: string;
    concept: "next" | "organization" | "people" | "quality" | "schedule" | "verified" | "converted-data" | "understanding" | "strategy" | "staffing" | "risk" | "security" | "training" | "deliverable" | "stabilization" | "maintenance" | "integration" | "infrastructure" | "testing" | "requirements-traceability" | "evaluation-criteria" | "budget-cost" | "data-quality" | "user-experience" | "ai-assistant" | "knowledge-search" | "operations-handover";
    tags: string[];
} | {
    set: IllustrationSet;
    file: string;
    id: "legacy-server";
    label: "노후 시스템 · 이력";
    concept: "platform";
    tags: readonly ["서버", "시스템", "레거시", "이력"];
} | {
    set: IllustrationSet;
    file: string;
    id: "system-blocks";
    label: "제도 · 시스템 구현";
    concept: "mapping";
    tags: readonly ["제도", "설계", "블록", "문서"];
} | {
    set: IllustrationSet;
    file: string;
    id: "analytics-review";
    label: "성과 분석 · 검토";
    concept: "performance";
    tags: readonly ["성과", "차트", "분석", "검토"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-migration";
    label: "데이터 이관";
    concept: "data-migration";
    tags: readonly ["데이터", "이관", "통합", "저장"];
} | {
    set: IllustrationSet;
    file: string;
    id: "workflow-design";
    label: "업무 · 제도 설계";
    concept: "workflow";
    tags: readonly ["업무", "절차", "제도", "설계"];
} | {
    set: IllustrationSet;
    file: string;
    id: "performance-target";
    label: "성과 · 목표 달성";
    concept: "performance";
    tags: readonly ["성과", "목표", "지표", "KPI"];
} | {
    set: IllustrationSet;
    file: string;
    id: "project-lead";
    label: "프로젝트 책임자";
    concept: "organization";
    tags: readonly ["PM", "책임자", "프로젝트", "총괄", "관리자"];
} | {
    set: IllustrationSet;
    file: string;
    id: "business-design-team";
    label: "업무·설계팀";
    concept: "workflow";
    tags: readonly ["업무", "설계", "팀", "요구사항", "분석"];
} | {
    set: IllustrationSet;
    file: string;
    id: "development-integration-team";
    label: "개발·연계팀";
    concept: "integration";
    tags: readonly ["개발", "연계", "팀", "코드", "DB"];
} | {
    set: IllustrationSet;
    file: string;
    id: "quality-assurance-team";
    label: "품질·검증팀";
    concept: "quality";
    tags: readonly ["품질", "검증", "QA", "테스트", "팀"];
} | {
    set: IllustrationSet;
    file: string;
    id: "cloud-service";
    label: "클라우드 서비스";
    concept: "infrastructure";
    tags: readonly ["클라우드", "서버", "서비스", "인프라", "SaaS"];
} | {
    set: IllustrationSet;
    file: string;
    id: "api-connection";
    label: "API 연계";
    concept: "integration";
    tags: readonly ["API", "연계", "인터페이스", "연결", "통합"];
} | {
    set: IllustrationSet;
    file: string;
    id: "document-search";
    label: "문서 검색";
    concept: "understanding";
    tags: readonly ["문서", "검색", "조회", "분석", "탐색"];
} | {
    set: IllustrationSet;
    file: string;
    id: "approval-workflow";
    label: "결재 승인";
    concept: "verified";
    tags: readonly ["결재", "승인", "검토", "확인", "완료"];
} | {
    set: IllustrationSet;
    file: string;
    id: "calendar-notice";
    label: "일정 안내 · 통지";
    concept: "schedule";
    tags: readonly ["일정", "통지", "안내"];
} | {
    set: IllustrationSet;
    file: string;
    id: "people-matte";
    label: "인사·직무 (무광)";
    concept: "people";
    tags: readonly ["인사", "직무", "구성원", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "quality-matte";
    label: "품질 검증 (무광)";
    concept: "quality";
    tags: readonly ["품질", "검증", "보증", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "ai-assistant-matte";
    label: "AI 지원 (무광)";
    concept: "ai-assistant";
    tags: readonly ["AI", "인공지능", "자동화", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "strategy-compass";
    label: "전략 방향";
    concept: "strategy";
    tags: readonly ["전략", "방향", "나침반", "추진"];
} | {
    set: IllustrationSet;
    file: string;
    id: "standards-book";
    label: "기준 · 표준";
    concept: "evaluation-criteria";
    tags: readonly ["기준", "표준", "규정", "매뉴얼"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-server";
    label: "데이터 서버";
    concept: "infrastructure";
    tags: readonly ["서버", "DB", "데이터", "인프라"];
} | {
    set: IllustrationSet;
    file: string;
    id: "security-shield";
    label: "보안 · 보호";
    concept: "security";
    tags: readonly ["보안", "보호", "개인정보", "권한"];
} | {
    set: IllustrationSet;
    file: string;
    id: "insight-idea";
    label: "아이디어 · 통찰";
    concept: "understanding";
    tags: readonly ["아이디어", "통찰", "제안", "이해"];
} | {
    set: IllustrationSet;
    file: string;
    id: "milestone-calendar";
    label: "일정 · 마일스톤";
    concept: "schedule";
    tags: readonly ["일정", "마일스톤", "기한", "오픈"];
} | {
    set: IllustrationSet;
    file: string;
    id: "goal-target";
    label: "목표 달성";
    concept: "goal";
    tags: readonly ["목표", "달성", "과녁", "KPI"];
} | {
    set: IllustrationSet;
    file: string;
    id: "collaboration";
    label: "협업 · 합의";
    concept: "organization";
    tags: readonly ["협업", "합의", "파트너", "고객"];
} | {
    set: IllustrationSet;
    file: string;
    id: "organization-chart";
    label: "조직 체계";
    concept: "organization";
    tags: readonly ["조직", "체계", "조직도", "구성"];
} | {
    set: IllustrationSet;
    file: string;
    id: "growth-chart";
    label: "성장 · 향상";
    concept: "performance";
    tags: readonly ["성장", "향상", "개선", "추이"];
} | {
    set: IllustrationSet;
    file: string;
    id: "system-settings";
    label: "시스템 설정";
    concept: "platform";
    tags: readonly ["시스템", "설정", "기능", "구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "deliverable-docs";
    label: "산출물 문서";
    concept: "deliverable";
    tags: readonly ["산출물", "문서", "보고서", "제출"];
} | {
    set: IllustrationSet;
    file: string;
    id: "analysis-search";
    label: "분석 · 진단";
    concept: "knowledge-search";
    tags: readonly ["분석", "진단", "현황", "조회"];
} | {
    set: IllustrationSet;
    file: string;
    id: "training-cap";
    label: "교육 · 역량";
    concept: "training";
    tags: readonly ["교육", "역량", "학습", "CDP"];
} | {
    set: IllustrationSet;
    file: string;
    id: "portal-dashboard";
    label: "포털 · 대시보드";
    concept: "user-experience";
    tags: readonly ["포털", "대시보드", "화면", "모니터링"];
} | {
    set: IllustrationSet;
    file: string;
    id: "roadmap-route";
    label: "로드맵 · 경로";
    concept: "next";
    tags: readonly ["로드맵", "경로", "단계", "여정"];
} | {
    set: IllustrationSet;
    file: string;
    id: "integration-puzzle";
    label: "연계 · 통합";
    concept: "integration";
    tags: readonly ["연계", "통합", "결합", "호환"];
} | {
    set: IllustrationSet;
    file: string;
    id: "operations-support";
    label: "운영 지원";
    concept: "operations-handover";
    tags: readonly ["운영", "지원", "헬프데스크", "유지관리"];
} | {
    set: IllustrationSet;
    file: string;
    id: "evaluation-review";
    label: "평가 · 심사";
    concept: "evaluation-criteria";
    tags: readonly ["평가", "심사", "점수", "다면평가"];
} | {
    set: IllustrationSet;
    file: string;
    id: "migration-transfer";
    label: "데이터 이전";
    concept: "data-migration";
    tags: readonly ["이관", "이전", "전환", "마이그레이션"];
} | {
    set: IllustrationSet;
    file: string;
    id: "doc-search-soft";
    label: "문서 검토";
    concept: "knowledge-search";
    tags: readonly ["문서", "검토", "분석", "조회"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-check-soft";
    label: "데이터 검증";
    concept: "data-quality";
    tags: readonly ["데이터", "검증", "정합성", "품질"];
} | {
    set: IllustrationSet;
    file: string;
    id: "monitor-gear-soft";
    label: "시스템 구축";
    concept: "platform";
    tags: readonly ["시스템", "화면", "설정", "구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "cycle-coins-soft";
    label: "예산 · 순환";
    concept: "budget-cost";
    tags: readonly ["예산", "비용", "순환", "재정"];
} | {
    set: IllustrationSet;
    file: string;
    id: "doc-check-soft";
    label: "확인 완료 문서";
    concept: "verified";
    tags: readonly ["확인", "승인", "완료", "문서"];
} | {
    set: IllustrationSet;
    file: string;
    id: "gear-play-soft";
    label: "운영 실행";
    concept: "operation";
    tags: readonly ["운영", "실행", "가동", "안정화"];
} | {
    set: IllustrationSet;
    file: string;
    id: "lock-shield-soft";
    label: "보안 · 잠금";
    concept: "security";
    tags: readonly ["보안", "잠금", "개인정보", "권한"];
} | {
    set: IllustrationSet;
    file: string;
    id: "bar-chart-soft";
    label: "성과 상승";
    concept: "performance";
    tags: readonly ["성과", "상승", "지표", "추이"];
} | {
    set: IllustrationSet;
    file: string;
    id: "team-soft";
    label: "구성원";
    concept: "people";
    tags: readonly ["구성원", "직원", "팀", "인사"];
} | {
    set: IllustrationSet;
    file: string;
    id: "org-tree-soft";
    label: "조직 구조";
    concept: "organization";
    tags: readonly ["조직", "구조", "계층", "인원"];
} | {
    set: IllustrationSet;
    file: string;
    id: "notepad-pen-soft";
    label: "기록 · 작성";
    concept: "deliverable";
    tags: readonly ["기록", "작성", "문서", "산출물"];
} | {
    set: IllustrationSet;
    file: string;
    id: "growth-arrow-soft";
    label: "성장 추이";
    concept: "performance";
    tags: readonly ["성장", "향상", "KPI", "목표"];
} | {
    set: IllustrationSet;
    file: string;
    id: "user-gear-soft";
    label: "담당자 · 운영자";
    concept: "staffing";
    tags: readonly ["담당자", "운영자", "인력", "관리자"];
} | {
    set: IllustrationSet;
    file: string;
    id: "chart-flag-soft";
    label: "목표 달성 지표";
    concept: "performance";
    tags: readonly ["목표", "달성", "지표", "마일스톤"];
} | {
    set: IllustrationSet;
    file: string;
    id: "cap-book-soft";
    label: "교육 · 학습";
    concept: "training";
    tags: readonly ["교육", "학습", "역량", "CDP"];
} | {
    set: IllustrationSet;
    file: string;
    id: "user-star-soft";
    label: "우수 인재 · 평가";
    concept: "evaluation-criteria";
    tags: readonly ["평가", "우수", "인재", "역량"];
} | {
    set: IllustrationSet;
    file: string;
    id: "walking-path-soft";
    label: "수행 경험 · 실행";
    concept: "track-record";
    tags: readonly ["경험", "실행", "수행", "길"];
} | {
    set: IllustrationSet;
    file: string;
    id: "walking-path-matte";
    label: "수행 경험 · 실행";
    concept: "track-record";
    tags: readonly ["경험", "실행", "수행", "길"];
} | {
    set: IllustrationSet;
    file: string;
    id: "award-ribbon-soft";
    label: "인정 · 수상";
    concept: "award";
    tags: readonly ["수상", "인증", "최다", "검증"];
} | {
    set: IllustrationSet;
    file: string;
    id: "award-ribbon-matte";
    label: "인정 · 수상";
    concept: "award";
    tags: readonly ["수상", "인증", "최다", "검증"];
} | {
    set: IllustrationSet;
    file: string;
    id: "chat-bubbles-soft";
    label: "소통 · 협의";
    concept: "communication";
    tags: readonly ["소통", "협의", "문의", "대화"];
} | {
    set: IllustrationSet;
    file: string;
    id: "chat-bubbles-matte";
    label: "소통 · 협의";
    concept: "communication";
    tags: readonly ["소통", "협의", "문의", "대화"];
} | {
    set: IllustrationSet;
    file: string;
    id: "server-hourglass-soft";
    label: "노후 시스템 · 시간";
    concept: "time-limit";
    tags: readonly ["노후", "시스템", "시간", "재구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "server-hourglass-matte";
    label: "노후 시스템 · 시간";
    concept: "time-limit";
    tags: readonly ["노후", "시스템", "시간", "재구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "hourglass-soft";
    label: "시간 · 기한";
    concept: "time-limit";
    tags: readonly ["시간", "기한", "일정", "지연"];
} | {
    set: IllustrationSet;
    file: string;
    id: "hourglass-matte";
    label: "시간 · 기한";
    concept: "time-limit";
    tags: readonly ["시간", "기한", "일정", "지연"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-sync-soft";
    label: "데이터 동기화";
    concept: "converted-data";
    tags: readonly ["동기화", "재구축", "이관", "무중단"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-sync-matte";
    label: "데이터 동기화";
    concept: "converted-data";
    tags: readonly ["동기화", "재구축", "이관", "무중단"];
} | {
    set: IllustrationSet;
    file: string;
    id: "blueprint-pen-soft";
    label: "설계도 · 제도 반영";
    concept: "design-blueprint";
    tags: readonly ["설계", "설계도", "컨설팅", "제도"];
} | {
    set: IllustrationSet;
    file: string;
    id: "blueprint-pen-matte";
    label: "설계도 · 제도 반영";
    concept: "design-blueprint";
    tags: readonly ["설계", "설계도", "컨설팅", "제도"];
} | {
    set: IllustrationSet;
    file: string;
    id: "dashboard-check-soft";
    label: "검증된 성과관리";
    concept: "performance";
    tags: readonly ["성과관리", "대시보드", "검증", "지표"];
} | {
    set: IllustrationSet;
    file: string;
    id: "dashboard-check-matte";
    label: "검증된 성과관리";
    concept: "performance";
    tags: readonly ["성과관리", "대시보드", "검증", "지표"];
} | {
    set: IllustrationSet;
    file: string;
    id: "people-network-soft";
    label: "함께 만드는 참여";
    concept: "organization";
    tags: readonly ["참여", "협업", "현업", "네트워크"];
} | {
    set: IllustrationSet;
    file: string;
    id: "people-network-matte";
    label: "함께 만드는 참여";
    concept: "organization";
    tags: readonly ["참여", "협업", "현업", "네트워크"];
} | {
    set: IllustrationSet;
    file: string;
    id: "final-cutover-soft";
    label: "최종 전환";
    concept: "converted-data";
    tags: readonly ["전환", "이행", "오픈", "반영"];
} | {
    set: IllustrationSet;
    file: string;
    id: "final-cutover-matte";
    label: "최종 전환";
    concept: "converted-data";
    tags: readonly ["전환", "이행", "오픈", "반영"];
} | {
    set: IllustrationSet;
    file: string;
    id: "calendar-soft";
    label: "달력 · 일정";
    concept: "schedule";
    tags: readonly ["달력", "일정", "기간", "날짜"];
} | {
    set: IllustrationSet;
    file: string;
    id: "calendar-matte";
    label: "달력 · 일정";
    concept: "schedule";
    tags: readonly ["달력", "일정", "기간", "날짜"];
} | {
    set: IllustrationSet;
    file: string;
    id: "institution-soft";
    label: "공공기관";
    concept: "institution";
    tags: readonly ["공공기관", "기관", "발주처", "고객사"];
} | {
    set: IllustrationSet;
    file: string;
    id: "institution-matte";
    label: "공공기관";
    concept: "institution";
    tags: readonly ["공공기관", "기관", "발주처", "고객사"];
} | {
    set: IllustrationSet;
    file: string;
    id: "trophy-soft";
    label: "성취 · 1위";
    concept: "achievement";
    tags: readonly ["1위", "성취", "점유율", "우승"];
} | {
    set: IllustrationSet;
    file: string;
    id: "trophy-matte";
    label: "성취 · 1위";
    concept: "achievement";
    tags: readonly ["1위", "성취", "점유율", "우승"];
} | {
    set: IllustrationSet;
    file: string;
    id: "headset-soft";
    label: "운영 지원 · 상담";
    concept: "support";
    tags: readonly ["지원", "상담", "헬프데스크", "유지관리"];
} | {
    set: IllustrationSet;
    file: string;
    id: "headset-matte";
    label: "운영 지원 · 상담";
    concept: "support";
    tags: readonly ["지원", "상담", "헬프데스크", "유지관리"];
} | {
    set: IllustrationSet;
    file: string;
    id: "finish-flag-soft";
    label: "완주 · 오픈";
    concept: "milestone";
    tags: readonly ["완주", "오픈", "개통", "마일스톤"];
} | {
    set: IllustrationSet;
    file: string;
    id: "finish-flag-matte";
    label: "완주 · 오픈";
    concept: "milestone";
    tags: readonly ["완주", "오픈", "개통", "마일스톤"];
} | {
    set: IllustrationSet;
    file: string;
    id: "shield-lock-matte";
    label: "보안 · 잠금";
    concept: "security";
    tags: readonly ["보안", "잠금", "개인정보", "권한"];
} | {
    set: IllustrationSet;
    file: string;
    id: "lightbulb-soft";
    label: "아이디어 · 통찰";
    concept: "understanding";
    tags: readonly ["아이디어", "통찰", "제안", "프로토타입"];
} | {
    set: IllustrationSet;
    file: string;
    id: "compass-soft";
    label: "전략 방향";
    concept: "strategy";
    tags: readonly ["전략", "방향", "나침반", "컨설팅"];
} | {
    set: IllustrationSet;
    file: string;
    id: "target-soft";
    label: "목표 달성";
    concept: "goal";
    tags: readonly ["목표", "과녁", "전략목표", "KPI"];
} | {
    set: IllustrationSet;
    file: string;
    id: "control-tower-soft";
    label: "총괄 · 관제";
    concept: "organization";
    tags: readonly ["총괄", "관제", "컨트롤타워", "통합관리", "PMO"];
} | {
    set: IllustrationSet;
    file: string;
    id: "person-bust-soft";
    label: "책임자 · PM";
    concept: "staffing";
    tags: readonly ["PM", "책임자", "담당자", "인물"];
} | {
    set: IllustrationSet;
    file: string;
    id: "team-bust-soft";
    label: "수행 조직";
    concept: "organization";
    tags: readonly ["수행조직", "팀", "구성원", "인력"];
} | {
    set: IllustrationSet;
    file: string;
    id: "laptop-code-soft";
    label: "개발 · 납품 S/W";
    concept: "deliverable";
    tags: readonly ["개발", "소프트웨어", "납품", "코드"];
} | {
    set: IllustrationSet;
    file: string;
    id: "laptop-docs-soft";
    label: "업무 관리 · 문서";
    concept: "knowledge-search";
    tags: readonly ["업무", "문서", "관리", "노트북"];
} | {
    set: IllustrationSet;
    file: string;
    id: "control-hub-soft";
    label: "통합 관제 · 컨트롤 타워";
    concept: "organization";
    tags: readonly ["통합관리", "관제", "컨트롤타워", "모니터링", "PMO"];
} | {
    set: IllustrationSet;
    file: string;
    id: "monitor-analytics-soft";
    label: "분석 · 모니터링";
    concept: "performance";
    tags: readonly ["분석", "모니터링", "대시보드", "통계"];
} | {
    set: IllustrationSet;
    file: string;
    id: "certificate-doc-soft";
    label: "인증 · 확인 문서";
    concept: "verified";
    tags: readonly ["인증", "확인서", "검수", "산출물"];
} | {
    set: IllustrationSet;
    file: string;
    id: "printer-soft";
    label: "출력 · 인쇄";
    concept: "deliverable";
    tags: readonly ["출력", "인쇄", "보고서", "문서"];
} | {
    set: IllustrationSet;
    file: string;
    id: "schedule-mail-soft";
    label: "일정 · 알림";
    concept: "schedule";
    tags: readonly ["일정", "알림", "메일", "체크리스트"];
} | {
    set: IllustrationSet;
    file: string;
    id: "db-stack-soft";
    label: "데이터 저장";
    concept: "data-migration";
    tags: readonly ["데이터", "DB", "저장", "이관"];
} | {
    set: IllustrationSet;
    file: string;
    id: "clipboard-star-soft";
    label: "품질 점검";
    concept: "quality";
    tags: readonly ["품질", "점검", "체크리스트", "우수"];
} | {
    set: IllustrationSet;
    file: string;
    id: "doc-cubes-soft";
    label: "업무 연계";
    concept: "workflow";
    tags: readonly ["업무", "연계", "흐름", "모듈"];
} | {
    set: IllustrationSet;
    file: string;
    id: "calendar-pencil-soft";
    label: "일정 수립";
    concept: "schedule";
    tags: readonly ["일정", "계획", "달력", "작성"];
} | {
    set: IllustrationSet;
    file: string;
    id: "target-bars-soft";
    label: "성과 목표";
    concept: "performance";
    tags: readonly ["성과", "목표", "과녁", "지표"];
} | {
    set: IllustrationSet;
    file: string;
    id: "check-badge-soft";
    label: "확인 완료";
    concept: "verified";
    tags: readonly ["확인", "완료", "승인", "검증"];
} | {
    set: IllustrationSet;
    file: string;
    id: "arrow-right-soft";
    label: "다음 단계";
    concept: "next";
    tags: readonly ["다음", "이행", "전환", "진행"];
} | {
    set: IllustrationSet;
    file: string;
    id: "server-timer-soft";
    label: "시스템 · 서버";
    concept: "platform";
    tags: readonly ["시스템", "서버", "기반", "노후"];
} | {
    set: IllustrationSet;
    file: string;
    id: "ai-assistant-navy";
    label: "AI 지원 (남색)";
    concept: "ai-assistant";
    tags: readonly ["AI", "인공지능", "자동화", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "analysis-search-navy";
    label: "분석 · 진단 (남색)";
    concept: "knowledge-search";
    tags: readonly ["분석", "진단", "현황", "조회"];
} | {
    set: IllustrationSet;
    file: string;
    id: "collaboration-navy";
    label: "협업 · 합의 (남색)";
    concept: "organization";
    tags: readonly ["협업", "합의", "파트너", "고객"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-server-navy";
    label: "데이터 서버 (남색)";
    concept: "infrastructure";
    tags: readonly ["서버", "DB", "데이터", "인프라"];
} | {
    set: IllustrationSet;
    file: string;
    id: "deliverable-docs-navy";
    label: "산출물 문서 (남색)";
    concept: "deliverable";
    tags: readonly ["산출물", "문서", "보고서", "제출"];
} | {
    set: IllustrationSet;
    file: string;
    id: "evaluation-review-navy";
    label: "평가 · 심사 (남색)";
    concept: "evaluation-criteria";
    tags: readonly ["평가", "심사", "점수", "다면평가"];
} | {
    set: IllustrationSet;
    file: string;
    id: "goal-target-navy";
    label: "목표 달성 (남색)";
    concept: "goal";
    tags: readonly ["목표", "달성", "과녁", "KPI"];
} | {
    set: IllustrationSet;
    file: string;
    id: "growth-chart-navy";
    label: "성장 · 향상 (남색)";
    concept: "performance";
    tags: readonly ["성장", "향상", "개선", "추이"];
} | {
    set: IllustrationSet;
    file: string;
    id: "insight-idea-navy";
    label: "아이디어 · 통찰 (남색)";
    concept: "understanding";
    tags: readonly ["아이디어", "통찰", "제안", "이해"];
} | {
    set: IllustrationSet;
    file: string;
    id: "integration-puzzle-navy";
    label: "연계 · 통합 (남색)";
    concept: "integration";
    tags: readonly ["연계", "통합", "결합", "호환"];
} | {
    set: IllustrationSet;
    file: string;
    id: "migration-transfer-navy";
    label: "데이터 이전 (남색)";
    concept: "data-migration";
    tags: readonly ["이관", "이전", "전환", "마이그레이션"];
} | {
    set: IllustrationSet;
    file: string;
    id: "milestone-calendar-navy";
    label: "일정 · 마일스톤 (남색)";
    concept: "schedule";
    tags: readonly ["일정", "마일스톤", "기한", "오픈"];
} | {
    set: IllustrationSet;
    file: string;
    id: "operations-support-navy";
    label: "운영 지원 (남색)";
    concept: "operations-handover";
    tags: readonly ["운영", "지원", "헬프데스크", "유지관리"];
} | {
    set: IllustrationSet;
    file: string;
    id: "organization-chart-navy";
    label: "조직 체계 (남색)";
    concept: "organization";
    tags: readonly ["조직", "체계", "조직도", "구성"];
} | {
    set: IllustrationSet;
    file: string;
    id: "people-navy";
    label: "인사·직무 (남색)";
    concept: "people";
    tags: readonly ["인사", "직무", "구성원", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "portal-dashboard-navy";
    label: "포털 · 대시보드 (남색)";
    concept: "user-experience";
    tags: readonly ["포털", "대시보드", "화면", "모니터링"];
} | {
    set: IllustrationSet;
    file: string;
    id: "quality-navy";
    label: "품질 검증 (남색)";
    concept: "quality";
    tags: readonly ["품질", "검증", "보증", "무광"];
} | {
    set: IllustrationSet;
    file: string;
    id: "roadmap-route-navy";
    label: "로드맵 · 경로 (남색)";
    concept: "next";
    tags: readonly ["로드맵", "경로", "단계", "여정"];
} | {
    set: IllustrationSet;
    file: string;
    id: "security-shield-navy";
    label: "보안 · 보호 (남색)";
    concept: "security";
    tags: readonly ["보안", "보호", "개인정보", "권한"];
} | {
    set: IllustrationSet;
    file: string;
    id: "standards-book-navy";
    label: "기준 · 표준 (남색)";
    concept: "evaluation-criteria";
    tags: readonly ["기준", "표준", "규정", "매뉴얼"];
} | {
    set: IllustrationSet;
    file: string;
    id: "strategy-compass-navy";
    label: "전략 방향 (남색)";
    concept: "strategy";
    tags: readonly ["전략", "방향", "나침반", "추진"];
} | {
    set: IllustrationSet;
    file: string;
    id: "system-settings-navy";
    label: "시스템 설정 (남색)";
    concept: "platform";
    tags: readonly ["시스템", "설정", "기능", "구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "training-cap-navy";
    label: "교육 · 역량 (남색)";
    concept: "training";
    tags: readonly ["교육", "역량", "학습", "CDP"];
} | {
    set: IllustrationSet;
    file: string;
    id: "doc-check-clean";
    label: "확인 완료 문서";
    concept: "verified";
    tags: readonly ["확인", "승인", "완료"];
} | {
    set: IllustrationSet;
    file: string;
    id: "gear-play-clean";
    label: "운영 실행";
    concept: "operation";
    tags: readonly ["운영", "실행", "가동"];
} | {
    set: IllustrationSet;
    file: string;
    id: "lock-shield-clean";
    label: "보안 · 잠금";
    concept: "security";
    tags: readonly ["보안", "개인정보", "권한"];
} | {
    set: IllustrationSet;
    file: string;
    id: "data-check-clean";
    label: "데이터 검증";
    concept: "data-quality";
    tags: readonly ["데이터", "검증", "정합성"];
} | {
    set: IllustrationSet;
    file: string;
    id: "monitor-gear-clean";
    label: "시스템 구축";
    concept: "platform";
    tags: readonly ["시스템", "화면", "구축"];
} | {
    set: IllustrationSet;
    file: string;
    id: "growth-bars-clean";
    label: "성과 상승";
    concept: "performance";
    tags: readonly ["성과", "상승", "지표"];
} | {
    set: IllustrationSet;
    file: string;
    id: "team-clean";
    label: "구성원";
    concept: "people";
    tags: readonly ["구성원", "직원", "팀"];
} | {
    set: IllustrationSet;
    file: string;
    id: "calendar-clean";
    label: "달력 · 일정";
    concept: "schedule";
    tags: readonly ["달력", "일정", "기간"];
} | {
    set: IllustrationSet;
    file: string;
    id: "target-clean";
    label: "목표";
    concept: "goal";
    tags: readonly ["목표", "과녁", "KPI"];
} | {
    set: IllustrationSet;
    file: string;
    id: "lightbulb-clean";
    label: "아이디어 · 통찰";
    concept: "understanding";
    tags: readonly ["아이디어", "통찰", "제안"];
} | {
    set: IllustrationSet;
    file: string;
    id: "chat-clean";
    label: "소통 · 협의";
    concept: "communication";
    tags: readonly ["소통", "협의", "문의"];
} | {
    set: IllustrationSet;
    file: string;
    id: "doc-search-clean";
    label: "문서 검토";
    concept: "knowledge-search";
    tags: readonly ["문서", "검토", "분석"];
} | {
    set: IllustrationSet;
    file: string;
    id: "lightning-clean";
    label: "신속 · 즉시";
    concept: "speed";
    tags: readonly ["신속", "즉시", "자동"];
} | {
    set: IllustrationSet;
    file: string;
    id: "award-clean";
    label: "인정 · 수상";
    concept: "award";
    tags: readonly ["수상", "인증", "최다"];
} | {
    set: IllustrationSet;
    file: string;
    id: "building-clean";
    label: "기관 · 회사";
    concept: "institution";
    tags: readonly ["기관", "회사", "본사"];
} | {
    set: IllustrationSet;
    file: string;
    id: "percent-badge-clean";
    label: "비율 · 달성률";
    concept: "rate";
    tags: readonly ["비율", "달성률", "충족률"];
} | {
    set: IllustrationSet;
    file: string;
    id: "org-tree-clean";
    label: "조직 구조";
    concept: "organization";
    tags: readonly ["조직", "구조", "계층"];
} | {
    set: IllustrationSet;
    file: string;
    id: "clipboard-check-clean";
    label: "점검 목록";
    concept: "evaluation-criteria";
    tags: readonly ["점검", "체크리스트", "평가"];
} | {
    set: IllustrationSet;
    file: string;
    id: "graduation-cap-clean";
    label: "교육 · 학습";
    concept: "training";
    tags: readonly ["교육", "학습", "역량"];
} | {
    set: IllustrationSet;
    file: string;
    id: "headset-clean";
    label: "운영 지원 · 상담";
    concept: "support";
    tags: readonly ["지원", "상담", "헬프데스크"];
} | {
    set: IllustrationSet;
    file: string;
    id: "cloud-clean";
    label: "클라우드";
    concept: "infrastructure";
    tags: readonly ["클라우드", "업로드", "인프라"];
} | {
    set: IllustrationSet;
    file: string;
    id: "handshake-clean";
    label: "협업 · 합의";
    concept: "operations-handover";
    tags: readonly ["협업", "합의", "파트너"];
} | {
    set: IllustrationSet;
    file: string;
    id: "puzzle-clean";
    label: "연계 · 통합";
    concept: "integration";
    tags: readonly ["연계", "통합", "결합"];
} | {
    set: IllustrationSet;
    file: string;
    id: "flag-clean";
    label: "완주 · 오픈";
    concept: "milestone";
    tags: readonly ["완주", "오픈", "마일스톤"];
} | {
    set: IllustrationSet;
    file: string;
    id: "hourglass-clean";
    label: "시간 · 기한";
    concept: "time-limit";
    tags: readonly ["시간", "기한", "일정"];
} | {
    set: IllustrationSet;
    file: string;
    id: "compass-clean";
    label: "전략 방향";
    concept: "strategy";
    tags: readonly ["전략", "방향", "나침반"];
} | {
    set: IllustrationSet;
    file: string;
    id: "folder-clean";
    label: "자료 · 산출물";
    concept: "deliverable";
    tags: readonly ["자료", "폴더", "산출물"];
} | {
    set: IllustrationSet;
    file: string;
    id: "megaphone-clean";
    label: "공지 · 홍보";
    concept: "notice";
    tags: readonly ["공지", "홍보", "안내"];
})[];

export declare type IllustrationId = typeof illustrationAssets[number]['id'];

export declare const illustrationIds: ("next" | "organization" | "data-migration" | "people" | "quality" | "schedule" | "verified" | "converted-data" | "understanding" | "strategy" | "staffing" | "risk" | "security" | "training" | "deliverable" | "stabilization" | "maintenance" | "integration" | "infrastructure" | "testing" | "requirements-traceability" | "evaluation-criteria" | "budget-cost" | "data-quality" | "user-experience" | "ai-assistant" | "knowledge-search" | "operations-handover" | "legacy-server" | "system-blocks" | "analytics-review" | "workflow-design" | "performance-target" | "project-lead" | "business-design-team" | "development-integration-team" | "quality-assurance-team" | "cloud-service" | "api-connection" | "document-search" | "approval-workflow" | "calendar-notice" | "people-matte" | "quality-matte" | "ai-assistant-matte" | "strategy-compass" | "standards-book" | "data-server" | "security-shield" | "insight-idea" | "milestone-calendar" | "goal-target" | "collaboration" | "organization-chart" | "growth-chart" | "system-settings" | "deliverable-docs" | "analysis-search" | "training-cap" | "portal-dashboard" | "roadmap-route" | "integration-puzzle" | "operations-support" | "evaluation-review" | "migration-transfer" | "doc-search-soft" | "data-check-soft" | "monitor-gear-soft" | "cycle-coins-soft" | "doc-check-soft" | "gear-play-soft" | "lock-shield-soft" | "bar-chart-soft" | "team-soft" | "org-tree-soft" | "notepad-pen-soft" | "growth-arrow-soft" | "user-gear-soft" | "chart-flag-soft" | "cap-book-soft" | "user-star-soft" | "walking-path-soft" | "walking-path-matte" | "award-ribbon-soft" | "award-ribbon-matte" | "chat-bubbles-soft" | "chat-bubbles-matte" | "server-hourglass-soft" | "server-hourglass-matte" | "hourglass-soft" | "hourglass-matte" | "data-sync-soft" | "data-sync-matte" | "blueprint-pen-soft" | "blueprint-pen-matte" | "dashboard-check-soft" | "dashboard-check-matte" | "people-network-soft" | "people-network-matte" | "final-cutover-soft" | "final-cutover-matte" | "calendar-soft" | "calendar-matte" | "institution-soft" | "institution-matte" | "trophy-soft" | "trophy-matte" | "headset-soft" | "headset-matte" | "finish-flag-soft" | "finish-flag-matte" | "shield-lock-matte" | "lightbulb-soft" | "compass-soft" | "target-soft" | "control-tower-soft" | "person-bust-soft" | "team-bust-soft" | "laptop-code-soft" | "laptop-docs-soft" | "control-hub-soft" | "monitor-analytics-soft" | "certificate-doc-soft" | "printer-soft" | "schedule-mail-soft" | "db-stack-soft" | "clipboard-star-soft" | "doc-cubes-soft" | "calendar-pencil-soft" | "target-bars-soft" | "check-badge-soft" | "arrow-right-soft" | "server-timer-soft" | "ai-assistant-navy" | "analysis-search-navy" | "collaboration-navy" | "data-server-navy" | "deliverable-docs-navy" | "evaluation-review-navy" | "goal-target-navy" | "growth-chart-navy" | "insight-idea-navy" | "integration-puzzle-navy" | "migration-transfer-navy" | "milestone-calendar-navy" | "operations-support-navy" | "organization-chart-navy" | "people-navy" | "portal-dashboard-navy" | "quality-navy" | "roadmap-route-navy" | "security-shield-navy" | "standards-book-navy" | "strategy-compass-navy" | "system-settings-navy" | "training-cap-navy" | "doc-check-clean" | "gear-play-clean" | "lock-shield-clean" | "data-check-clean" | "monitor-gear-clean" | "growth-bars-clean" | "team-clean" | "calendar-clean" | "target-clean" | "lightbulb-clean" | "chat-clean" | "doc-search-clean" | "lightning-clean" | "award-clean" | "building-clean" | "percent-badge-clean" | "org-tree-clean" | "clipboard-check-clean" | "graduation-cap-clean" | "headset-clean" | "cloud-clean" | "handshake-clean" | "puzzle-clean" | "flag-clean" | "hourglass-clean" | "compass-clean" | "folder-clean" | "megaphone-clean")[];

declare type IllustrationSet = 'matte' | 'soft' | 'clean' | 'studio' | 'glass';

declare interface LayoutEntry {
    id: string;
    name: string;
    group: LibraryGroup;
    relation: string;
    purpose: string;
    capacity: string;
    required: string[];
    optional: string[];
    rules: string[];
    renderer: 'manuscript' | 'agenda' | 'strategy' | 'comparison' | 'diagram' | 'detailed' | 'chapter' | 'section-cover';
    height: number;
    props: Record<string, unknown>;
}

declare type LibraryGroup = '원문 템플릿' | '공통 프레임' | '시작·전환' | '핵심 설명' | '수행 방법' | '수행 관리' | '근거 제시';

/**
 * 소비 앱(제안서 작성 앱 등)에 공개하는 발표 레이아웃 목록.
 * - id는 Storybook 레이아웃 갤러리 id를 그대로 공개 키로 쓴다.
 * - content는 렌더러 컴포넌트 props 그대로다. 필드 경로(path)는 content 기준 점 표기다.
 * - 같은 필드 정의를 편집 폼·AI 입력·검사에 함께 쓴다.
 */
export declare const PRESENTATION_SCHEMA_VERSION = 1;

/** Resolve bundled public assets under the configured (or Storybook) base, leaving user URLs intact. */
export declare function presentationAssetUrl(src: string, base?: string): string;

export declare const presentationCanvas: {
    readonly width: 1040;
    readonly height: 720;
};

export declare interface PresentationLayout {
    id: string;
    name: string;
    group: LayoutEntry['group'];
    relation: string;
    purpose: string;
    capacity: string;
    rules: string[];
    renderer: LayoutEntry['renderer'];
    canvas: {
        width: number;
        height: number;
    };
    schemaVersion: number;
    fields: FieldSpec[];
    /** 디자인 검토용 예시. 실제 RFP 근거가 아니다 */
    sample: Record<string, unknown>;
}

export declare const presentationLayoutById: Record<string, PresentationLayout>;

export declare const presentationLayouts: PresentationLayout[];

export declare const PresentationSlide: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
page: number;
interactive: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
host: HTMLDivElement;
}, HTMLDivElement>;

/**
 * 소비 앱에서 발표 에셋(/presentation/...)을 서빙하는 기준 경로를 지정한다.
 * 예: 앱이 에셋을 `/vendor/ispark/presentation/...`에 두었다면 `setPresentationAssetBase('/vendor/ispark/')`.
 * 지정하지 않으면 빌드 시점의 BASE_URL(Storybook 배포 경로)을 사용한다.
 */
export declare function setPresentationAssetBase(base: string | undefined): void;

/** 고정값을 채운 사본을 돌려준다. 원본은 바꾸지 않는다 */
export declare function withFixedContent(layoutId: string, content: Record<string, unknown>): Record<string, unknown>;

export { }
