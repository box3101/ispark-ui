import type {LayoutEntry} from './layout-library-model'
export const detailedLayouts:LayoutEntry[] = ['cover','section','cards','comparison','migration','roadmap','portal'].map(kind=>({
 id:`detailed-${kind}`,name:({cover:'브랜드 표지',section:'코스 구분',cards:'다항목 설명 카드',comparison:'상세 현재·목표 비교',migration:'이관 실행·검증',roadmap:'병행 트랙 일정',portal:'상세 포털 구성도'} as Record<string,string>)[kind],
 group:'수행 방법',relation:kind,purpose:'원문 정보량을 유지하는 상세 제안발표 레이아웃',capacity:'1040×720 고정 캔버스',required:['제목','구조화된 내용'],optional:['입체 아이콘','핵심 문구'],rules:['내용을 생략하지 않고 정보 위계를 구분합니다.','출력 후 글자 잘림과 연결 관계를 확인합니다.'],renderer:'detailed',height:720,
 props:{data:{kind,section:'상세 레이아웃',title:'구조화된 내용을 연결합니다',items:kind==='cards'?[{title:'정보의 연결',body:'입력 데이터에 따라 내용을 표시합니다.',icon:'data-migration'},{title:'업무의 연결',body:'공통 규칙으로 업무를 표현합니다.',icon:'workflow-design'},{title:'성과의 연결',body:'결과를 같은 기준으로 확인합니다.',icon:'performance-target'}]:[]}}
}))
const sampleItems=[{title:'정보의 연결',body:'부서별 정보를 같은 기준으로 정리합니다.',icon:'data-migration'},{title:'업무의 연결',body:'기준을 업무 절차와 화면에 반영합니다.',icon:'workflow-design'},{title:'성과의 확인',body:'검증 기준에 따라 결과를 확인합니다.',icon:'quality'}]
for(const entry of detailedLayouts){
 const d=entry.props.data as Record<string,any>
 if(!['cover','section'].includes(d.kind))d.course={label:'1코스',heading:'구성 예시',active:1}
 entry.rules.push('코스 배지와 현재 위치를 함께 표시합니다. 경로의 현재 코스만 강조합니다.','문장당 핵심 강조는 1곳, 배경 강조는 장표당 2~3곳을 기본으로 합니다.','강조는 marker(옅은 배경), bold(굵기), inverse(어두운 배경용 밑줄)로 구분합니다.','하단 메시지 전체를 굵게 하지 않고 takeawayHighlight로 지정한 구절만 강조합니다.')
 entry.rules.push('세로 카드: 아이콘·주제는 중앙, 본문은 왼쪽 정렬. 제목은 공통 2줄 영역을 사용합니다.','가로 항목: 왼쪽 아이콘과 오른쪽 텍스트를 묶습니다.','강조는 단계별 핵심 행동 1곳에만 적용하며 원문은 유지합니다.','구성도는 상위 역할에 SVG 아이콘을 쓰고 세부 기능명은 생략하지 않습니다.')
 if(d.kind==='comparison'){
  entry.capacity='2–6개 비교 행'
  d.title='정보·업무·성과의 현재와 목표'
  d.items=[
   {title:'정보 관리',eyebrow:'데이터 기준',body:'부서별 파일에 같은 항목을 다르게 기록합니다.',label:'공통 항목으로 통합',detail:'항목 정의와 변경 이력을 함께 관리합니다.',icon:'data-migration'},
   {title:'업무 처리',eyebrow:'승인 절차',body:'담당자가 메일로 승인 진행 상황을 확인합니다.',label:'단계별 승인 상태 공유',detail:'요청·검토·승인의 담당자와 상태를 표시합니다.',icon:'workflow-design'},
   {title:'승인 이력',eyebrow:'권한 관리',body:'메일에 흩어진 이력을 대조합니다.',label:'승인 기록 통합',detail:'요청자와 승인 시점을 조회합니다.',icon:'security'},
   {title:'성과 확인',eyebrow:'목표와 실적',body:'목표와 실적을 별도 자료에서 대조합니다.',label:'목표별 실적 연결',detail:'같은 기준일의 목표와 결과를 비교합니다.',icon:'performance-target'},
  ]
 }
 if(d.kind==='migration'){
  d.title='원천 분석부터 전환 후 대사까지'
  d.items=[{title:'단계별 실행·검증'}]
  d.steps=[
   {title:'분석',body:'원천 필드와 대상 항목을 대응시킵니다.',highlight:'대상 항목',icon:'analytics-review'},
   {title:'정제',body:'중복과 누락을 찾아 예외 목록에 기록합니다.',highlight:'예외 목록',icon:'data-migration'},
   {title:'모의 실행',body:'시험 이관으로 처리 시간과 오류를 확인합니다.',highlight:'처리 시간',icon:'schedule'},
   {title:'전환',body:'승인된 시점의 데이터를 반영합니다.',highlight:'승인된 시점',icon:'integration'},
   {title:'검증',body:'원천과 대상의 건수·합계를 대조합니다.',highlight:'건수·합계',icon:'quality'},
  ]
  entry.optional.push('별도 근거가 있는 왼쪽 패널(panels)과 하단 카드(assurances)')
  entry.rules.push('실행 단계와 중복되는 내용은 보조 칸에 넣지 않습니다. 근거가 없으면 해당 목록을 비웁니다.')
 }
 if(d.kind==='roadmap'){
  d.title='기준 수립과 설계를 병행하는 일정'
  d.startLabel='동시 착수'
  d.notes=[
   {title:'M3 조기 프로토타입',body:'직무·CDP 교육 화면을 현업 워크숍에서 검토합니다.',icon:'workflow-design'},
   {title:'평가 캘린더',body:'평가 시즌과 이관·오픈 시점을 조정해 병행 검증 기간을 확보합니다.',icon:'schedule'},
  ]
  entry.props.source='구성 예시 · 하단 근거: JDC 제안요약서 v1.1, 9쪽'
  d.tracks=[{title:'기준 수립',body:'정책과 업무 기준',icon:'strategy'},{title:'분석·설계',body:'현행 분석과 설계',icon:'understanding'}]
  d.stages=[{title:'구현',body:'승인된 설계를 기능에 반영합니다.',icon:'workflow-design'},{title:'통합 시험',body:'연계 구간의 흐름을 확인합니다.',icon:'integration'},{title:'인수 확인',body:'운영 인수 항목을 점검합니다.',icon:'verified'}]
  entry.optional.push('시작 라벨(startLabel)', '합류 라벨(mergeLabel)', '근거가 있는 하단 카드(notes)')
  entry.rules.push('일정 근거가 없으면 월 눈금(months)을 비우고 단계 순서만 표시합니다.')
 }
 if(d.kind==='portal'){d.title='';d.course.heading='인사·성과 포털 구성도';d.users=[{title:'사용자',items:['업무 담당자','승인자']},{title:'관리자',items:['업무 관리자','시스템 관리자']}];d.access=['업무포털','통합인증','계정권한'];d.systems=[
  {title:'업무 시스템',groups:[
   {title:'인사 정보',items:['기본 정보','발령 이력']},{title:'근태',items:['근무 신청','휴가 승인']},{title:'조직',items:['부서 편성','직무 배정']},{title:'교육',items:['과정 신청','이수 조회']},{title:'업무 요청',items:['요청 접수','처리 현황']},
  ]},
  {title:'성과 시스템',groups:[
   {title:'목표',items:['목표 등록','변경 승인']},{title:'지표',items:['산식 정의','기준 설정']},{title:'실적',items:['실적 입력','증빙 첨부']},{title:'평가',items:['평가 진행','결과 확인']},{title:'환류',items:['의견 등록','개선 계획']},
  ]},
 ];d.exchange='데이터 연계';d.common={title:'공통 시스템 관리',items:['메뉴','권한','공통코드','조직','운영']};d.integrations=[{title:'기존 시스템',groups:[{title:'업무 연계',body:'업무 데이터'},{title:'전자결재',body:'결재 정보'}]},{title:'공통 도구',groups:[{title:'리포팅',body:'보고서 생성'},{title:'문서 편집',body:'문서 작성'}]}]}
}
detailedLayouts.push({...detailedLayouts.find(x=>x.id==='detailed-cards')!,id:'detailed-course',name:'코스형 전략 카드',relation:'병렬 전략',props:{data:{kind:'cards',variant:'course',section:'추진 방향',title:'네 가지 방향을 하나의 여정으로',items:[...sampleItems,{title:'운영의 지속',body:'운영 기준으로 업무를 지원합니다.',icon:'maintenance'}].map((x,i)=>({...x,eyebrow:`${i+1}코스`,label:['공통 항목 정의','절차별 화면 설계','결과 검증','운영 기준 정립'][i]}))}},rules:['코스 연결선은 여정의 은유이며 일정이나 선후 의존성을 뜻하지 않습니다.','아이콘·전략명·슬로건은 중앙 정렬, 설명은 왼쪽 정렬합니다.','기간이 있는 병행 일정은 별도의 병행 트랙 레이아웃을 사용합니다.']})

const explanation=detailedLayouts.find(entry=>entry.id==='detailed-cards')!
Object.assign(explanation.props.data as object,{title:'정보를 업무와 성과에 연결하는 기준',variant:'split',featureArt:'/presentation/samples/linked-acrylic.webp',featureMessage:'정보에서 업무로,\n업무에서 성과로',featureCaption:'연결의 세 가지 기준',subtitle:'정보·업무·성과를 하나의 흐름으로 연결합니다'})
