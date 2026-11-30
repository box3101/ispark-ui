import {createSSRApp,h} from 'vue'
import {renderToString} from '@vue/server-renderer'
import {ComparisonDiagram,TraceabilityTable,TimelineDiagram,SlideCanvas,SemanticIcon,SlideTitle} from './components'
import {comparisonExample,traceExample} from './examples'
import {slideTokens} from './tokens'
import {galleryLayouts,validateDiagram,type DiagramData} from './layout-library-model'
import {contrastRatio} from '../../../presentation/contrast'

describe('presentation component contracts',()=>{
 it('rejects excess content instead of silently shrinking the comparison',async()=>{
  await expect(renderToString(createSSRApp({render:()=>h(ComparisonDiagram,{rows:[...comparisonExample,comparisonExample[0]]})}))).rejects.toThrow('split the slide')
 })
 it('keeps row headers and column headers in a semantic table',async()=>{
  const html=await renderToString(createSSRApp({render:()=>h(TraceabilityTable,{rows:traceExample})}))
  expect(html).toContain('<table');expect(html.match(/scope="row"/g)).toHaveLength(3);expect(html.match(/scope="col"/g)).toHaveLength(3)
 })
 it('requires evidence provenance and rejects invalid timeline bounds',async()=>{
  await expect(renderToString(createSSRApp({render:()=>h(SlideCanvas,{source:'',page:1})}))).rejects.toThrow('source')
  await expect(renderToString(createSSRApp({render:()=>h(TimelineDiagram,{tracks:[{label:'개발',start:7,end:4,text:'개발'}]})}))).rejects.toThrow('month interval')
 })
 it('escapes incoming text and fails unknown icon concepts',async()=>{
  const html=await renderToString(createSSRApp({render:()=>h(SlideTitle,{text:'<script>alert(1)</script>'})}))
  expect(html).not.toContain('<script>');expect(html).toContain('&lt;script&gt;')
  await expect(renderToString(createSSRApp({render:()=>h(SemanticIcon,{concept:'unknown'})}))).rejects.toThrow('Unknown semantic icon')
 })
 it('keeps the projection body floor and fixed role contrast',()=>{
  expect(slideTokens.type.body*.75).toBe(18)
  const c=slideTokens.colors
  for(const [fg,bg] of [[c.navy900,c.white],[c.gray900,c.white],[c.navy900,c.blue100],[c.white,c.navy900]])expect(contrastRatio(fg,bg)).toBeGreaterThanOrEqual(4.5)
 })
})

describe('발표 레이아웃의 입력 경계',()=>{
 const sample=(id:string)=>structuredClone(galleryLayouts.find(layout=>layout.id===id)!.props.data) as DiagramData
 it('계층 연결은 단일 루트와 4층을 지원하고 잘못된 연결을 거부한다',()=>{
  const data=sample('hierarchy-links')
  data.layers!.push({label:'실행',nodes:[{id:'inspect',label:'점검표 확인'}]})
  data.connections!.push({from:'check',to:'inspect',label:'실행'})
  expect(()=>validateDiagram(data)).not.toThrow()
  data.connections!.push({from:'company',to:'inspect',label:''})
  expect(()=>validateDiagram(data)).toThrow()
 })
 it('설명 6개를 허용하고 화면 위치는 최대 5개로 제한한다',()=>{
  const data=sample('screen-explanation')
  data.items.push({title:'참고 설명',body:'화면 전체에 대한 설명'})
  expect(()=>validateDiagram(data)).not.toThrow()
  data.items[5].point={x:20,y:50}
  expect(()=>validateDiagram(data)).toThrow()
 })
 it('동등 지표 4개와 비어 있는 받침 목록을 허용한다',()=>{
  const data=sample('key-metrics')
  data.metricVariant='equal'
  data.items.push({title:'기록 보관',value:'5년',body:'보관 기간'})
  data.support={variant:'cards',items:[]}
  expect(()=>validateDiagram(data)).not.toThrow()
 })
})
