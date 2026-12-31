<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { parseDate } from '@internationalized/date'
import UiFilterBar from './components/ui/UiFilterBar.vue'
import UiTableToolbar from './components/ui/UiTableToolbar.vue'
import UiFormField from './components/ui/UiFormField.vue'
import UiSkeleton from './components/ui/UiSkeleton.vue'
import UiAccordion from './components/ui/UiAccordion.vue'
import UiAlert from './components/ui/UiAlert.vue'
import UiAvatar from './components/ui/UiAvatar.vue'
import UiBadge from './components/ui/UiBadge.vue'
import UiBadgeGroup from './components/ui/UiBadgeGroup.vue'
import UiButton from './components/ui/UiButton.vue'
import UiCheckbox from './components/ui/UiCheckbox.vue'
import UiDatePicker from './components/ui/UiDatePicker.vue'
import UiDateRangePicker from './components/ui/UiDateRangePicker.vue'
import UiEmpty from './components/ui/UiEmpty.vue'
import UiFileList from './components/ui/UiFileList.vue'
import UiFileUpload from './components/ui/UiFileUpload.vue'
import UiIcon from './components/ui/UiIcon.vue'
import UiInput from './components/ui/UiInput.vue'
import UiLoading from './components/ui/UiLoading.vue'
import UiMultiSelect from './components/ui/UiMultiSelect.vue'
import UiPageHeader from './components/ui/UiPageHeader.vue'
import UiPagination from './components/ui/UiPagination.vue'
import UiProgress from './components/ui/UiProgress.vue'
import UiRadio from './components/ui/UiRadio.vue'
import UiRate from './components/ui/UiRate.vue'
import UiSelect from './components/ui/UiSelect.vue'
import UiTab from './components/ui/UiTab.vue'
import UiTable from './components/ui/UiTable.vue'
import UiTextarea from './components/ui/UiTextarea.vue'
import UiToggle from './components/ui/UiToggle.vue'

// 무거운 두 개는 필요할 때만 불러온다.
const UiChart = defineAsyncComponent(() => import('./components/ui/UiChart.vue'))
const UiMarkdownEditor = defineAsyncComponent(() => import('./components/ui/UiMarkdownEditor.vue'))

const props = defineProps<{ name: string; fallback: string }>()

// 여기 없는 컴포넌트는 기존처럼 스토리 iframe으로 보여준다.
const drawn = new Set([
  'UiFilterBar', 'UiFormField', 'UiTableToolbar', 'UiSkeleton',
  'UiButton', 'UiInput', 'UiSelect', 'UiMultiSelect', 'UiTextarea', 'UiToggle', 'UiCheckbox', 'UiRadio',
  'UiDatePicker', 'UiDateRangePicker', 'UiMarkdownEditor', 'UiRate', 'UiAvatar', 'UiBadge', 'UiBadgeGroup',
  'UiTable', 'UiPagination', 'UiAccordion', 'UiPageHeader', 'UiEmpty', 'UiLoading', 'UiToast', 'UiProgress',
  'UiAlert', 'UiModal', 'UiTooltip', 'UiDropdownMenu', 'UiDrawer', 'UiTab', 'UiFileUpload', 'UiFileList', 'UiChart',
])
const hasPreview = computed(() => drawn.has(props.name))

const statusOptions = [
  { label: '진행 중', value: 'active' },
  { label: '완료', value: 'done' },
  { label: '대기', value: 'pending' },
]
const tabs = [
  { value: 'overview', label: '개요' },
  { value: 'activity', label: '활동' },
  { value: 'settings', label: '설정' },
]
const columns = [
  { key: 'name', label: '대학명', align: 'left' as const },
  { key: 'person', label: '담당자' },
  { key: 'department', label: '부서' },
]
const rows = [
  { name: '가람대학교', person: '김담당', department: '학생지원팀' },
  { name: '나래대학교', person: '이담당', department: '취업지원팀' },
  { name: '다온대학교', person: '박담당', department: '산학협력팀' },
]
const files = [{ id: 1, filename: '출생증명서.pdf', path: '', mimetype: 'application/pdf', size: 245760 }]
const chart = {
  categories: ['1월', '2월', '3월', '4월', '5월', '6월'],
  datasets: [{ label: '문의 건수', data: [320, 450, 380, 510, 470, 600], colorKey: 'bar.set1' }],
  maxValue: 700,
}
</script>

