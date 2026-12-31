import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, fn, userEvent, within } from '@storybook/test'
import { ref } from 'vue'
import UiTable from './UiTable.vue'
import type { TableColumn } from './UiTable.vue'
import UiBadge from './UiBadge.vue'
import UiButton from './UiButton.vue'

const meta = {
  title: 'Components/Display/UiTable',
  component: UiTable,
  tags: ['autodocs'],
  args: {
    onRowClick: fn(),
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `헤더와 본문, 고정 셀의 경계선에 테마 색을 적용합니다.


ispark-ui 표준 데이터 테이블. 컬럼 정의 + 행 데이터를 받아 정렬·고정 헤더·스크롤·행 클릭·선택 강조를 지원한다.

## 언제 사용하나
- 정형 데이터(사용자, 통계, 내역 등)의 컬럼/행 표시
- 컬럼 단위 **로컬 정렬**(asc → desc → 해제 3단)이 필요한 경우
- 행 클릭으로 상세 진입 또는 선택 행 강조가 필요한 경우

## 제약
- \`table-layout: fixed\` — 컬럼 너비는 \`columns[].width\`로 명시 (미지정 시 균등 분할)
- **로컬 정렬만 지원** — 서버 정렬은 부모에서 정렬 완료 후 \`data\`로 주입
- 페이지네이션 / 다중 선택 / 셀 편집 미지원 (필요 시 외부 컴포넌트와 조합)
- 빈 상태 전체 교체는 \`#empty\`, 안내 아래 버튼 추가는 \`#empty-action\` 슬롯 사용

## 가로 스크롤과 고정 열
- 처음에는 오른쪽 중앙에 페이드와 이동 버튼이 표시됩니다. 한 번 가로 스크롤하면 안내는 숨겨지고 다시 처음으로 이동해도 나타나지 않습니다.
- \`columns[].sticky: 'left'\`로 왼쪽 고정 열을 지정합니다. 여러 열을 지정하면 순서대로 고정됩니다.
- 고정 열은 앞쪽에 배치하고 너비를 지정하는 것을 권장합니다.

## 열 너비 조절
- \`resizable\`을 켜면 헤더 오른쪽 경계를 드래그해 열 너비를 조절합니다.
- \`minColumnWidth\`는 최소 너비(px), 기본 64. 경계에 포커스 후 ←/→로 10px씩 조절할 수도 있습니다.
- 다른 열 너비는 유지되며, 넓어지면 가로 스크롤됩니다. columns 변경 시 조절한 너비는 초기화됩니다.

## API 한눈에 보기
- **Props**: 아래 Args 테이블 — Data / Appearance / Behavior / Selection 그룹
- **Slots**: \`#header-{key}\` (헤더 셀 커스텀, props: \`{ column, isSortable, sortOrder, onSort }\`), \`#cell-{key}\` (바디 셀 커스텀, props: \`{ row, value, index }\`)
- **Events**: \`row-click(row, index)\` — \`clickable: true\`일 때만 emit (단순 view 테이블에서는 클릭 핸들러 자체가 바인딩되지 않음)

## TableColumn 인터페이스
\`\`\`ts
interface TableColumn {
  key: string                                        // 데이터 객체의 키
  label: string                                      // 헤더 텍스트
  width?: string                                     // '320px' 등 (미지정 시 균등)
  align?: 'left' | 'center' | 'right'                // 바디 셀 정렬 (기본 'center')
  headerAlign?: 'left' | 'center' | 'right'          // 헤더 정렬 (기본 'center')
  sortable?: boolean                                 // 헤더 클릭 정렬 사용 여부
  sortType?: 'auto' | 'string' | 'number' | 'date'  // 정렬 비교 타입 (기본 'auto')
}
\`\`\`

## 정렬 동작
\`sortable: true\` 컬럼 헤더 클릭 시 **asc → desc → 해제** 3단 토글. 접근성을 위해 \`<th aria-sort>\`가 \`'ascending' | 'descending' | 'none'\` 으로 동기화된다.

\`sortType\` 비교 방식:
- \`'auto'\`(기본): 숫자 변환 → 날짜 변환 → 문자열(한국어 \`localeCompare\`) 순 폴백
- \`'number'\`: 쉼표 제거 후 숫자 비교 (예: \`"44,865,368,290"\` → \`44865368290\`)
- \`'date'\`: \`Date.parse\` ms
- \`'string'\`: 한국어 \`localeCompare\`

\`columns\`에서 정렬 중인 컬럼이 사라지면 sortState는 자동 리셋된다.
        `,
      },
    },
  },
  argTypes: {
    // ===== Data =====
    columns: {
      control: 'object',
      description: '컬럼 정의 배열. `key`/`label` 필수, `width`/`align`/`headerAlign`/`sortable`/`sortType` 선택.',
      table: {
        category: 'Data',
        type: { summary: 'TableColumn[]' },
      },
    },
    data: {
      control: 'object',
      description: '행 데이터 배열. 각 행은 `columns[].key`를 키로 갖는 객체.',
      table: {
        category: 'Data',
        type: { summary: 'Record<string, any>[]' },
      },
    },

    // ===== Appearance =====
    size: {
      control: 'inline-radio',
      options: ['md', 'sm'],
      description: '`md`(기본 42px) / `sm`(28px 컴팩트).',
      table: {
        category: 'Appearance',
        type: { summary: "'md' | 'sm'" },
        defaultValue: { summary: "'md'" },
      },
    },
    stickyHeader: {
      control: 'boolean',
      description: '`maxHeight`과 함께 사용. 스크롤 중에도 헤더가 상단에 고정된다.',
      table: {
        category: 'Appearance',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    maxHeight: {
      control: 'text',
      description: '예: `"200px"`. 초과 시 세로 스크롤 + 커스텀 스크롤바 적용.',
      table: {
        category: 'Appearance',
        type: { summary: 'string' },
      },
    },

    // ===== Behavior =====
    clickable: {
      control: 'boolean',
      description: '행 hover 배경 + cursor pointer + `row-click` 이벤트 활성화. `false`(기본)면 click 핸들러 자체가 바인딩되지 않아 단순 view 테이블에 안전.',
      table: {
        category: 'Behavior',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    emptyText: {
      control: 'text',
      description: '`data`가 빈 배열일 때 내부 `UiEmpty`의 title로 전달되는 메시지. 빈 상태 UI 전체를 교체하려면 `#empty` slot 사용.',
      table: {
        category: 'Behavior',
        type: { summary: 'string' },
        defaultValue: { summary: "'데이터가 없습니다.'" },
      },
    },
    emptyIcon: {
      control: 'text',
      description: '빈 상태 아이콘 클래스. 내부 `UiEmpty`의 icon prop으로 전달 (예: `icon-search`).',
      table: {
        category: 'Behavior',
        type: { summary: 'string' },
      },
    },
    emptyDescription: {
      control: 'text',
      description: '빈 상태 보조 설명. 내부 `UiEmpty`의 description prop으로 전달.',
      table: {
        category: 'Behavior',
        type: { summary: 'string' },
      },
    },

    // ===== Appearance (continued) =====
    bordered: {
      control: 'boolean',
      description: '컬럼 세로 구분선 표시 여부. `false`로 설정하면 세로선 제거 + 패딩 확대 + 호버 강화.',
      table: {
        category: 'Appearance',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },

    // ===== Selection =====
    selectedRowKey: {
      control: 'text',
      description: '**Controlled** 모드 키. `selectedRowValue`와 둘 다 값이 있으면 매칭 행에 `is-selected` 강조. 둘 다 비어있고 `clickable=true`면 **uncontrolled** — 컴포넌트가 마지막 클릭 행을 자체 추적.',
      table: {
        category: 'Selection',
        type: { summary: 'string' },
      },
    },
    selectedRowValue: {
      control: 'text',
      description: '**Controlled** 모드 값. `selectedRowKey`와 짝으로 사용. 둘 다 비어있으면 uncontrolled 모드(clickable=true 시 클릭한 행 자동 강조).',
      table: {
        category: 'Selection',
        type: { summary: 'string' },
      },
    },

    // ===== Events =====
    onRowClick: {
      name: 'row-click',
      action: 'row-click',
      description: '행 클릭 시 emit. payload: `(row: TRow, index: number)` — `TRow`는 `data` 배열의 원소 타입. `clickable: true`일 때만 발생.',
      table: {
        category: 'Events',
        type: { summary: '(row, index) => void' },
      },
    },
  },
} satisfies Meta<typeof UiTable>

export default meta
type Story = StoryObj<typeof meta>

export const MergedRows: Story = {
  name: '셀 병합 · 같은 분류 묶기',
  parameters: { docs: { description: { story: 'columns[].mergeRows: true로 인접한 같은 값을 rowspan으로 병합합니다. 세로 가운데 정렬이며, 정렬·필터 후 표시 순서로 재계산합니다. 빈 값은 병합하지 않으며 draggable 모드에서는 비활성입니다. 병합 셀 클릭은 첫 행을 선택합니다.' } } },
  args: {
    columns: [
      { key: 'category', label: '분류', mergeRows: true, width: '180px', filterable: true, filterOptions: [{label:'전체',value:''},{label:'기능 요구사항',value:'기능 요구사항(SFR)'},{label:'성능 요구사항',value:'성능 요구사항(PER)'}] },
      { key: 'id', label: '고유번호', width: '110px', sortable: true },
      { key: 'title', label: '요구사항 명칭', align: 'left' },
    ],
    data: [
      { category: '기능 요구사항(SFR)', id: 'SFR-01', title: '시스템 구축 공통 요건' },
      { category: '기능 요구사항(SFR)', id: 'SFR-02', title: '홈페이지 디자인 설계' },
      { category: '기능 요구사항(SFR)', id: 'SFR-03', title: '사용자 중심 UI/UX 설계' },
      { category: '기능 요구사항(SFR)', id: 'SFR-04', title: '반응형 홈페이지 구축' },
      { category: '성능 요구사항(PER)', id: 'PER-01', title: '응답시간' },
      { category: '성능 요구사항(PER)', id: 'PER-02', title: '동시 사용자 수' },
    ],
    clickable: true,
  },
}

export const StickyColumns: Story = {
  name: '가로 스크롤 · 고정 열',
  render: () => ({
    components: { UiTable, UiBadge },
    setup() {
      const columns: TableColumn[] = [
        { key: 'name', label: '종목', width: '160px', sticky: 'left', align: 'left' },
        { key: 'date', label: '날짜', width: '120px' },
        { key: 'time', label: '시각', width: '80px' },
        { key: 'theme', label: '테마', width: '100px' },
        { key: 'price', label: '알림가', width: '140px', align: 'right', sortable: true },
        { key: 'change', label: '신호 시가대비', width: '160px', align: 'right' },
        { key: 'high', label: '최고', width: '140px', align: 'right' },
        { key: 'fixed', label: '고정', width: '140px', align: 'right' },
      ]
      const rows = [
        { name: '휴니드', date: '2026-09-11', time: '09:23', theme: '방산', price: 4585, change: '+0.85%', high: '+0.22%', fixed: '-0.11%' },
        { name: '원익IPS', date: '2026-09-11', time: '09:18', theme: '반도체', price: 114000, change: '+0.62%', high: '+0.26%', fixed: '-3.00%' },
        { name: 'SK증권', date: '2026-09-11', time: '09:08', theme: '증권', price: 2445, change: '+0.54%', high: '+0.61%', fixed: '-1.64%' },
      ]
      return { columns, rows }
    },
    template: `<div style="width: 100%; max-width: 760px;">
      <UiTable :columns="columns" :data="rows" resizable sticky-header max-height="280px">
        <template #cell-theme="{ value }"><UiBadge>{{ value }}</UiBadge></template>
        <template #cell-price="{ value }">{{ value.toLocaleString('ko-KR') }}</template>
      </UiTable>
    </div>`,
  }),
}

export const RefinedPreview: Story = {
  name: '제품 목록 · 개선된 디자인',
  render: () => ({
    components: { UiTable, UiBadge, UiButton },
    setup() {
      const filtered = ref(false)
      const columns: TableColumn[] = [
        { key: 'name', label: '제품명', width: '45%', align: 'left', headerAlign: 'left' },
        { key: 'price', label: '가격', width: '25%', align: 'right', sortable: true, sortType: 'number' },
        { key: 'stock', label: '재고', width: '15%', align: 'right' },
        { key: 'status', label: '상태', width: '15%' },
      ]
      const rows = [
        { name: 'IPTV 셋톱박스', price: 45000, stock: 24, status: '정상' },
        { name: '케이블 모뎀 (3.1)', price: 89000, stock: 12, status: '정상' },
        { name: '무선 공유기 (Wi-Fi 6)', price: 129000, stock: 0, status: '품절' },
        { name: '기업용 라우터', price: 248000, stock: 8, status: '정상' },
      ]
      return { columns, rows, filtered }
    },
    template: `
      <div style="width: 100%;">
        <div style="display: flex; justify-content: flex-end; margin-bottom: 12px;">
          <UiButton variant="outline" @click="filtered = !filtered">{{ filtered ? '전체 보기' : '검색 결과 없음 보기' }}</UiButton>
        </div>
        <UiTable resizable :columns="columns" :data="filtered ? [] : rows" empty-icon="icon-search"
          empty-text="검색 결과가 없습니다" empty-description="검색어나 필터 조건을 변경해 보세요.">
          <template #cell-price="{ value }">{{ value.toLocaleString('ko-KR') }}</template>
          <template #cell-status="{ value }"><UiBadge :variant="value === '정상' ? 'success' : 'default'" shape="pill">{{ value }}</UiBadge></template>
          <template #empty-action><UiButton variant="primary-line" @click="filtered = false">필터 초기화</UiButton></template>
        </UiTable>
      </div>
    `,
  }),
}

// ===== 공통 fixture =====
const baseColumns: TableColumn[] = [
  { key: 'name', label: '통계명', width: '320px', align: 'left' },
  { key: 'region', label: '지역', width: '150px' },
  { key: 'total', label: '합계', align: 'right' },
  { key: 'average', label: '평균', align: 'right' },
]

const baseData = [
  { name: '케이블 플랫폼 매출', region: '대전', total: '44,865,368,290', average: '3,738,780,690.83' },
  { name: '케이블 플랫폼 매출', region: '서울', total: '52,341,200,100', average: '4,361,766,675.00' },
  { name: 'SO 매출', region: '부산', total: '31,256,890,450', average: '2,604,740,870.83' },
  { name: 'SO 매출', region: '대구', total: '28,904,112,300', average: '2,408,676,025.00' },
]

const longData = [
  ...baseData,
  { name: '케이블 영업이익', region: '인천', total: '15,230,450,000', average: '1,269,204,166.67' },
  { name: 'SO 영업이익', region: '광주', total: '12,890,330,200', average: '1,074,194,183.33' },
  { name: 'SO 영업이익', region: '울산', total: '9,456,780,100', average: '788,065,008.33' },
  { name: '케이블 당기순이익', region: '세종', total: '7,234,560,000', average: '602,880,000.00' },
  { name: 'SO 당기순이익', region: '경기', total: '65,432,100,500', average: '5,452,675,041.67' },
  { name: 'SO 당기순이익', region: '강원', total: '4,567,890,300', average: '380,657,525.00' },
]

// ===== Stories =====

// ===== 1. Playground — 모든 props를 Controls로 조작 =====
// columns/data는 baseColumns/baseData 고정. size/stickyHeader/maxHeight/
// clickable/emptyText/selectedRowKey·Value를 패널에서 토글
export const Playground: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
    size: 'md',
    stickyHeader: false,
    maxHeight: '',
    clickable: false,
    emptyText: '데이터가 없습니다.',
    selectedRowKey: '',
    selectedRowValue: '',
  },
  argTypes: {
    emptyText: {
      control: 'text',
      description: '빈 상태 메시지 (기본 "데이터가 없습니다.")',
    },
    selectedRowKey: {
      control: 'text',
      description: '예: "region" — selectedRowValue와 매칭되는 행 강조',
    },
    selectedRowValue: {
      control: 'text',
      description: '예: "부산" — selectedRowKey와 함께 사용',
    },
  } as never,
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
}

export const Default: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
}

export const StickyHeader: Story = {
  args: {
    columns: baseColumns,
    data: longData,
    stickyHeader: true,
    maxHeight: '200px',
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
}

// maxHeight만 적용 (sticky 미사용) — 스크롤 시 헤더가 함께 흐른다.
// StickyHeader 스토리와 시각적으로 비교해서 동작 차이를 보여준다.
export const MaxHeightScroll: Story = {
  args: {
    columns: baseColumns,
    data: longData,
    maxHeight: '180px',
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
}

export const CustomCell: Story = {
  args: {
    columns: [
      { key: 'service', label: '서비스명', width: '200px', align: 'left' },
      { key: 'region', label: '지역', width: '120px' },
      { key: 'count', label: '건수', align: 'right' },
      { key: 'status', label: '상태', width: '120px' },
    ],
    data: [
      { service: '케이블 인터넷', region: '서울', count: '1,234', status: '정상' },
      { service: 'IPTV 서비스', region: '부산', count: '567', status: '점검' },
      { service: '유선전화', region: '대구', count: '890', status: '정상' },
    ],
  },
  render: (args) => ({
    components: { UiTable, UiBadge },
    setup: () => {
      // 셀 클릭으로 상태 토글 — 슬롯 안에서도 인터랙션 가능함을 보여줌
      const rows = ref(args.data.map((r) => ({ ...r })))
      const toggleStatus = (idx: number) => {
        rows.value[idx].status = rows.value[idx].status === '정상' ? '점검' : '정상'
      }
      return { args, rows, toggleStatus }
    },
    // UiBadge로 정식 교체 — variant success/danger 시맨틱. 셀 클릭으로 상태 토글
    template: `
      <UiTable v-bind="args" :data="rows">
        <template #cell-status="{ value, index }">
          <button
            type="button"
            @click="toggleStatus(index)"
            style="border: 0; background: transparent; padding: 0; cursor: pointer;"
          >
            <UiBadge :variant="value === '정상' ? 'success' : 'danger'">{{ value }}</UiBadge>
          </button>
        </template>
      </UiTable>
    `,
  }),
}

// #header-{key} 슬롯 — 헤더 셀에 보조 텍스트 / 아이콘 / 정렬 버튼 커스텀
// 슬롯 props: { column, isSortable, sortOrder, onSort } — sortable 컬럼은 onSort 호출 필수
export const HeaderSlot: Story = {
  args: {
    columns: [
      { key: 'name', label: '제품명', width: '240px', align: 'left' },
      { key: 'price', label: '가격', align: 'right', sortable: true, sortType: 'number' },
      { key: 'stock', label: '재고', width: '120px' },
    ],
    data: [
      { name: '케이블 모뎀 (3.1)', price: '89,000', stock: '정상' },
      { name: '무선 공유기 (Wi-Fi 6)', price: '129,000', stock: '품절' },
      { name: 'IPTV 셋톱박스', price: '45,000', stock: '정상' },
    ],
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: `
      <UiTable v-bind="args">
        <template #header-price="{ column, isSortable, sortOrder, onSort }">
          <button
            v-if="isSortable"
            type="button"
            @click="onSort"
            :style="{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              border: 0,
              background: 'transparent',
              color: sortOrder ? '#2563eb' : 'inherit',
              cursor: 'pointer',
              font: 'inherit',
            }"
          >
            <span>💰 {{ column.label }}</span>
            <span style="font-size: 10px;">{{ sortOrder === 'desc' ? '▼' : '▲' }}</span>
          </button>
        </template>
        <template #header-stock="{ column }">
          <span style="display:inline-flex; align-items:center; gap:4px;">
            {{ column.label }}
            <span style="font-size: 10px; color: #888;">(실시간)</span>
          </span>
        </template>
      </UiTable>
    `,
  }),
}

// 데이터 ↔ 빈 상태 토글로 transition 직접 확인
export const Empty: Story = {
  args: {
    columns: baseColumns,
    data: [],
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => {
      const data = ref<Record<string, any>[]>([])
      const toggle = () => {
        data.value = data.value.length > 0 ? [] : [...baseData]
      }
      return { args, data, toggle }
    },
    template: `
      <div>
        <button
          @click="toggle"
          style="margin-bottom: 12px; padding: 6px 14px; border: 1px solid #dce4e9; border-radius: 6px; background: #fff; cursor: pointer; font-size: 13px;"
        >
          {{ data.length > 0 ? '데이터 비우기' : '데이터 채우기' }}
        </button>
        <UiTable v-bind="args" :data="data" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 초기 상태: 빈 배열 → emptyText 노출
    await expect(canvas.getByText('데이터가 없습니다.')).toBeTruthy()
  },
}

// emptyText prop 커스텀 — 검색 결과 없음 등 컨텍스트별 메시지
export const EmptyTextCustom: Story = {
  args: {
    columns: baseColumns,
    data: [],
    emptyText: '조회 결과가 없습니다. 검색 조건을 변경해주세요.',
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('조회 결과가 없습니다. 검색 조건을 변경해주세요.')).toBeTruthy()
  },
}

// 빈 상태에 아이콘 + 보조 설명 추가 — UiEmpty의 모든 prop을 활용
export const EmptyWithIcon: Story = {
  args: {
    columns: baseColumns,
    data: [],
    emptyIcon: 'icon-search',
    emptyText: '검색 결과가 없습니다.',
    emptyDescription: '검색어를 변경하거나 필터를 초기화해보세요.',
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
}

// #empty slot — 빈 상태 UI 전체를 커스텀
export const EmptySlot: Story = {
  args: {
    columns: baseColumns,
    data: [],
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: `
      <UiTable v-bind="args">
        <template #empty>
          <div style="padding: 32px; text-align: center; color: #6b7280;">
            <p style="margin-bottom: 8px; font-weight: 600;">데이터가 아직 없어요</p>
            <button style="padding: 6px 14px; border: 1px solid #dce4e9; border-radius: 6px; background: #fff; cursor: pointer;">
              첫 항목 추가하기
            </button>
          </div>
        </template>
      </UiTable>
    `,
  }),
}

// clickable=true 시 row-click payload 확인용 인터랙티브 데모
export const Clickable: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
    clickable: true,
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => {
      const lastClick = ref<{ index: number; row: Record<string, any> } | null>(null)
      const onRowClick = (row: Record<string, any>, index: number) => {
        lastClick.value = { index, row }
        // Playground args.onRowClick는 fn() spy — Actions 패널 + play 함수 호환 유지
        args.onRowClick?.(row, index)
      }
      return { args, lastClick, onRowClick }
    },
    template: `
      <div>
        <UiTable v-bind="args" @row-click="onRowClick" />
        <div style="margin-top: 12px; padding: 10px 14px; background: #f4f7f9; border-radius: 6px; font-size: 13px; color: #4d5462;">
          <strong style="margin-right: 8px;">마지막 클릭:</strong>
          <span v-if="lastClick">행 #{{ lastClick.index }} — {{ lastClick.row.region }} / {{ lastClick.row.name }}</span>
          <span v-else style="color: #6f7a93;">(행을 클릭해 보세요)</span>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    // 첫 번째 데이터 행 — 통계명 셀 텍스트로 행 찾기
    const firstRowCell = canvas.getAllByText('케이블 플랫폼 매출')[0]
    const tr = firstRowCell.closest('tr')!
    await userEvent.click(tr)
    // onRowClick(row, index) 호출 검증 — 첫 행 = index 0
    await expect(args.onRowClick).toHaveBeenCalledWith(
      expect.objectContaining({ region: '대전' }),
      0,
    )
  },
}

// md ↔ sm 토글로 컴팩트 vs 기본 사이즈를 즉시 비교
export const SmallSize: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
    size: 'sm',
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => {
      const size = ref<'md' | 'sm'>(args.size ?? 'sm')
      const toggle = () => {
        size.value = size.value === 'sm' ? 'md' : 'sm'
      }
      return { args, size, toggle }
    },
    template: `
      <div>
        <button
          @click="toggle"
          style="margin-bottom: 12px; padding: 6px 14px; border: 1px solid #dce4e9; border-radius: 6px; background: #fff; cursor: pointer; font-size: 13px;"
        >
          size: <strong>{{ size }}</strong> — 클릭해서 토글
        </button>
        <UiTable v-bind="args" :size="size" />
      </div>
    `,
  }),
}

