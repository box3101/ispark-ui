import type {Meta, StoryObj} from '@storybook/vue3'
import TemplateStudio from './TemplateStudio.vue'

const meta = {
  title: 'Presentation/Slide Templates',
  component: TemplateStudio,
  tags: ['!autodocs'],
  parameters: {layout: 'fullscreen'},
} satisfies Meta<typeof TemplateStudio>
export default meta
type Story = StoryObj<typeof meta>

export const Covers: Story = {
  name: '1. 표지 템플릿',
  args: {kind: 'cover'},
  parameters: {docs: {description: {
    story: '상승 화살표형은 하단의 둥근 막대 위로 곡선 화살표가 올라갑니다. 선택한 색은 화살표와 막대, 제목 둘째 줄에 함께 적용됩니다.',
  }}},
}
export const Contents: Story = {
  name: '2. 목차 템플릿', args: {kind: 'toc'},
  parameters: {docs: {description: {story: '대표 아이콘형은 오른쪽 패널에서 왼쪽 아래 아이콘을 바꿀 수 있습니다. 상승 화살표형은 곡선 화살표와 여섯 막대를 사용합니다.'}}},
}
export const Closings: Story = {
  name: '3. 마무리 템플릿', args: {kind: 'closing'},
  parameters: {docs: {description: {story: '상승 화살표형은 표지와 같은 곡선 화살표를 사용하며 감사 인사와 연락처를 편집할 수 있습니다.'}}},
}