<template>
  <!-- 카드 전체가 링크라, 안의 컴포넌트는 보여주기만 한다. -->
  <div v-if="hasPreview" class="ispark-pv" :class="`is-${name}`" inert aria-hidden="true">
    <UiFilterBar v-if="name === 'UiFilterBar'" style="width: 100%">
      <UiInput aria-label="검색어" placeholder="대학명 검색" />
    </UiFilterBar>
    <UiTableToolbar v-else-if="name === 'UiTableToolbar'" title="대학 목록" :total="128" :selected="3" style="width: 100%">
      <UiButton variant="outline">선택 다운로드</UiButton>
    </UiTableToolbar>
    <UiSkeleton v-else-if="name === 'UiSkeleton'" :lines="3" width="80%" />
    <UiFormField v-else-if="name === 'UiFormField'" v-slot="{ field }" label="담당자" hint="실명을 입력하세요." required>
      <UiInput v-bind="field" placeholder="이름" />
    </UiFormField>
    <template v-else-if="name === 'UiButton'">
      <UiButton>저장</UiButton>
      <UiButton variant="outline">취소</UiButton>
      <UiButton variant="secondary">
        <template #icon-left><i class="icon-download" /></template>
        엑셀 다운로드
      </UiButton>
      <UiButton variant="danger">삭제</UiButton>
    </template>
    <UiInput v-else-if="name === 'UiInput'" label="대학명" model-value="가람대학교" />
    <template v-else-if="name === 'UiSelect'">
      <UiSelect label="진행 상태" model-value="active" :options="statusOptions" />
      <!-- 펼친 목록은 화면 위에 떠서 카드 안에 그릴 수 없어 토큰으로 그린다. -->
      <div class="ispark-pv-options"><span v-for="(item, index) in statusOptions" :key="item.value" :class="{ 'is-on': index === 0 }">{{ item.label }}</span></div>
    </template>
    <UiMultiSelect v-else-if="name === 'UiMultiSelect'" :model-value="['active', 'done']" :options="statusOptions" />
    <UiTextarea v-else-if="name === 'UiTextarea'" label="메시지" placeholder="내용을 입력하세요" :rows="3" />
    <template v-else-if="name === 'UiToggle'">
      <UiToggle :model-value="true" label="알림 받기" />
      <UiToggle :model-value="false" label="자동 저장" />
    </template>
    <template v-else-if="name === 'UiCheckbox'">
      <UiCheckbox :model-value="true" label="동의합니다" />
      <UiCheckbox :model-value="false" label="다음에 묻지 않기" />
    </template>
    <template v-else-if="name === 'UiRadio'">
      <UiRadio model-value="a" value="a" name="intro-radio" label="옵션 A" />
      <UiRadio model-value="a" value="b" name="intro-radio" label="옵션 B" />
      <UiRadio model-value="a" value="c" name="intro-radio" label="옵션 C" />
    </template>
    <UiDatePicker v-else-if="name === 'UiDatePicker'" :model-value="parseDate('2026-05-20')" size="md" />
    <template v-else-if="name === 'UiDateRangePicker'">
      <UiDateRangePicker mode="range" size="md" :model-value="{ start: parseDate('2026-05-20'), end: parseDate('2026-05-27') }" />
      <div class="ispark-pv-calendar">
        <b>2026년 5월</b>
        <span v-for="day in ['일', '월', '화', '수', '목', '금', '토']" :key="day" class="is-head">{{ day }}</span>
        <span
          v-for="day in 31" :key="day" :style="day === 1 ? { gridColumnStart: 6 } : undefined"
          :class="{ 'is-in': day >= 20 && day <= 27, 'is-edge': day === 20 || day === 27, 'is-first': day === 20 || day === 24, 'is-last': day === 27 || day === 23 }"
        ><i>{{ day }}</i></span>
      </div>
    </template>
    <UiMarkdownEditor v-else-if="name === 'UiMarkdownEditor'" model-value="## 마크다운 에디터&#10;**볼드 텍스트**와 *이탤릭 텍스트*를 지원합니다." />
    <UiRate v-else-if="name === 'UiRate'" :model-value="3.5" allow-half show-value readonly />

    <template v-else-if="name === 'UiAvatar'">
      <UiAvatar v-for="person in ['김담당', '이담당', '박담당']" :key="person" :name="person" size="lg" />
    </template>
    <UiBadge v-else-if="name === 'UiBadge'" variant="success" size="lg" dot>정상</UiBadge>
    <UiBadgeGroup v-else-if="name === 'UiBadgeGroup'" :gap="8">
      <UiBadge variant="success" size="md">완료</UiBadge>
      <UiBadge variant="warning" size="md">대기</UiBadge>
      <UiBadge variant="danger" size="md">실패</UiBadge>
      <UiBadge variant="info" size="md">정보</UiBadge>
      <UiBadge variant="success" shape="pill" size="md" dot>정상</UiBadge>
      <UiBadge variant="warning" shape="pill" size="md" dot>점검</UiBadge>
      <UiBadge variant="danger" shape="pill" size="md" dot>중단</UiBadge>
    </UiBadgeGroup>
    <UiTable v-else-if="name === 'UiTable'" :columns="columns" :data="rows" size="sm" />
    <UiPagination v-else-if="name === 'UiPagination'" :model-value="3" :total-count="247" :show-total="false" align="center" />
    <UiAccordion
      v-else-if="name === 'UiAccordion'" default-value="start" size="sm" variant="card"
      :items="[
        { value: 'start', title: 'ispark-ui는 어디서 시작됐나요?', content: 'team_agent_front의 핵심 UI를 분리해 만들었습니다.' },
      ]"
    />
    <UiPageHeader v-else-if="name === 'UiPageHeader'" title="통과 목록" :count="5" description="조건을 충족한 종목을 확인합니다." heading="h3" size="sm">
      <template #actions><UiButton size="sm">등록</UiButton></template>
    </UiPageHeader>

    <UiEmpty v-else-if="name === 'UiEmpty'" title="검색 결과가 없습니다." description="다른 키워드로 검색해 보세요." />
    <UiLoading v-else-if="name === 'UiLoading'" text="불러오는 중…" />
    <UiProgress v-else-if="name === 'UiProgress'" :value="28" :max="36" label="완료 28건 / 전체 36건" show-value variant="success" />
    <UiAlert v-else-if="name === 'UiAlert'" title="안내" description="데이터는 매일 장 마감 후 갱신됩니다." />
    <div v-else-if="name === 'UiToast'" class="ispark-pv-toast">
      <span><UiIcon name="check" :size="16" /></span>저장되었습니다<UiIcon name="x" :size="16" />
    </div>

    <!-- 화면 위에 떠서 실제로는 카드 안에 그릴 수 없는 것들: 열린 모습을 토큰으로 줄여 그린다. -->
    <div v-else-if="name === 'UiModal'" class="ispark-pv-stage">
      <div class="ispark-pv-modal">
        <b>변경 사항 저장</b>
        <p>저장하고 나갈까요?</p>
        <div><UiButton size="xs" variant="outline">취소</UiButton><UiButton size="xs">저장</UiButton></div>
      </div>
    </div>
    <div v-else-if="name === 'UiDrawer'" class="ispark-pv-stage">
      <div class="ispark-pv-drawer">
        <b>상세 정보</b>
        <dl><dt>담당자</dt><dd>김담당</dd><dt>부서</dt><dd>학생지원팀</dd></dl>
      </div>
    </div>
    <div v-else-if="name === 'UiTooltip'" class="ispark-pv-tooltip">
      <span>초기화</span>
      <UiButton variant="outline" icon-only aria-label="초기화"><template #icon-left><UiIcon name="rotate-cw" :size="18" /></template></UiButton>
    </div>
    <div v-else-if="name === 'UiDropdownMenu'" class="ispark-pv-menu">
      <span class="is-active"><UiIcon name="pencil" :size="16" />수정</span>
      <span><UiIcon name="copy" :size="16" />복제</span>
      <span class="is-danger"><UiIcon name="trash-2" :size="16" />삭제</span>
    </div>

    <template v-else-if="name === 'UiTab'">
      <UiTab model-value="overview" :tabs="tabs" align="left" />
      <UiTab model-value="overview" :tabs="tabs" variant="segment" />
      <UiTab model-value="overview" :tabs="tabs" variant="pill" />
    </template>
    <UiFileUpload v-else-if="name === 'UiFileUpload'" variant="dropzone" />
    <UiFileList v-else-if="name === 'UiFileList'" :files="files" :get-url="path => path" :deletable="false" />
    <UiChart v-else-if="name === 'UiChart'" type="bar" :config="chart" />
  </div>
  <iframe v-else class="ispark-pv-frame" tabindex="-1" aria-hidden="true" loading="lazy" :title="`${name} preview`" :src="fallback" />
</template>