// 실제 사용 패턴: 부모가 selectedRowValue를 ref로 들고 있고
// @row-click에서 업데이트 → UiTable이 강조를 자동 이동
export const SelectedRow: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
    selectedRowKey: 'region',
    selectedRowValue: '부산',
    clickable: true,
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => {
      const selectedRowValue = ref<string>(args.selectedRowValue ?? '')
      const onRowClick = (row: Record<string, any>) => {
        const key = args.selectedRowKey
        if (key) selectedRowValue.value = String(row[key] ?? '')
      }
      return { args, selectedRowValue, onRowClick }
    },
    template: `
      <UiTable
        v-bind="args"
        :selected-row-value="selectedRowValue"
        @row-click="onRowClick"
      />
    `,
  }),
}

// 헤더 필터 — filterable + filterOptions로 컬럼별 드롭다운 필터
export const Filterable: Story = {
  args: {
    columns: [
      { key: 'title', label: '제목', width: '300px', align: 'left' },
      {
        key: 'status', label: '상태', width: '150px',
        filterable: true,
        filterOptions: [
          { label: '전체', value: '' },
          { label: '할 일', value: 'todo' },
          { label: '진행중', value: 'doing' },
          { label: '완료', value: 'done' },
        ],
      },
      {
        key: 'priority', label: '우선순위', width: '160px',
        filterable: true,
        filterOptions: [
          { label: '전체', value: '' },
          { label: '높음', value: 'high' },
          { label: '보통', value: 'mid' },
          { label: '낮음', value: 'low' },
        ],
      },
      { key: 'assignee', label: '담당자', width: '120px' },
    ],
    data: [
      { title: 'KPI 보드 버튼 노출 수정', status: 'done', priority: 'high', assignee: '이찬용' },
      { title: '합의 상태 아이콘 표시', status: 'done', priority: 'high', assignee: '이찬용' },
      { title: '평가 점수 소수점 반올림', status: 'doing', priority: 'mid', assignee: '홍다래' },
      { title: '가중치 100% 초과 차단', status: 'doing', priority: 'high', assignee: '이찬용' },
      { title: '피드백 알림 발송', status: 'todo', priority: 'mid', assignee: '박현지' },
      { title: '부서별 달성률 차트', status: 'todo', priority: 'mid', assignee: '홍다래' },
      { title: '목표 드래그앤드롭', status: 'todo', priority: 'low', assignee: '이찬용' },
      { title: '자기평가 미작성 차단', status: 'todo', priority: 'high', assignee: '김정의' },
    ],
    size: 'sm',
  },
  render: (args) => ({
    components: { UiTable, UiBadge },
    setup: () => ({ args }),
    template: `
      <UiTable v-bind="args">
        <template #cell-status="{ value }">
          <UiBadge
            :variant="value === 'done' ? 'success' : value === 'doing' ? 'primary' : 'default'"
            size="sm"
          >{{ value === 'done' ? '완료' : value === 'doing' ? '진행중' : '할 일' }}</UiBadge>
        </template>
        <template #cell-priority="{ value }">
          <UiBadge
            :variant="value === 'high' ? 'danger' : value === 'mid' ? 'warning' : 'default'"
            size="sm"
          >{{ value === 'high' ? '높음' : value === 'mid' ? '보통' : '낮음' }}</UiBadge>
        </template>
      </UiTable>
    `,
  }),
}

