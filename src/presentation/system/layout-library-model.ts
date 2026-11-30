import {manuscriptLayouts} from './manuscript-layouts'
import {chapterLayouts} from './chapter-layout-library'
import {sectionCoverLayouts} from './section-cover-layouts'
import {detailedLayouts} from './detailed-layout-library'
import type {IllustrationId} from './illustration-assets'
import {processLayoutRules} from './process-layout-rules'

export type DiagramKind = 'process'|'architecture'|'timeline'|'cover'|'section'|'closing'|'metrics'|'trace'|'organization'|'risk'|'evidence'|'table'|'screen'|'hierarchy'|'role-screens'|'cycle'|'coverage'
export type ProposalPictogram = 'goal'|'evaluation'|'department'|'individual'|'solidGoal'|'solidEvaluation'|'solidDepartment'|'solidIndividual'
export interface DiagramItem { illustration?:string; badge?:string; point?:{x:number;y:number}; screen?:{src:string;alt:string}; phrases?:string[]; pictogram?:ProposalPictogram; title:string; body:string; detail?:string; icon?:IllustrationId; value?:string; highlight?:string; stageLabel?:string; category?:string; question?:string; accent?:string; outcome?:string; footerLabel?:string }
export interface DiagramData {
  support?: {
    variant: 'cards' | 'rows'
    items: {title:string; text:string; highlight?:string; icon?:IllustrationId}[]
  }
  evidenceVariant?:'illustrated-flow'
  coverage?: {
    categories: string[]
    rows: {label:string; values:number[]}[]
    analysisTitle:string
    trend?: {label:string; value:number}[]
  }
  processVariant?:'cards'|'rows'|'ribbon';
  /** Optional return direction beneath process cards. */
  reverseLabel?:string;
  continuesProcess?:boolean;
  optionSubtitles?:string[]; optionVisuals?:('sequence'|'single'|'none')[];
  coverEmphasis?:string; cycleLabel?:string;
  metricVariant?:'primary'|'equal';
  primaryMetricIndex?:number;
  highlightLast?:boolean; outputLabel?:string; criteriaLabel?:string;
  traceVariant?:'flow'|'cards'; emphasisColor?:string; takeawayHighlight?:string;
  kind:DiagramKind; title:string; section:string; subtitle:string; subtitleHighlight?:string; takeaway?:string;
  items:DiagramItem[]; headers?:string[]; number?:string;
  /** 하단 요약 원문 속 강조 구절, 시스템 열 순서 */
  laneTakeawayHighlights?:string[];
  layers?:{label:string; nodes:{id:string;label:string;icon?:IllustrationId;lineIcon?:string}[]}[];
  connections?:{from:string;to:string;label:string}[];
  months?:string[]; tracks?:{label:string;start:number;end:number;milestone:string;icon?:IllustrationId}[];
  screen?:{src:string;alt:string};
}
export type LibraryGroup='원문 템플릿'|'공통 프레임'|'시작·전환'|'핵심 설명'|'수행 방법'|'수행 관리'|'근거 제시'
export interface LayoutEntry {
  id:string; name:string; group:LibraryGroup; relation:string; purpose:string;
  capacity:string; required:string[]; optional:string[]; rules:string[];
  renderer:'manuscript'|'agenda'|'strategy'|'comparison'|'diagram'|'detailed'|'chapter'|'section-cover'; height:number;
  props:Record<string,unknown>;
}
export const sampleSource='디자인 검토용 가상 예시 · 실제 RFP 근거 아님'
const entry=(id:string,name:string,group:LibraryGroup,relation:string,purpose:string,capacity:string,required:string[],rules:string[],data:DiagramData):LayoutEntry=>({
  id,name,group,relation,purpose,capacity,required,optional:['부제','핵심 메시지','배경 이미지'],rules,renderer:'diagram',height:720,props:{data},
})
const common={section:'제안발표 / 디자인 예시',subtitle:'내용과 그래픽을 분리한 재사용 레이아웃',takeaway:'',items:[]}
export const layoutLibrary:LayoutEntry[]=[
 {id:'parallel-message-cards',name:'병렬 메시지 카드 · 하단 강조형',group:'핵심 설명',relation:'병렬',purpose:'전략·기능·추진 방향·기대 효과처럼 동등한 항목의 핵심 내용을 설명합니다.',capacity:'2–6개 항목 · 카드당 최대 4개 구절',required:['항목명(title)','설명(body)'],optional:['세부 구절(phrases)','강조 구절(highlight)','분류(category)','하단 문구(outcome)','하단 라벨(footerLabel 또는 criteriaLabel)','아이콘(icon)','강조색(accent)'],rules:['하단 문구는 효과·산출물·적용 기준 등 용도에 맞게 작성합니다.','하단 문구가 없으면 해당 영역을 표시하지 않습니다.','순서·일정·수치 비교는 전용 레이아웃을 사용합니다.'],renderer:'diagram',height:720,props:{data:{kind:'evidence',section:'추진 방향 / 핵심 메시지',title:'자료 취합부터 개선 과제 확정까지',subtitle:'정보·업무·성과를 같은 기준으로 연결합니다.',takeaway:'각 항목의 핵심 내용과 기대 효과를 함께 전달합니다.',takeawayHighlight:'핵심 내용과 기대 효과',criteriaLabel:'기대 효과',items:[
  {title:'자료 취합', body:'원본과 이력을 모읍니다.', phrases:['원본 위치 기록','수집 시점 표시','변경 이력 보관'], highlight:'수집 시점', footerLabel:'산출물', outcome:'출처 목록', icon:'data-migration'},
  {title:'기준 정리', body:'부서별 기준을 맞춥니다.', phrases:['항목명 대조','기준일 통일','예외 사유 기록'], highlight:'기준일 통일', footerLabel:'산출물', outcome:'공통 기준표', icon:'integration'},
  {title:'결과 검토', body:'같은 기준으로 결과를 확인합니다.', phrases:['누락 항목 점검','차이 재확인','검토자 서명'], highlight:'차이 재확인', footerLabel:'산출물', outcome:'검토 기록', icon:'verified'},
  {title:'후속 조치', body:'검토 결과를 업무에 반영합니다.', phrases:['담당자 지정','기한 합의','처리 결과 기록'], highlight:'담당자 지정', footerLabel:'산출물', outcome:'조치 계획', icon:'performance-target'},
]}}},
 {id:'strategy-sources',name:'자료·근거 카드 · 역할 강조',group:'근거 제시',relation:'병렬',purpose:'동등한 자료의 역할과 전략에 연결할 기준을 비교합니다.',capacity:'3개 자료 · 핵심 문구 2줄',required:['자료명(title)','핵심 역할(detail)','설명(body)'],optional:['관점(category)','연결 기준(question)','카드 색상(accent)','아이콘(icon)','요약 강조(takeawayHighlight)'],rules:['자료 간 순서가 없으므로 화살표를 사용하지 않습니다.','핵심 문구는 두 줄 이내로 작성합니다.','세 자료는 동등한 비중으로 표시합니다.'],renderer:'diagram',height:720,props:{data:{kind:'evidence',title:'전략 수립에 사용하는 세 가지 자료',section:'02 / 전략 수립',subtitle:'선택한 중점과 채택한 과제를 중심으로 관련 자료를 묶습니다.',takeaway:'제공 자료의 주장과 입증된 수행 역량을 구분합니다.',takeawayHighlight:'주장과 입증된 수행 역량',items:[{title:'고객 과제',category:'고객 관점',detail:'해결해야 할\n문제',body:'채택·조건부 채택한\n니즈와 리스크',question:'무엇을 해결할 것인가',icon:'understanding'},{title:'사업 기준',category:'사업 관점',detail:'지켜야 할\n범위',body:'관련 요구사항·평가기준\n작성지침과 원문 근거',question:'어떤 기준을 충족할 것인가',icon:'deliverable'},{title:'자사와 경쟁사',category:'경쟁 관점',detail:'차별화의\n근거',body:'등록 자료의 관련 구절\n강점·약점과 확인 조건',question:'무엇으로 차별화할 것인가',icon:'strategy'}]}}},
 {id:'focus-process',name:'단계형 프로세스 · 최종 판단 강조',group:'수행 방법',relation:'순서',purpose:'자료 준비부터 검증과 최종 판단까지의 흐름을 보여줍니다.',capacity:'3–4단계',required:['단계명','본문','산출물'],optional:['단계 라벨(stageLabel)','마지막 단계 강조(highlightLast)','요약 강조 구절(takeawayHighlight)'],rules:['단계 라벨은 짧게 작성합니다.','마지막 단계 강조가 필요 없으면 highlightLast를 false로 지정합니다.','병렬 자료 비교에는 화살표가 없는 카드 레이아웃을 사용합니다.'],renderer:'diagram',height:720,props:{data:{kind:'process',section:'01 / 중점 찾기',title:'중점 찾기: 고객의 변화를 먼저 찾습니다',subtitle:'RFP 전체를 주자료로 읽고, 기존 분석 결과를 참고합니다.',highlightLast:true,takeaway:'중점 찾기에는 자사 강점·약점과 창작 규칙을 넣지 않습니다.',takeawayHighlight:'자사 강점·약점과 창작 규칙',items:[{title:'자료 준비',stageLabel:'INPUT',body:'RFP 전체 본문과\n기존 분석 결과',detail:'페이지·근거 ID',icon:'deliverable'},{title:'AI 분석',stageLabel:'ANALYSIS',body:'사업 범위와\n핵심 변화 도출',detail:'중점 후보 2~3개',icon:'understanding'},{title:'코드 검증',stageLabel:'VALIDATION',body:'형식·근거·인용문과\n범위 설명 확인',detail:'검증된 후보',icon:'quality'},{title:'담당자 선택',stageLabel:'DECISION',body:'선정 이유와 원문을\n대조해 중점 선택',detail:'다음 단계의 기준',icon:'verified'}]}}},
 ...sectionCoverLayouts,
 {id:'course-agenda',name:'풍경 분할 목차',group:'시작·전환',relation:'목록',purpose:'발표의 전체 흐름과 장 구성을 안내합니다.',capacity:'3–8개 장',required:['장 제목','장별 이름·설명'],optional:['장 번호','항목 수 표시','배경'],rules:['장 수는 입력 데이터에서 계산합니다.','장명은 두 줄 이내로 작성합니다.','홀수인 마지막 항목은 전체 폭을 사용합니다.'],renderer:'agenda',height:720,props:{title:'오늘 함께 걸을\n일곱 구간의 길',sectionLabel:'코스 안내',background:'/presentation/jeju-horizon-v1.png',source:sampleSource,page:1,items:[{section:'시점',title:'사업의 이해',description:'현황과 추진 방향'},{section:'1코스',title:'재구축 전략·방법론',description:'수행 전략과 단계별 접근'},{section:'2코스',title:'컨설팅·제도 반영',description:'제도의 취지를 시스템으로'},{section:'3코스',title:'성과관리 구현',description:'목표와 실적의 연결'},{section:'4코스',title:'인사포털 구현',description:'업무 기준에 맞춘 설계'},{section:'5코스',title:'조직·일정·품질·운영',description:'수행 계획과 운영 지원'},{section:'종점',title:'요약과 추가 제안',description:'핵심 제안의 정리'}]}},
 {id:'strategy-cards',name:'입체 전략 카드',group:'핵심 설명',relation:'병렬',purpose:'동등한 중요도의 전략을 설명합니다.',capacity:'2–6개 카드',required:['제목','카드별 주제·본문·결과'],optional:['입체 아이콘','하단 메시지'],rules:['동등한 전략 사이에는 진행 화살표를 사용하지 않습니다.','본문은 카드당 두 줄을 권장합니다.','4개 이상은 두 줄로 배치합니다.'],renderer:'strategy',height:1040*1042/1510,props:{width:1040,section:'추진 방향 / 핵심 전략',titleBefore:'다섯 가지',titleEmphasis:'추진 방향',titleAfter:'',subtitle:'데이터 · 업무 · 성과를 같은 기준으로 연결',takeaway:'정보와 업무를 연결해 실행 결과를 확인합니다',takeawayLabel:'추진 방향',source:sampleSource,page:2,showConnectors:false,items:[{category:'데이터 기반',headline:'신뢰할 수 있는 정보',body:'분산된 정보를 모아\n같은 기준으로 관리',outcome:'판단을 돕는 정보',artwork:'server',outcomeIcon:'data-migration'},{category:'업무의 연결',headline:'일관된 업무 흐름',body:'부서 간 절차를 연결해\n협업의 기반 마련',outcome:'함께 일하는 방식',artwork:'system',outcomeIcon:'workflow'},{category:'성과의 확인',headline:'실행 결과의 가시화',body:'목표와 결과를 비교해\n개선 방향을 확인',outcome:'다음 실행의 근거',artwork:'analytics',outcomeIcon:'performance'},{category:'접근 통제',headline:'역할별 권한',body:'역할에 맞게 접근 범위 설정',outcome:'권한 관리',artwork:'system',outcomeIcon:'security',badge:'설정 변경'},{category:'운영 인수',headline:'지속적인 개선',body:'검토 의견을 다음 과제로 연결',outcome:'운영 개선',artwork:'analytics',outcomeIcon:'performance'}]}},
 {id:'current-target',name:'현재 → 목표 비교',group:'핵심 설명',relation:'대비',purpose:'같은 대상의 현재 상태와 목표를 나란히 비교합니다.',capacity:'2–6개 비교 행',required:['대상','현재','목표','목표 설명'],optional:['열 이름','아이콘','색상 테마'],rules:['한 행에는 같은 대상의 현재와 목표를 넣습니다.','현재와 목표의 비교 기준을 일치시킵니다.','항목이 많을 때는 각 행의 설명을 두 줄 이내로 작성합니다.'],renderer:'comparison',height:1040*1024/1536,props:{width:1040,section:'추진 방향 / 업무 개선',title:'현재의 과제와',emphasis:'목표 상태',subtitle:'정보 · 업무 · 성과를 같은 기준으로 비교',headers:['개선 대상','현재','목표'],source:sampleSource,page:3,takeawayLabel:'목표 상태',takeaway:'같은 정보와 기준으로 업무를 연결합니다',rows:[{label:'정보',current:'부서별로 분산된\n업무 자료와 이력',result:'정보의 통합 관리',detail:'같은 기준으로 조회',artwork:'data'},{label:'업무',current:'담당자마다 다른\n처리 절차와 방식',result:'표준 절차의 적용',detail:'업무 단계별 기준 정립',artwork:'system'},{label:'성과',current:'수작업으로 집계하는\n주요 업무 지표',result:'성과 현황의 공유',detail:'지표 기반 개선점 확인',artwork:'performance'},{label:'권한',current:'개별 신청과 수기 검토',result:'역할 기반 승인',detail:'권한 변경 이력 확인',artwork:'system'}]}},
 entry('delivery-process','단계형 프로세스','수행 방법','순서','활동과 산출물을 단계별로 연결합니다.','3–4단계',['단계명','활동','산출물'],['화살표는 실행 순서를 뜻합니다.','단계별 산출물은 한 줄로 작성합니다.'],{...common,kind:'process',title:'설계부터 검증까지',subtitle:'단계별 활동과 산출물을 연결한 수행 절차',takeaway:'각 단계의 결과를 다음 단계의 입력으로 연결합니다',items:[{title:'분석',body:'현황과 요구사항\n확인',detail:'요구사항 목록',icon:'understanding'},{title:'설계',body:'화면·데이터·절차\n상세 설계',detail:'상세 설계서',icon:'workflow-design'},{title:'구현',body:'기능 구현과\n단위 시험',detail:'구현 결과',icon:'integration'},{title:'검증',body:'요구사항별\n충족 여부 확인',detail:'검증 결과서',icon:'quality'}]}),
 entry('system-architecture','시스템 구성도','수행 방법','구조','계층별 구성요소와 명시적인 연결 관계를 보여줍니다.','3계층 · 계층당 2–4노드',['계층','노드 ID·이름','연결 출발·도착'],['연결선은 입력한 관계만 표시합니다.','연결 라벨은 10자 이내로 작성합니다.','복잡한 연결은 상세 구성도로 분리합니다.'],{...common,kind:'architecture',title:'연결된 시스템 구조',takeaway:'업무 요청은 업무 데이터로, 실적 조회는 이력·증빙으로, 연계 관리는 연계 데이터로 이어집니다.',laneTakeawayHighlights:['업무 데이터','이력·증빙','연계 데이터'],subtitle:'채널 · 서비스 · 데이터의 구성과 연결',layers:[{label:'채널',nodes:[{id:'portal',label:'업무 포털',icon:'legacy-server'},{id:'mobile',label:'모바일 업무',icon:'people'},{id:'admin',label:'관리자',icon:'staffing'}]},{label:'서비스',nodes:[{id:'hr',label:'인사 서비스',icon:'organization'},{id:'performance',label:'성과 서비스',icon:'performance-target'},{id:'link',label:'연계 서비스',icon:'integration'}]},{label:'data',nodes:[{id:'db',label:'업무 데이터',icon:'data-migration'},{id:'history',label:'이력·증빙',icon:'deliverable'},{id:'external',label:'연계 데이터',icon:'converted-data'}]}],connections:[{from:'portal',to:'hr',label:'업무 요청'},{from:'mobile',to:'performance',label:'실적 조회'},{from:'admin',to:'link',label:'연계 관리'},{from:'hr',to:'db',label:'저장·조회'},{from:'performance',to:'history',label:'증빙 조회'},{from:'link',to:'external',label:'데이터 교환'}]}),
 entry('delivery-schedule','수행 일정 · 간트','수행 관리','시간','작업 기간과 완료 지점을 시간축으로 표시합니다.','4–8개월 · 1–5개 작업',['월 목록','작업명','시작·종료 월'],['시작·종료는 1부터 세는 월 번호입니다.','막대 너비는 기간에 비례합니다.','예시 일정은 실제 수행 기간이 아닙니다.'],{...common,kind:'timeline',title:'단계별 수행 일정',subtitle:'작업의 기간과 완료 지점을 함께 확인',months:['1개월','2개월','3개월','4개월','5개월','6개월'],tracks:[{label:'분석',start:1,end:2,milestone:'분석 완료'},{label:'설계',start:2,end:3,milestone:'설계 완료'},{label:'구현',start:3,end:5,milestone:'개발 완료'},{label:'검증',start:5,end:6,milestone:'검증 완료'}],takeaway:'단계별 완료 기준과 전체 일정을 함께 관리합니다'}),
 entry('scenic-cover','풍경 표지','시작·전환','표지','사업명과 제안의 핵심 방향을 전달합니다.','제목 2줄',['사업명','제안 제목'],['제목은 최대 두 줄을 권장합니다.','제출용 로고·문서 구분은 사업 규정에 맞춰 추가합니다.'],{...common,kind:'cover',coverEmphasis:'하나의 흐름으로',title:'사람과 성과를\n하나의 흐름으로',section:'JDC · 제안발표 디자인 예시',subtitle:'인사포털 및 성과관리 시스템 재구축',takeaway:'데이터 · 제도 · 성과의 연결'}),
 entry('chapter-divider','장 구분','시작·전환','전환','새로운 장의 주제와 범위를 안내합니다.','주제 1개',['장 번호','장명','설명'],['긴 설명은 다음 본문 장표로 이동합니다.'],{...common,kind:'section',number:'01',title:'재구축 전략과 방법론',section:'첫 번째 코스',subtitle:'수행 단계와 주요 산출물을 연결합니다'}),
 entry('closing-promises','핵심 제안 요약','시작·전환','요약','앞에서 설명한 핵심 방향을 정리합니다.','2–6개 메시지',['메시지','설명'],['새로운 실적이나 검증하지 않은 약속을 추가하지 않습니다.'],{...common,kind:'closing',title:'제안의 핵심을 다시 확인합니다',subtitle:'데이터 기준, 업무 절차, 성과 확인의 추진 약속',items:[{title:'데이터의 연결',body:'업무 이력을 같은 기준으로 관리',icon:'data-migration'},{title:'제도의 구현',body:'기준을 화면과 절차에 반영',icon:'workflow-design'},{title:'성과의 확인',body:'목표와 실행 결과를 연결',icon:'performance-target'},{title:'접근 보호',body:'역할에 맞는 권한으로 접근',icon:'security'},{title:'운영 인수',body:'점검 결과를 담당자에게 전달',icon:'maintenance'}]}),
 entry('key-metrics','핵심 수치','핵심 설명','지표','핵심 달성률과 보조 수치 2개를 함께 제시합니다.','대표 1개 + 보조 2개 또는 동등 지표 3–4개',['값·단위','지표명','산정 근거'],['숫자는 근거 확인 후 사용합니다.','예시의 숫자를 실제 제안 수치로 사용하지 않습니다.','primaryMetricIndex로 핵심 지표를 선택합니다(기본 2). 0~100% 값에만 달성률 링을 표시합니다.'],{...common,kind:'metrics',primaryMetricIndex:2,title:'수치로 확인하는 수행 현황',subtitle:'가상 데이터로 보는 지표 배치 예시',takeaway:'검토 대상과 반영 결과를 같은 기준으로 확인합니다',items:[{title:'검토 요구사항',value:'120건',body:'검토 목록 기준 · 예시',icon:'deliverable'},{title:'반영 완료',value:'96건',body:'설계 반영 기준 · 예시',icon:'verified'},{title:'요구사항 반영률',value:'80%',body:'96 ÷ 120 · 예시'}]}),
 entry('requirement-trace','요구사항 추적표','수행 방법','추적','원문·설계·검증을 같은 행에서 추적합니다.','3개 행',['원문 항목','설계 반영','검증 방법'],['각 행에 실제 근거 식별자를 함께 기록합니다.','설계와 검증이 동일한 요구사항을 다뤄야 합니다.'],{...common,kind:'trace',title:'원문에서 설계와 검증까지',headers:['요구사항','설계 반영','검증 방법'],items:[{title:'업무 기준',body:'화면·처리 절차에 반영',detail:'원문과 결과 대조'},{title:'데이터 기준',body:'항목·코드 정의에 반영',detail:'정의와 데이터 비교'},{title:'승인 기준',body:'승인 단계·역할 설정',detail:'시나리오별 처리 확인'}],takeaway:'반영 위치와 검증 결과를 같은 기록으로 관리합니다'}),
 entry('delivery-team','수행조직','수행 관리','위계','책임자와 수행팀의 역할을 설명합니다.','책임자 1명 · 팀 2–6개',['책임자','팀명','역할'],['선은 보고 관계를 뜻합니다.','인력 실명은 해당 제출 규정에 따라 표시합니다.'],{...common,kind:'organization',title:'역할과 책임이 명확한 수행조직',subtitle:'프로젝트 책임자를 중심으로 분야별 역할을 배분',items:[{title:'프로젝트 책임자',body:'통합 관리 · 의사결정',icon:'staffing'},{title:'업무·설계팀',body:'요구사항 분석\n업무·화면 설계',icon:'workflow-design'},{title:'개발·연계팀',body:'기능 구현\n데이터·시스템 연계',icon:'integration'},{title:'품질·검증팀',body:'시험 계획\n결함·품질 관리',icon:'quality'},{title:'데이터팀',body:'원천 분석\n이관 대사',icon:'data-migration'},{title:'운영지원팀',body:'인수 교육\n문의 대응',icon:'maintenance'}]}),
 entry('risk-response','위험과 대응','수행 관리','대응','위험별 영향과 대응 방안을 연결합니다.','2–6개 위험',['위험','영향','대응'],['위험과 대응을 일대일로 연결합니다.','추정 영향은 확정 사실과 구분합니다.'],{...common,kind:'risk',title:'주요 위험과 대응 방향',headers:['위험 요인','예상 영향','대응 방향'],items:[{title:'원천 데이터 누락',body:'이관 결과 불일치',detail:'사전 진단·대사 검증'},{title:'요구사항 변경',body:'범위·일정 변동',detail:'변경 영향 검토·승인'},{title:'연계 지연',body:'통합 시험 지연',detail:'연계 일정 사전 협의'},{title:'권한 과다',body:'접근 범위 확대',detail:'역할별 권한 점검'},{title:'인수 누락',body:'운영 대응 지연',detail:'담당자별 인수 확인'}]}),
 entry('project-evidence','실적 · 근거 카드','근거 제시','근거','프로젝트 경험과 적용 가능한 근거를 정리합니다.','2–6개 사례',['사업명','수행 범위','근거'],['실제 수행 실적만 입력합니다.','발주처 공개 범위와 블라인드 규정을 확인합니다.'],{...common,kind:'evidence',title:'경험과 근거를 함께 제시합니다',subtitle:'아래 사례는 레이아웃 검토를 위한 가상 예시',items:[{title:'업무 포털 구축',body:'화면·승인 절차 설계',detail:'화면 설계서',category:'근거 자료 예시',icon:'legacy-server'},{title:'데이터 통합',body:'기준 정비·이관 검증',detail:'이관 대사표',category:'근거 자료 예시',icon:'data-migration'},{title:'성과관리 구축',body:'목표·실적 관리 구현',detail:'기능 검수 기록',category:'근거 자료 예시',icon:'performance-target'},{title:'권한 체계 정비',body:'역할별 권한 구성',detail:'권한 점검표',category:'근거 자료 예시',icon:'security'}]}),
 entry('option-table','대안 비교표','근거 제시','비교','동일한 평가 기준으로 대안을 비교합니다.','3개 기준 · 2개 대안',['비교 기준','대안 A','대안 B'],['같은 단위·범위로 비교합니다.','선정 이유는 근거와 함께 설명합니다.'],{...common,kind:'table',title:'같은 기준으로 비교하는 대안',headers:['비교 기준','대안 A','대안 B'],items:[{title:'전환 방식',body:'단계별 전환',detail:'일괄 전환'},{title:'운영 방식',body:'기존·신규 병행',detail:'전환 시점 일원화'},{title:'확인 사항',body:'단계 간 연계 관리',detail:'전환 시점 집중 검증'}]}),
 entry('screen-explanation','화면 · 기능 설명','근거 제시','주석','화면 이미지와 주요 기능 설명을 함께 배치합니다.','화면 1개 · 설명 2–6개 · 위치 표시 최대 5개',['화면 이미지·대체 텍스트','기능 설명'],['위치 표시는 이미지 원본 기준의 백분율 좌표를 사용합니다.','실제 화면 이미지를 입력하면 원본 비율을 유지합니다.'],{...common,kind:'screen',title:'경영평가 화면에서 확인하는 다섯 영역',subtitle:'화면의 번호와 오른쪽 기능 설명을 함께 확인합니다.',screen:{src:'/presentation/samples/assessment.png',alt:'경영평가 화면 구성 예시'},items:[
 {title:'조회 조건',body:'연도와 부서를 선택합니다.',point:{x:94,y:24}},
 {title:'총괄표',body:'부문별 목표와 상태를 확인합니다.',point:{x:92,y:49}},
 {title:'추이',body:'기간별 평가 흐름을 비교합니다.',point:{x:47,y:72}},
 {title:'과제 현황',body:'진행 중인 과제를 확인합니다.',point:{x:94,y:72}},
 {title:'지적사항',body:'검토 의견과 후속 조치를 봅니다.',point:{x:94,y:89}},
 ]}),
]
const scenicCover=layoutLibrary.find(entry=>entry.id==='scenic-cover')!
scenicCover.props.background='/presentation/samples/jeju-sunset.webp'
scenicCover.props.source='배경 사진: JDC 제안요약서 원본 1쪽 · 제목은 레이아웃 예시'
layoutLibrary.forEach((entry,index)=>{entry.props.page=index+1})
export const libraryGroups:LibraryGroup[]=['원문 템플릿','공통 프레임','시작·전환','핵심 설명','수행 방법','수행 관리','근거 제시']

