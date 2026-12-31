// ispark-ui 라이브러리 엔트리
// 외부에서 사용할 컴포넌트와 글로벌 스타일을 export

// 글로벌 스타일 (CSS 변수, 아이콘 클래스, reset) — consumer가 './style.css' import 시 함께 적용
import './styles/main.scss'

// 컴포넌트
export { default as UiFilterBar } from './components/ui/UiFilterBar.vue'
export { default as UiTableToolbar } from './components/ui/UiTableToolbar.vue'
export { default as UiFormField } from './components/ui/UiFormField.vue'
export { default as UiSkeleton } from './components/ui/UiSkeleton.vue'
export { default as UiButton } from './components/ui/UiButton.vue'
export { default as UiTransfer } from './components/ui/UiTransfer.vue'
export type { TransferItem } from './components/ui/UiTransfer.vue'
export { default as UiTreeMenu } from './components/ui/UiTreeMenu.vue'
export type { TreeMenuItem, TreeMenuVariant } from './components/ui/UiTreeMenu.vue'
export { default as UiInput } from './components/ui/UiInput.vue'
export { default as UiSelect } from './components/ui/UiSelect.vue'
export type { SelectOption } from './components/ui/UiSelect.vue'
export { default as UiMultiSelect } from './components/ui/UiMultiSelect.vue'
export type { MultiSelectOption } from './components/ui/UiMultiSelect.vue'
export { default as UiModal } from './components/ui/UiModal.vue'
export { default as UiTable } from './components/ui/UiTable.vue'
export type { TableColumn, TableFilterOption } from './components/ui/UiTable.vue'
export { default as UiEmpty } from './components/ui/UiEmpty.vue'
export { default as UiPageHeader } from './components/ui/UiPageHeader.vue'
export { default as UiAlert } from './components/ui/UiAlert.vue'
export type { AlertVariant } from './components/ui/UiAlert.vue'
export { default as UiCloseButton } from './components/ui/UiCloseButton.vue'
export type { CloseButtonTone, CloseButtonSize } from './components/ui/UiCloseButton.vue'
export { default as UiIcon } from './components/ui/UiIcon.vue'
export type { IconColor } from './components/ui/UiIcon.vue'
export { default as UiAvatar } from './components/ui/UiAvatar.vue'
export type { AvatarShape } from './components/ui/UiAvatar.vue'
export { default as UiAvatarGroup } from './components/ui/UiAvatarGroup.vue'
export { default as UiBadge } from './components/ui/UiBadge.vue'
export type { BadgeVariant, BadgeSize } from './components/ui/UiBadge.vue'
export { default as UiBadgeGroup } from './components/ui/UiBadgeGroup.vue'
export { default as UiLoading } from './components/ui/UiLoading.vue'
export { default as UiToggle } from './components/ui/UiToggle.vue'
export { default as UiCheckbox } from './components/ui/UiCheckbox.vue'
export { default as UiRadio } from './components/ui/UiRadio.vue'
export { default as UiRate } from './components/ui/UiRate.vue'
export { default as UiTextarea } from './components/ui/UiTextarea.vue'
export { default as UiTooltip } from './components/ui/UiTooltip.vue'
export { default as UiPagination } from './components/ui/UiPagination.vue'
export { default as UiDropdownMenu } from './components/ui/UiDropdownMenu.vue'
export type { DropdownMenuItemDef } from './components/ui/UiDropdownMenu.vue'
export { default as UiTab } from './components/ui/UiTab.vue'
export type { TabItem } from './components/ui/UiTab.vue'
export { default as UiToast } from './components/ui/UiToast.vue'
export { default as UiDatePicker } from './components/ui/UiDatePicker.vue'
export { default as UiDateRangePicker } from './components/ui/UiDateRangePicker.vue'
export type { DateRange } from './components/ui/UiDateRangePicker.vue'
export { default as UiAccordion } from './components/ui/UiAccordion.vue'
export { default as UiDrawer } from './components/ui/UiDrawer.vue'
export { default as UiFileList } from './components/ui/UiFileList.vue'
export type { FileItem } from './components/ui/UiFileList.vue'
export { default as UiFileUpload } from './components/ui/UiFileUpload.vue'
export { default as UiMarkdownEditor } from './components/ui/UiMarkdownEditor.vue'
export type { AccordionItemDef } from './components/ui/UiAccordion.vue'
export { default as UiCalendarMonth } from './components/ui/UiCalendarMonth.vue'
export type { CalendarMonthEvent, CalendarEventSpan } from './components/ui/UiCalendarMonth.vue'

// Chart 컴포넌트 + useChart composable (Chart.js 기반, bar/line/pie/mixed/radar)
export { default as UiChart } from './components/ui/UiChart.vue'
export { useChart } from './composables/useChart'
export type { ChartType } from './composables/useChart'

// Progress 컴포넌트 — 가로 진행률 바
export { default as UiProgress } from './components/ui/UiProgress.vue'
export type { ProgressVariant, ProgressSize } from './components/ui/UiProgress.vue'

// Confirm 컴포넌트 + composable — openConfirm()으로 Promise<boolean> 반환
export { default as UiConfirm } from './components/ui/UiConfirm.vue'
export { openConfirm } from './composables/useConfirm'
export type { ConfirmOptions } from './composables/useConfirm'

// Toast composable — 어디서든 openToast() 호출
export { openToast, closeToast } from './composables/useToast'
export type {
  ToastType,
  ToastPlacement,
  ToastOptions,
  ToastItem,
} from './composables/useToast'

// 디자인 토큰 (TypeScript 타입 + 옵션 키 배열)
// SIZES / INPUT_SIZES / SHAPES + Size / InputSize / Shape 타입
export * from './design-tokens'