export const Sortable: Story = {
  args: {
    columns: [
      { key: 'name', label: '이름', width: '200px', align: 'left', sortable: true, sortType: 'string' },
      { key: 'score', label: '점수', align: 'right', sortable: true, sortType: 'number' },
      { key: 'joined', label: '가입일', align: 'center', sortable: true, sortType: 'date' },
    ],
    data: [
      { name: '김철수', score: '1,234', joined: '2025-03-15' },
      { name: '이영희', score: '890', joined: '2024-11-20' },
      { name: '박민수', score: '2,567', joined: '2025-07-01' },
      { name: '최지원', score: '456', joined: '2024-08-10' },
    ],
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 점수 컬럼 헤더 버튼 + 해당 <th>
    const scoreBtn = canvas.getByRole('button', { name: /점수/ })
    const scoreTh = scoreBtn.closest('th')!
    const sortMark = scoreBtn.querySelector('.ui-table-sort-mark')!

    // 초기 상태: aria-sort="none" — 정렬 가능 컬럼이지만 미정렬
    await expect(scoreTh.getAttribute('aria-sort')).toBe('none')

    // 1차 클릭: asc — is-active 적용, is-desc 미적용, aria-sort="ascending"
    await userEvent.click(scoreBtn)
    await expect(sortMark.classList.contains('is-active')).toBe(true)
    await expect(sortMark.classList.contains('is-desc')).toBe(false)
    await expect(scoreTh.getAttribute('aria-sort')).toBe('ascending')

    // 정렬 결과 확인 — 첫 행이 가장 낮은 점수(456)
    const firstRow = canvasElement.querySelector('tbody tr')!
    await expect(firstRow.textContent).toContain('최지원')

    // 2차 클릭: desc — is-desc 적용, aria-sort="descending"
    await userEvent.click(scoreBtn)
    await expect(sortMark.classList.contains('is-desc')).toBe(true)
    await expect(scoreTh.getAttribute('aria-sort')).toBe('descending')
    const firstRowDesc = canvasElement.querySelector('tbody tr')!
    await expect(firstRowDesc.textContent).toContain('박민수') // 2,567

    // 3차 클릭: 해제 — is-active 미적용, aria-sort="none"
    await userEvent.click(scoreBtn)
    await expect(sortMark.classList.contains('is-active')).toBe(false)
    await expect(scoreTh.getAttribute('aria-sort')).toBe('none')

    // 비정렬 컬럼은 aria-sort 속성 자체가 없어야 함 — 같은 스토리에는 sortable 3개뿐이므로 검증 생략
  },
}