export function validateDiagram(data:DiagramData) {
 const count=data.items.length
 if(!data.title.trim()||data.title.length>48)throw Error('제목은 1–48자로 작성하세요.')
 const bounds:Partial<Record<DiagramKind,[number,number]>>={process:[3,4],closing:[2,6],metrics:data.metricVariant==='equal'?[3,4]:[3,3],trace:[3,3],organization:[3,7],risk:[2,6],evidence:[2,6],table:[3,3],screen:[2,6],'role-screens':[2,3],cycle:[4,5]}
 const range=data.kind==='process'&&data.processVariant && data.processVariant!=='cards'?[3,6]:bounds[data.kind];if(range&&(count<range[0]||count>range[1]))throw Error(`${data.kind}: ${range.join('–')}개 항목이 필요합니다.`)
 for(const item of data.items){if(!item.title.trim()||item.title.length>20||item.body.length>60||(item.detail?.length??0)>35)throw Error('항목의 제목·본문·설명 길이를 줄이거나 장표를 나누세요.')}
 if(data.support && data.support.items.length > 3)
   throw Error('하단 영역은 최대 3개 항목을 지원합니다.')
 if(data.items.some(item => (item.phrases?.length ?? 0) > 4))
   throw Error('카드의 세부 구절은 최대 4개입니다.')
 if(data.kind==='coverage'){
  const coverage=data.coverage
  if(!coverage || !coverage.analysisTitle.trim() || coverage.categories.length<2 || coverage.categories.length>4 ||
     coverage.rows.length<1 || coverage.rows.length>3 || count<1 || count>3)
   throw Error('커버리지에는 분류 2–4개, 비율 행 1–3개, 분석 항목 1–3개가 필요합니다.')
  for(const row of coverage.rows){
   if(row.values.length!==coverage.categories.length || row.values.some(value=>!Number.isFinite(value)||value<0) ||
      Math.abs(row.values.reduce((sum,value)=>sum+value,0)-100)>0.01) throw Error('행별 비율 합계는 100%여야 합니다.')
  }
  if(coverage.trend && (coverage.trend.length<2 || coverage.trend.length>12 || coverage.trend.some(point=>!point.label.trim()||!Number.isFinite(point.value))))
   throw Error('추이는 이름과 값이 있는 2–12개 시점이 필요합니다.')
 }
 if(data.kind==='screen'){
  const points=data.items.flatMap(item=>item.point?[item.point]:[])
  if(points.length>5 || points.some(p=>![p.x,p.y].every(v=>Number.isFinite(v)&&v>=0&&v<=100)))throw Error('화면 표시는 최대 5개이며 좌표는 0–100%입니다.')
 }
 if(data.kind==='role-screens' && data.items.some(item=>!item.screen?.src||!item.screen.alt))throw Error('각 역할의 화면 이미지와 대체 텍스트가 필요합니다.')
 if(data.kind==='timeline'){
  const months=data.months?.length??0
  if(months<4||months>8||!data.tracks?.length||data.tracks.length>5)throw Error('일정은 4–8개월, 1–5개 작업을 지원합니다.')
  for(const t of data.tracks){
   if(!Number.isInteger(t.start)||!Number.isInteger(t.end)||t.start<1||t.end>months||t.start>t.end)throw Error('시작·종료 월이 유효하지 않습니다.')
   if(!t.label.trim()||t.label.length>8||t.milestone.length>5)throw Error('작업명은 8자, 완료 라벨은 5자 이내로 작성하세요.')
  }
 }
 if(data.kind==='architecture'||data.kind==='hierarchy'){
  const hierarchy=data.kind==='hierarchy'
  if(!data.layers || data.layers.length<3 || data.layers.length>(hierarchy?4:3) || data.layers.some(l=>l.nodes.length<(hierarchy?1:2)||l.nodes.length>4))throw Error('레이아웃의 계층 수와 노드 수를 확인하세요.')
  const ids=data.layers.flatMap(l=>l.nodes.map(n=>n.id));if(new Set(ids).size!==ids.length)throw Error('노드 ID는 중복될 수 없습니다.')
  for(const c of data.connections??[]){const a=data.layers.findIndex(l=>l.nodes.some(n=>n.id===c.from)),b=data.layers.findIndex(l=>l.nodes.some(n=>n.id===c.to));if(a<0||b!==a+1||c.label.length>10)throw Error('연결은 인접한 아래 계층으로 지정하고 라벨은 10자 이내로 작성하세요.')}
 }
}

