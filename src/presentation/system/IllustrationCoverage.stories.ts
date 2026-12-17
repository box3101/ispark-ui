import type {Meta,StoryObj} from '@storybook/vue3'
import SemanticPairsTable from './SemanticPairs.vue'
import {proposalIcons} from '../../../presentation/icons/icon-map'
import './system.css'
import {themeVariables} from './tokens'
const meta={title:'Presentation/Asset Library',parameters:{layout:'fullscreen'},tags:['!autodocs']} satisfies Meta
export default meta
type Story=StoryObj<typeof meta>
export const SemanticPairs:Story={name:'의미별 아이콘 대응표 · SVG와 입체',render:()=>({components:{SemanticPairsTable},template:'<SemanticPairsTable/>'})}