// bordered=false — 세로 구분선 제거, 패딩 확대, 호버 강화
export const Borderless: Story = {
  args: {
    columns: baseColumns,
    data: baseData,
    bordered: false,
    clickable: true,
  },
  render: (args) => ({
    components: { UiTable },
    setup: () => ({ args }),
    template: '<UiTable v-bind="args" />',
  }),
  play: async ({ canvasElement }) => {
    const wrap = canvasElement.querySelector('.ui-table-wrap')!
    await expect(wrap.classList.contains('is-borderless')).toBe(true)

    // 세로 구분선 없음 확인
    const firstTh = canvasElement.querySelector('thead th')!
    const thStyle = getComputedStyle(firstTh)
    await expect(thStyle.borderRightStyle).toBe('none')
  },
}

// ===== Draggable — 드래그로 행 순서 변경 (vuedraggable 지연 로드) =====
// `draggable` + `v-model:data` 조합. 이 모드에선 정렬/필터 비활성, `@reorder-end`로 종료 감지.
const dragColumns: TableColumn[] = [
  { key: '_drag', label: '', width: '40px', align: 'center' },
  { key: 'name', label: '항목', align: 'left' },
  { key: 'useYn', label: '사용', width: '80px' },
]

export const Draggable: Story = {
  name: '드래그 재정렬 (draggable)',
  parameters: {
    docs: {
      description: {
        story:
          '`draggable` + `v-model:data`로 행 순서를 드래그 변경. `drag-handle`로 핸들 셀렉터 지정(미지정 시 행 전체 드래그). 이 모드에선 정렬/필터 UI가 비활성화되고, `@reorder-end`로 드래그 종료를 감지한다. vuedraggable은 이 모드일 때만 지연 로드된다.',
      },
    },
  },
  render: () => ({
    components: { UiTable },
    setup() {
      const rows = ref([
        { id: 1, name: '지식검색', useYn: 'Y' },
        { id: 2, name: '데이터분석', useYn: 'Y' },
        { id: 3, name: '리스크진단', useYn: 'N' },
        { id: 4, name: '뉴스큐레이션', useYn: 'Y' },
      ])
      return { rows, dragColumns }
    },
    template: `
      <UiTable
        draggable
        v-model:data="rows"
        :columns="dragColumns"
        item-key="id"
        drag-handle=".drag-handle"
      >
        <template #cell-_drag>
          <span class="drag-handle" style="cursor: grab; user-select: none; color: #9aa4b2;">⣿</span>
        </template>
        <template #cell-useYn="{ value }">
          {{ value === 'Y' ? '사용' : '미사용' }}
        </template>
      </UiTable>
    `,
  }),
}