layoutLibrary.push(...detailedLayouts)

layoutLibrary.push(...chapterLayouts)

// Two registered variants share the same requirement-to-design-to-validation schema.
const traceBase=layoutLibrary.find(e=>e.id==='requirement-trace')!
traceBase.name='요구사항 추적 · 연결 흐름형'
traceBase.optional.push('traceVariant: flow | cards','행별 highlight','고객사 강조색 emphasisColor')
traceBase.rules.push('연결 흐름형이 기본이며 화살표는 같은 요구사항의 설계·검증만 연결합니다.','강조는 고객사 테마의 글자색과 굵기로만 표시합니다.','설명이 긴 경우 요구사항별 카드형을 선택합니다.')
const traceData=traceBase.props.data as DiagramData
traceData.section='수행 방법 / 요구사항 추적'
traceData.subtitle='요구사항별 반영 위치와 검증 방법을 연결합니다.'
traceData.traceVariant='flow'
traceData.takeawayHighlight='같은 기록'
traceData.items.forEach((item,i)=>{item.highlight=['원문과 결과','정의와 데이터','시나리오별'][i];item.icon=(['deliverable','data-migration','people'] as IllustrationId[])[i]})
layoutLibrary.push({...traceBase,id:'requirement-trace-cards',name:'요구사항 추적 · 요구사항별 카드형',props:{...traceBase.props,data:{...traceData,traceVariant:'cards'}}})

