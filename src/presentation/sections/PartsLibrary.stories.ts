import type {Meta, StoryObj} from '@storybook/vue3'
import PartsLibrary from './PartsLibrary.vue'
import LayoutAssembler from './LayoutAssembler.vue'

const meta = {
  title: 'Presentation/Parts Library',
  component: PartsLibrary,
  tags: ['!autodocs'],
  parameters: {layout: 'fullscreen'},
} satisfies Meta<typeof PartsLibrary>
export default meta
type Story = StoryObj<typeof meta>

export const TitleParts: Story = {name: '1. 제목 파츠', args: {part: 'title'}}
export const BodyParts: Story = {name: '2. 본문 구조 파츠', args: {part: 'body'}}
export const ClosingParts: Story = {name: '3. 하단 결론 파츠', args: {part: 'closing'}}
export const Assemble: Story = {name: '4. 레이아웃 조립', render: () => ({components: {LayoutAssembler}, template: '<LayoutAssembler/>'})}
