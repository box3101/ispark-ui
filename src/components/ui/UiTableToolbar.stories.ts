import type { Meta, StoryObj } from '@storybook/vue3'
import UiTableToolbar from './UiTableToolbar.vue'
import UiButton from './UiButton.vue'

const meta = {
  title: 'Components/Display/UiTableToolbar',
  component: UiTableToolbar,
  parameters: { layout: 'padded', docs: { description: { component: 'total은 검색 결과 전체 건수, selected는 선택 건수입니다. 기본 슬롯에 일괄 작업 버튼을 넣으세요.' } } },
} satisfies Meta<typeof UiTableToolbar>

export default meta

export const Playground: StoryObj<typeof meta> = {
  args: { title: '대학 목록', total: 1280, selected: 3 },
  render: args => ({
    components: { UiTableToolbar, UiButton },
    setup: () => ({ args }),
    template: '<UiTableToolbar v-bind="args" v-slot="{ selected }"><UiButton :disabled="!selected">선택 다운로드</UiButton></UiTableToolbar>',
  }),
}