const optionTable=layoutLibrary.find(entry=>entry.id==='option-table')!
;(layoutLibrary.find(entry=>entry.id==='strategy-sources')!.props.data as DiagramData).criteriaLabel='전략에 연결할 기준'
const riskLayout=layoutLibrary.find(entry=>entry.id==='risk-response')!
riskLayout.name='위험과 대응 · 연결형'
riskLayout.optional.push('열 이름(headers)','요약 강조 구절(takeawayHighlight)')
Object.assign(riskLayout.props.data as DiagramData,{
 section:'수행 관리 / 위험 대응',subtitle:'위험 요인과 예상 영향을 확인하고, 대응 기준으로 연결합니다.',
 takeaway:'위험을 사전에 확인하고, 대응 기준을 함께 관리합니다.',takeawayHighlight:'사전에 확인',
})
optionTable.name='대안 비교표 · 양쪽 패널형'
optionTable.optional.push('대안별 부제(optionSubtitles)','대안별 도식(optionVisuals)','요약 강조 구절(takeawayHighlight)')
Object.assign(optionTable.props.data as DiagramData,{
 section:'근거 제시 / 대안 비교',subtitle:'전환 방식과 운영 조건을 같은 기준에서 나란히 검토합니다.',
 optionSubtitles:['단계별 전환','일괄 전환'],optionVisuals:['sequence','single'],
 takeaway:'대안의 우열보다 사업 조건과 전환 기준을 먼저 확인합니다.',takeawayHighlight:'사업 조건과 전환 기준',
})

