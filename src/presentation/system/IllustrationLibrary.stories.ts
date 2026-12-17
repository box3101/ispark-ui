import type {Meta,StoryObj} from '@storybook/vue3'
import IllustrationLibrary from './IllustrationLibrary.vue'
const meta={title:'Presentation/Asset Library',component:IllustrationLibrary,parameters:{layout:'fullscreen'},tags:['!autodocs']} satisfies Meta<typeof IllustrationLibrary>
export default meta
type Story=StoryObj<typeof meta>
export const Gallery:Story={name:'아이콘 검색 및 다운로드'}