export const EditableRows: Story = {
  name: '행 순서와 셀 내부 동작',
  args: {
    columns: [{ key: 'name', label: '담당자' }, { key: 'memo', label: '메모' }],
    data: [{ id: 1, name: '김담당' }, { id: 2, name: '이담당' }],
  },
  parameters: { docs: { description: { story: '메모를 입력하고 순서를 바꿔 보세요. 일반 행도 itemKey(기본 id)를 사용합니다. 고유키가 없으면 동일한 행 객체를 재사용할 때만 편집 상태가 유지됩니다.' } } },
  render: args => ({
    components: { UiTable, UiButton },
    setup() {
      const rows = ref([...args.data])
      const action = ref('행 또는 셀 버튼을 선택하세요.')
      return { args, rows, action }
    },
    template: `
      <div>
        <UiButton @click="rows.reverse()">순서 바꾸기</UiButton>
        <UiTable :columns="args.columns" :data="rows" clickable @row-click="action = $event.name + ' 행 선택'">
          <template #cell-memo="{ row }">
            <input :aria-label="row.name + ' 메모'" placeholder="메모 입력" />
            <UiButton @click="action = row.name + ' 상세 보기'">상세</UiButton>
          </template>
        </UiTable>
        <output>{{ action }}</output>
      </div>`,
  }),
}