// Retain legacy deck IDs for export; omit duplicate cover/divider samples from browsing.
for(const layout of layoutLibrary.filter(e=>(e.props.data as DiagramData)?.kind==='process')){
 layout.rules.push(...processLayoutRules)
 layout.optional.push('processVariant: cards | rows','continuesProcess: 前 장 절차 이어짐')
}
layoutLibrary.push(entry('process-rows','단계형 프로세스 · 가로 행형','수행 방법','순서','실행 내용과 산출물을 가로로 비교하고 단계는 위에서 아래로 읽습니다.','3–6단계',['단계명','실행 내용','산출물'],processLayoutRules,{...common,kind:'process',processVariant:'rows',section:'02 / 전략 정리',title:'전략 초안을 통합하고 실행 내용을 보존합니다',subtitle:'고객 과제 → 접근 방식 → 실행 과제 → 고객 효익을 연결합니다.',highlightLast:true,takeaway:'전략 수를 맞추기 위해 서로 다른 실행을 억지로 합치지 않습니다.',takeawayHighlight:'서로 다른 실행',items:[{title:'묶음별 생성',body:'관련 자료를 분할해\n전략 초안 작성',detail:'실행·산출물·검증',icon:'strategy'},{title:'중복 통합',body:'유사 전략을 묶고\n고유 실행은 보존',detail:'통합 전략과 원본',icon:'integration'},{title:'핵심 정리',body:'고객 변화 중심으로\n상위 전략 구성',detail:'핵심 메시지·세부안',icon:'performance-target'},{title:'담당자 검토',body:'실행 가능성과\n근거·연결 확인',detail:'테마에 전달할 전략',icon:'verified'}]}))
const process = layoutLibrary.find(entry => entry.id === 'delivery-process')!
process.capacity='3–6단계 · 리본형'
process.optional.push('리본형(processVariant: ribbon)')
process.props.source='JDC 제안요약서 v1.1 · 조직성과 관리 프로세스'
Object.assign(process.props.data as DiagramData,{
 processVariant:'ribbon',title:'조직성과를 관리하는 다섯 단계',section:'성과관리 / 조직성과',subtitle:'조직과 지표를 설정하고, 실적을 평가해 다음 관리 주기에 반영합니다.',
 items:[
  {title:'성과조직·지표설정',body:'',icon:'organization'},
  {title:'목표·실적관리',body:'',icon:'performance-target'},
  {title:'비계량·지시사항 관리',body:'',icon:'deliverable'},
  {title:'평가결과 산출',body:'',icon:'analytics-review'},
  {title:'성과조회·환류',body:'',icon:'integration'},
 ],
 support:{variant:'cards',items:[
  {title:'성과체계 연계',text:'전사 전략부터 조직성과와 개인 KPI까지 연결합니다. 부서 간 지표 위임과 성과 공유로 책임을 명확히 합니다.',icon:'performance-target'},
  {title:'업무효율·객관성',text:'지표 등록·승인·실적 산출을 일원화합니다. 달성률과 점수를 자동 계산하고 보정 이력을 관리합니다.',icon:'verified'},
  {title:'상시분석·의사결정',text:'목표 대비 실적과 부진 지표를 주기적으로 확인합니다. 조직·지표별 비교와 당월·누계 분석을 지원합니다.',icon:'analytics-review'},
 ]},
 takeaway:'목표·실적·평가·환류를 연결해 조직성과 관리의 실행력을 높입니다.',
})
const schedule = layoutLibrary.find(entry => entry.id === 'delivery-schedule')!
;(schedule.props.data as DiagramData).support = {variant:'rows', items:[
  {title:'착수 회의', text:'작업별 선행 조건과 책임자를 정합니다.'},
  {title:'진척 점검', text:'예정일과 실제 완료일의 차이를 확인합니다.'},
  {title:'일정 변경', text:'후속 작업의 영향과 조정 일자를 함께 기록합니다.'},
]}
for (const entry of [process, schedule]) entry.optional.push('하단 보조 영역(support): 카드 또는 번호 행 1–3개')
export const equalMetricSample:DiagramItem[]=[
 {title:'응답 성능',value:'90%',body:'3초 이내 응답 비율',icon:'performance-target'},
 {title:'전송 보안',value:'TLS 1.3',body:'통신 구간 암호화',icon:'security'},
 {title:'로그 보관',value:'5년',body:'접근 기록 보관 기간',icon:'deliverable'},
]
layoutLibrary.push(
 entry('hierarchy-links','계층 연결','핵심 설명','상하 연결','상위 목표가 어느 조직과 개인의 목표로 이어지는지 보여줍니다.','3–4층 · 층당 1–4개',['계층','노드','연결'],['입력한 연결만 표시합니다.'],{...common,kind:'hierarchy',title:'전사 목표에서 개인 목표까지',subtitle:'조직별 책임과 개인 목표의 연결 관계',layers:[
 {label:'전사',nodes:[{id:'company',label:'서비스 품질 향상'}]},
 {label:'조직',nodes:[{id:'ops',label:'운영 안정성'},{id:'service',label:'이용자 지원'}]},
 {label:'개인',nodes:[{id:'check',label:'예방 점검'},{id:'recover',label:'복구 대응'},{id:'help',label:'문의 처리'}]},
 ],connections:[{from:'company',to:'ops',label:''},{from:'company',to:'service',label:''},{from:'ops',to:'check',label:''},{from:'ops',to:'recover',label:''},{from:'service',to:'help',label:''}]}),
 entry('role-screens','역할별 화면','핵심 설명','역할 비교','같은 업무에 참여하는 역할별 화면과 행동을 비교합니다.','화면 2–3개',['역할','화면·대체 텍스트','행동'],['역할마다 실제로 수행하는 행동을 한 줄로 작성합니다.'],{...common,kind:'role-screens',title:'교육 신청에서 과정 운영까지',subtitle:'역할별 업무 화면 구성 예시',items:[
 {title:'직원',body:'과정을 선택해 교육을 신청합니다.',screen:{src:'/presentation/samples/employee.png',alt:'직원 교육 신청 목록'}},
 {title:'부서장',body:'부서원의 신청을 검토하고 승인합니다.',screen:{src:'/presentation/samples/manager.png',alt:'부서장 교육 승인함'}},
 {title:'인사담당자',body:'과정별 출석과 결과를 관리합니다.',screen:{src:'/presentation/samples/hr.png',alt:'인사담당자 과정 운영 목록'}},
 ]}),
 entry('cycle-flow','순환 흐름','수행 방법','반복','마지막 결과가 다음 계획으로 돌아가는 업무를 설명합니다.','4–5단계',['단계명','활동'],['마지막 단계와 첫 단계의 관계를 확인합니다.'],{...common,kind:'cycle',cycleLabel:'교육 운영',title:'교육 결과를 다음 계획에 반영합니다',subtitle:'교육 운영과 개인 경력개발계획(CDP)의 순환',items:[
 {title:'교육계획',body:'역량 목표 설정',icon:'strategy'},{title:'운영',body:'교육 참여와 이수',icon:'training'},{title:'결과',body:'성과와 의견 수집',icon:'analytics-review'},{title:'승인',body:'결과 검토·확정',icon:'verified'},{title:'CDP 반영',body:'다음 계획에 연결',icon:'workflow-design'},
 ]}),
)
for(const layout of layoutLibrary){
 if(['diagram','strategy','comparison','detailed','chapter'].includes(layout.renderer) &&
    !['cover','section'].includes((layout.props.data as DiagramData | undefined)?.kind ?? '')){
  layout.optional.push('받침(support): 카드 또는 번호 행 최대 3개', '하단 띠(takeaway): 생략 가능')
 }
}
const hierarchySample = entry('tiered-performance','성과관리 4층 계층도','핵심 설명','상하 연결','평가 단위와 관리 항목을 층별로 설명합니다.','3–4층',['계층명','관리 항목','연결'],['한 줄로 이어지는 계층은 단으로 표시합니다.'],{...common,kind:'hierarchy',title:'성과관리 체계'})
layoutLibrary.push(hierarchySample)
Object.assign(hierarchySample.props.data as DiagramData, {
 title:'경영목표에서 개인평가까지 이어지는 네 단계',subtitle:'성과관리 체계의 평가 단위와 관리 항목',
 layers:[
  {label:'전사전략',nodes:[{id:'strategy',label:'전략체계 · 전략과제',icon:'strategy'}]},
  {label:'정부경영평가',nodes:[{id:'evaluation',label:'경영평가지표 · 실적 · 증빙',icon:'analytics-review'}]},
  {label:'내부 조직성과평가',nodes:[{id:'org',label:'계량·비계량 지표 · 조직 KPI',icon:'organization'}]},
  {label:'개인평가',nodes:[{id:'person',label:'성과 · 역량 · 다면평가',icon:'people'}]},
 ],
 connections:[{from:'strategy',to:'evaluation',label:''},{from:'evaluation',to:'org',label:''},{from:'org',to:'person',label:''}],
 takeaway:'목표는 아래로 배분하고, 개인과 조직의 실적은 상위 평가로 집계합니다.',
})
hierarchySample.props.source='JDC 제안요약서 v1.1 · 4단계 성과관리 체계'
layoutLibrary.push(entry('coverage-analysis','요구사항 커버리지와 분석 활용','근거 제시','구성비와 활용','업무별 기능 충족 비율과 데이터를 활용하는 방법을 한 장에 연결합니다.','비율 행 1–3개 · 분석 항목 1–3개',['분류','업무별 비율','분석 활용'],['비율 합계는 행마다 100%입니다.','추이선은 시점별 측정값이 있을 때 표시합니다.'],{
 ...common,kind:'coverage',title:'SFR 요구사항 커버리지',section:'요구사항 대응 / 성과·인사평가',subtitle:'기능 충족 방식과 지표 데이터의 활용',
 coverage:{categories:['기본기능 충족','설정 변경','맞춤 개발'],rows:[
  {label:'성과관리 (SFR-019~029)',values:[80,15,5]},
  {label:'인사평가 (SFR-007~013)',values:[75,15,10]},
 ],analysisTitle:'통계 분석 · 실적 예측 시뮬레이션'},
 items:[{title:'목표 대비 달성 예측',body:'실적 추이로 연말 달성률을 전망하고 미달 위험 지표를 확인합니다.'},
 {title:'평가등급 분포 시뮬레이션',body:'평가 반영 비율과 등급 구간을 바꿔 결과 분포를 비교합니다.'},
 {title:'통계 기반 의사결정 지원',body:'평가·교육·직무 데이터를 함께 분석해 경영 판단에 활용합니다.'}],
}))
layoutLibrary[layoutLibrary.length-1].props.source='JDC 제안요약서 v1.1 · SFR 요구사항 커버리지'
const parallelMessage = layoutLibrary.find(layout => layout.id === 'parallel-message-cards')!
const parallelData = parallelMessage.props.data as DiagramData
parallelData.evidenceVariant = 'illustrated-flow'
parallelData.items.forEach((item,index)=>{
 item.illustration = '/presentation/samples/work-'+['collect','align','verify','act'][index]+'.webp'
})
parallelData.section = '추진 방향 / 자료 검증'
parallelData.title = '원본 자료가 조치 계획이 되기까지'
parallelData.subtitle = '검토 기록과 담당자를 남기는 네 가지 업무'
parallelData.takeaway = '원본에서 검토 기록까지 연결해야 후속 조치의 근거를 찾을 수 있습니다.'
parallelData.takeawayHighlight = '후속 조치의 근거'
const sampleScenery: Record<string, string> = {
 'section-cover-image':'coastal-walk', 'chapter-divider':'sea-trail',
 'course-agenda':'village', 'closing-promises':'evening', 'scenic-cover':'sunset',
}
for (const layout of layoutLibrary) {
 const scene = sampleScenery[layout.id]
 if (scene || !['section-cover','detailed-cover','detailed-section'].includes(layout.id)) {
  layout.props.background = `/presentation/samples/jeju-${scene ?? 'ridge'}.webp`
 }
 layout.props['data-proposal-family'] = layout.group
}
layoutLibrary.unshift(...manuscriptLayouts)
export const galleryLayouts=layoutLibrary.filter(entry=>!['detailed-cover','detailed-section'].includes(entry.id))

