import type { Meta, StoryObj } from '@storybook/vue3'
import UiFormField from './UiFormField.vue'
import UiInput from './UiInput.vue'

const meta = {
  title: 'Components/Form/UiFormField',
  component: UiFormField,
  parameters: { layout: 'padded', docs: { description: { component: '기본 슬롯의 field를 입력칸에 바인딩하세요. 레이블과 안내가 내장된 입력은 한 가지 방식만 사용하세요.' } } },
} satisfies Meta<typeof UiFormField>

export default meta

export const Playground: StoryObj<typeof meta> = {
  args: { label: '담당자', hint: '성명을 입력하세요.', required: true, error: '' },
  render: args => ({
    components: { UiFormField, UiInput },
    setup: () => ({ args }),
    template: '<UiFormField v-bind="args" v-slot="{ field }"><UiInput v-bind="field" /></UiFormField>',
  }),
}
