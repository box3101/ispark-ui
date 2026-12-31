import type { Meta, StoryObj } from '@storybook/vue3'
import UiSkeleton from './UiSkeleton.vue'

const meta = {
  title: 'Components/Feedback/UiSkeleton',
  component: UiSkeleton,
  parameters: { layout: 'padded', docs: { description: { component: '실제 콘텐츠와 비슷한 크기로 지정하고 로딩이 끝나면 교체하세요. 동작 줄이기 설정을 따릅니다.' } } },
} satisfies Meta<typeof UiSkeleton>

export default meta

export const Playground: StoryObj<typeof meta> = {
  args: { lines: 3, width: '100%', shape: 'text' },
}
