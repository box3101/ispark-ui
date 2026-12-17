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

export const Covers: Story = {name: '1. 표지 템플릿', args: {kind: 'cover'}}
export const Contents: Story = {name: '2. 목차 템플릿', args: {kind: 'toc'}}
export const Closings: Story = {name: '3. 마무리 템플릿', args: {kind: 'closing'}}
