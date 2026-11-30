<script setup lang="ts">
import CoverageAnalysis from './CoverageAnalysis.vue'
import RelationshipDiagram from './RelationshipDiagram.vue'
import PresentationBadge from './PresentationBadge.vue'
import {presentationAssetUrl} from './asset-url'
import EmphasisText from './EmphasisText.vue'
import TraceabilityDiagram from './TraceabilityDiagram.vue'
import ProcessDiagramCards from './ProcessDiagramCards.vue'
import EvidenceSourceCards from './EvidenceSourceCards.vue'
import KeyMetricsDashboard from './KeyMetricsDashboard.vue'
import MilestoneGantt from './MilestoneGantt.vue'
import DeliveryOrganization from './DeliveryOrganization.vue'
import AlternativeComparisonTable from './AlternativeComparisonTable.vue'
import RiskResponseMatrix from './RiskResponseMatrix.vue'

import {computed,provide,watchEffect,useId} from 'vue'
import {illustrationStyleKey,type IllustrationStyle} from './illustration-style'
import UiIcon from '../../components/ui/UiIcon.vue'
import IllustrationIcon from './IllustrationIcon.vue'
import {themeVariables} from './tokens'
import {sampleSource,validateDiagram,type DiagramData} from './layout-library-model'
const props=withDefaults(defineProps<{data:DiagramData;iconStyle?:IllustrationStyle;background?:string;source?:string;page?:number}>(),{iconStyle:'illustrated',background:'/presentation/illustrated/jeju-background.png',source:sampleSource,page:1})
provide(illustrationStyleKey,computed(()=>props.iconStyle))
watchEffect(()=>validateDiagram(props.data))
const marker=useId().replace(/[^a-zA-Z0-9_-]/g,'')+'arrow'
const dark=computed(()=>['cover','section'].includes(props.data.kind))
const coverHighlight=computed(()=>{
 const {kind,subtitle,subtitleHighlight}=props.data
 if(kind!=='cover'||!subtitleHighlight)return null
 const start=subtitle.indexOf(subtitleHighlight)
 return start<0?null:{before:subtitle.slice(0,start),phrase:subtitleHighlight,after:subtitle.slice(start+subtitleHighlight.length)}
})
const summaryParts = computed(() => {
  const {kind,takeaway,laneTakeawayHighlights}=props.data
  const highlights=kind==='architecture'?laneTakeawayHighlights:undefined
  if (!highlights || !takeaway) return []
  const parts: {text: string; column?: number}[] = []
  const matches = highlights.map((text, column) => ({
    text, column, start: takeaway.indexOf(text),
  })).filter(m => m.text && m.start >= 0).sort((a, b) => a.start - b.start)
  let cursor = 0
  for (const match of matches) {
    if (match.start < cursor) continue
    parts.push({text: takeaway.slice(cursor, match.start)}, match)
    cursor = match.start + match.text.length
  }
  if (parts.length) parts.push({text: takeaway.slice(cursor)})
  return parts
})
const laneColors=['var(--ds-blue600)','var(--ds-teal700,#007580)','var(--ds-navy700)','var(--ds-orange700)']
const nodeLanes=computed(()=>{
 const lanes=new Map<string,number>()
 props.data.layers?.[1]?.nodes.forEach((node,index)=>lanes.set(node.id,index))
 for(const node of props.data.layers?.[2]?.nodes??[]){
  const incoming=(props.data.connections??[]).filter(edge=>edge.to===node.id)
  const sources=new Set(incoming.map(edge=>lanes.get(edge.from)))
  const lane=lanes.get(incoming[0]?.from)
  if(sources.size===1&&lane!==undefined)lanes.set(node.id,lane)
 }
 return lanes
})
const architectureIcons:Record<string,string>={'legacy-server':'server',people:'users',staffing:'user',organization:'network','performance-target':'target',integration:'link','data-migration':'database',deliverable:'file-text','converted-data':'database'}
const position=(id:string)=>{
 const layer=props.data.layers!.findIndex(l=>l.nodes.some(n=>n.id===id))
 const nodes=props.data.layers![layer].nodes
 return {x:148+(nodes.findIndex(n=>n.id===id)+.5)*796/nodes.length,y:layer*132}
}
const edges=computed(()=>(props.data.connections??[]).map(c=>({ ...c,a:position(c.from),b:position(c.to),lane:nodeLanes.value.get(c.from)??nodeLanes.value.get(c.to)??0})))
</script>
<template>
 <section class="pl-slide" :class="['pl-kind-'+data.kind,{'pl-dark':dark,'pl-composed':data.support?.items.length}]" :style="themeVariables">
  <img v-if="background" class="pl-background" :src="presentationAssetUrl(background)" alt=""/><div class="pl-wash"/>
  <header class="pl-heading"><p data-fit>{{data.section}}</p><h1 data-fit><EmphasisText v-if="data.kind==='cover' && data.coverEmphasis" :text="data.title" :highlight="data.coverEmphasis" tone="bold"/><template v-else>{{data.title}}</template></h1><p class="pl-subtitle" data-fit><template v-if="coverHighlight">{{coverHighlight.before}}<strong class="pl-cover-emphasis">{{coverHighlight.phrase}}</strong>{{coverHighlight.after}}</template><template v-else>{{data.subtitle}}</template></p></header>
  <main class="pl-body">
   <div v-if="data.kind==='section'" class="pl-chapter" data-fit>{{data.number}}</div>
   <div v-else-if="data.kind==='cover'" class="pl-cover-line">{{data.takeaway}}</div>
   <ProcessDiagramCards v-else-if="data.kind==='process'" :items="data.items" :variant="data.processVariant" :highlight-last="data.highlightLast" :output-label="data.outputLabel" :reverse-label="data.reverseLabel"/>
   <EvidenceSourceCards v-else-if="data.kind==='evidence'" :illustrated-flow="data.evidenceVariant==='illustrated-flow'" :compact="!!data.support?.items.length" :items="data.items" :criteria-label="data.criteriaLabel"/>
   <KeyMetricsDashboard v-else-if="data.kind==='metrics'" :items="data.items" :variant="data.metricVariant" :primary-index="data.primaryMetricIndex" :accent="data.emphasisColor"/>
   <CoverageAnalysis v-else-if="data.kind==='coverage' && data.coverage" :coverage="data.coverage" :items="data.items"/>
   <RelationshipDiagram v-else-if="['hierarchy','role-screens','cycle'].includes(data.kind)" :data="data"/>
   <div v-else-if="data.kind==='architecture'" class="pl-architecture">
    <svg class="pl-edges" viewBox="0 0 944 376" role="img" aria-label="계층 간 연결 관계"><defs><marker v-for="(color,index) in laneColors" :key="index" :id="marker+index" :style="{color}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="currentColor"/></marker></defs><g v-for="(e,i) in edges" :key="i"><path :d="`M ${e.a.x} ${e.a.y+80} L ${e.a.x} ${e.a.y+106} L ${e.b.x} ${e.a.y+106} L ${e.b.x} ${e.b.y-4}`" :style="{stroke:laneColors[e.lane]}" :marker-end="`url(#${marker}${e.lane})`"/><text :x="(e.a.x+e.b.x)/2+8" :y="e.a.y+111">{{e.label}}</text></g></svg>
    <div v-for="(layer,level) in data.layers" :key="layer.label" class="pl-layer" :data-level="level"><h2 data-fit>{{layer.label==='data'?'데이터':layer.label}}</h2><div class="pl-nodes" :style="{gridTemplateColumns:`repeat(${layer.nodes.length},1fr)`}"><article v-for="node in layer.nodes" :key="node.id" :style="{'--lane':laneColors[nodeLanes.get(node.id)??-1]||'var(--ds-navy700)'}"><UiIcon v-if="node.lineIcon||node.icon" :name="node.lineIcon||architectureIcons[node.icon||'']||'layers'" :size="40" :stroke-width="1.7" aria-hidden="true"/><strong data-fit>{{node.label}}</strong></article></div></div>
   </div>
   <MilestoneGantt v-else-if="data.kind==='timeline'" :months="data.months!" :tracks="data.tracks!"/>
   <DeliveryOrganization v-else-if="data.kind==='organization'" :items="data.items"/>
   <TraceabilityDiagram v-else-if="data.kind==='trace'" :rows="data.items" :headers="data.headers" :variant="data.traceVariant" :accent="data.emphasisColor"/>
   <AlternativeComparisonTable v-else-if="data.kind==='table'" :items="data.items" :headers="data.headers" :subtitles="data.optionSubtitles" :visuals="data.optionVisuals"/>
   <RiskResponseMatrix v-else-if="data.kind==='risk'" :items="data.items" :headers="data.headers"/>
   <div v-else-if="data.kind==='screen'" class="pl-screen" :class="{dense:data.items.length>3}"><figure><div v-if="data.screen" class="screen-fit"><div class="screen-image"><img :src="presentationAssetUrl(data.screen.src)" :alt="data.screen.alt"/><template v-for="(item,i) in data.items" :key="i"><b v-if="item.point" class="screen-pin" :style="{left:`clamp(13px,${item.point.x}%,calc(100% - 13px))`,top:`clamp(13px,${item.point.y}%,calc(100% - 13px))`}">{{i+1}}</b></template></div></div><div v-else class="pl-screen-placeholder"><IllustrationIcon name="legacy-server" :size="140"/><strong>화면 이미지 영역</strong><p>실제 서비스 화면으로 교체</p></div><figcaption>{{data.screen?.alt||'화면 미등록 · 설명용 자리 표시'}}</figcaption></figure><ol><li v-for="(item,i) in data.items" :key="i"><span>{{String(i+1).padStart(2,'0')}}</span><h2 data-fit>{{item.title}}<PresentationBadge :text="item.badge"/></h2><p data-fit>{{item.body}}</p></li></ol></div>
   <div v-else class="pl-cards" :class="{dense:data.items.length>3}" :style="{gridTemplateColumns:`repeat(${data.items.length>3?Math.ceil(data.items.length/2):data.items.length},minmax(0,1fr))`}"><article v-for="(item,i) in data.items" :key="i" class="pl-panel"><span class="pl-index">{{String(i+1).padStart(2,'0')}}</span><IllustrationIcon v-if="item.icon" :name="item.icon" :size="132"/><h2 data-fit>{{item.title}}<PresentationBadge :text="item.badge"/></h2><p data-fit>{{item.body}}</p><strong v-if="item.detail" class="pl-evidence" data-fit>{{item.detail}}</strong></article></div>
  </main>
  <ol v-if="data.support?.items.length" class="pl-support" :class="data.support.variant" aria-label="보조 설명">
   <li v-for="(item,index) in data.support.items" :key="index">
    <span v-if="data.support.variant==='rows'" class="support-index">{{String(index+1).padStart(2,'0')}}</span>
    <IllustrationIcon v-if="item.icon && data.support.variant==='cards'" :name="item.icon" :size="46"/><strong>{{item.title}}</strong><span><EmphasisText :text="item.text" :highlight="item.highlight" tone="bold"/></span>
   </li>
  </ol>
  <aside v-if="data.takeaway&&!dark" class="pl-takeaway" data-fit><template v-if="summaryParts.length"><template v-for="(part,i) in summaryParts" :key="i"><strong v-if="part.column!==undefined" :style="{color:laneColors[part.column]}">{{part.text}}</strong><template v-else>{{part.text}}</template></template></template><template v-else-if="data.takeawayHighlight&&data.takeaway.includes(data.takeawayHighlight)">{{data.takeaway.slice(0,data.takeaway.indexOf(data.takeawayHighlight))}}<strong class="pl-takeaway-emphasis">{{data.takeawayHighlight}}</strong>{{data.takeaway.slice(data.takeaway.indexOf(data.takeawayHighlight)+data.takeawayHighlight.length)}}</template><template v-else>{{data.takeaway}}</template></aside>
  <footer class="pl-footer"><span>{{source}}</span><span>{{String(page).padStart(2,'0')}}</span></footer>
 </section>
</template>
<style scoped>
.pl-slide,.pl-slide *{box-sizing:border-box}.pl-slide{width:1040px;height:720px;position:relative;overflow:hidden;color:var(--ds-navy900);background:white;font-family:var(--presentation-font);print-color-adjust:exact}.pl-slide h1,.pl-slide h2,.pl-slide p,.pl-slide figure{margin:0;white-space:pre-line;word-break:keep-all}.pl-background,.pl-wash{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pl-wash{background:linear-gradient(90deg,rgba(255,255,255,.99) 0%,rgba(255,255,255,.94) 40%,rgba(255,255,255,.25)),linear-gradient(0deg,rgba(255,255,255,.9) 0%,rgba(255,255,255,.85) 58%,transparent 80%)}.pl-heading{position:absolute;left:48px;right:48px;top:34px}.pl-heading>p:first-child{font-size:var(--type-detail);color:var(--ds-blue600);font-weight:var(--weight-bold);letter-spacing:.3px}.pl-heading h1{font-size:var(--type-title);line-height:1.25;margin-top:20px;letter-spacing:-1.3px;font-weight:var(--weight-bold)}.pl-heading .pl-subtitle{font-size:var(--type-label);color:#526c7e;margin-top:12px}.pl-body{position:absolute;left:48px;right:48px;top:200px;height:376px}.pl-footer{position:absolute;left:48px;right:48px;bottom:22px;padding-top:12px;border-top:1px solid var(--ds-blue100);display:flex;justify-content:space-between;font-size:var(--type-source);color:#526c7e}.pl-takeaway{position:absolute;left:48px;right:48px;bottom:69px;padding:16px 22px;border-left:5px solid var(--ds-orange500);border-radius:8px;background:var(--ds-navy900);color:white;font-size:var(--type-body);font-weight:var(--weight-bold)}.pl-process,.pl-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;height:100%}.pl-panel{position:relative;border:1px solid #b8d9eb;border-radius:14px;background:linear-gradient(150deg,#fff 50%,#e5f2fa);padding:22px;box-shadow:0 6px 18px #092e4909}.pl-panel .proposal-illustration-icon{margin:5px auto 14px}.pl-panel h2{font-size:var(--type-body);line-height:1.3;font-weight:var(--weight-bold)}.pl-panel p{font-size:var(--type-supporting);line-height:1.55;margin-top:14px}.pl-index{position:absolute;top:17px;left:17px;font-size:var(--type-label);color:var(--ds-blue600);font-weight:var(--weight-bold)}.pl-process .pl-panel{text-align:center;padding:18px 12px}.pl-process .pl-panel h2{font-size:var(--type-heading)}.pl-process .pl-panel p{font-size:var(--type-supporting)}.pl-output{border-top:1px solid #c8deec;margin-top:20px;padding-top:12px}.pl-output small{display:block;font-size:var(--type-source);color:#526c7e;margin-bottom:6px}.pl-output strong{font-size:var(--type-label)}.pl-next{position:absolute;right:-24px;top:160px;z-index:2;width:24px;font-size:var(--type-step);color:var(--ds-blue600)}.pl-architecture{position:relative;height:376px}.pl-layer{height:80px;margin-bottom:52px;display:grid;grid-template-columns:130px 1fr;gap:18px;position:relative}.pl-layer h2{display:flex;align-items:center;justify-content:center;background:var(--ds-navy900);color:white;font-size:var(--type-body);border-radius:10px}.pl-nodes{display:grid;gap:16px}.pl-nodes article{background:linear-gradient(120deg,white,#edf7fd);border:1px solid #b5d3e5;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:6px}.pl-nodes strong{font-size:var(--type-supporting)}.pl-edges{position:absolute;inset:0;width:944px;height:376px;overflow:visible;color:var(--ds-blue600)}.pl-edges path:not(defs path){stroke:var(--ds-blue600);stroke-width:1.7;fill:none}.pl-edges text{font-size:var(--type-source);fill:var(--ds-navy700);paint-order:stroke;stroke:white;stroke-width:4px}.pl-gantt,.pl-table{border-collapse:collapse;width:100%;table-layout:fixed;background:rgba(255,255,255,.96);border-bottom:2px solid var(--ds-navy700)}.pl-gantt thead th,.pl-table thead th{background:var(--ds-navy900);color:white;height:55px;font-size:var(--type-supporting);font-weight:var(--weight-bold)}.pl-gantt th:first-child{width:150px}.pl-gantt tbody th{height:73px;text-align:left;padding-left:18px;font-size:var(--type-body);border-bottom:1px solid #deebf3}.pl-gantt td{position:relative;padding:0;border-bottom:1px solid #deebf3}.pl-gridlines{position:absolute;inset:0;background-image:linear-gradient(to right,#dceaf3 1px,transparent 1px)}.pl-bar{position:absolute;top:19px;height:35px;background:linear-gradient(90deg,var(--ds-blue600),var(--ds-blue500));border-radius:5px;display:flex;align-items:center;justify-content:center;color:white;font-size:var(--type-detail);font-weight:var(--weight-bold)}.pl-bar b{position:absolute;right:-8px;color:var(--ds-orange500);font-size:var(--type-body);text-shadow:0 0 3px white}.pl-table th,.pl-table td{padding:20px 24px;text-align:left}.pl-table tbody th,.pl-table tbody td{height:104px;border-bottom:1px solid #dceaf3;font-size:var(--type-body);line-height:1.5}.pl-table tbody th{background:#edf6fb}.pl-table tbody th span{color:var(--ds-blue600);font-size:var(--type-detail);margin-right:12px}.pl-table td:last-child{font-weight:var(--weight-bold)}.pl-value{font-size:var(--type-display);font-weight:var(--weight-bold);color:var(--ds-blue600);margin:45px 0 28px;letter-spacing:-2px}.pl-evidence{display:block;border-top:1px solid #c8deec;margin-top:22px;padding-top:15px;font-size:var(--type-detail);color:var(--ds-blue600)}.pl-org .pl-leader{position:relative;margin:0 auto 43px;width:340px;background:var(--ds-navy900);color:white;padding:18px;text-align:center;border-radius:12px}.pl-leader strong{font-size:var(--type-body)}.pl-leader p{font-size:var(--type-label);margin-top:7px}.pl-leader:after{content:'';position:absolute;left:50%;height:24px;border-left:2px solid var(--ds-blue300);bottom:-24px}.pl-teams{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.pl-teams:before{content:'';position:absolute;left:16.5%;right:16.5%;top:-20px;border-top:2px solid var(--ds-blue300)}.pl-teams .pl-panel{padding:10px 20px;text-align:center;height:236px}.pl-teams .pl-panel:before{content:'';position:absolute;left:50%;top:-21px;height:20px;border-left:2px solid var(--ds-blue300)}.pl-teams .proposal-illustration-icon{margin:0 auto}.pl-teams h2{font-size:var(--type-body)}.pl-teams p{font-size:var(--type-supporting);margin-top:8px}.pl-screen{display:grid;grid-template-columns:1.65fr 1fr;gap:32px;height:100%}.pl-screen figure{min-width:0;border:1px solid #b8d9eb;background:white;border-radius:12px;overflow:hidden}.pl-screen figure>img{display:block;width:100%;height:330px;object-fit:contain}.pl-screen figcaption{font-size:var(--type-source);color:#526c7e;text-align:center;padding:12px}.pl-screen-placeholder{height:330px;background:linear-gradient(145deg,#f8fcff,#e1eff9);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px}.pl-screen-placeholder strong{font-size:var(--type-body)}.pl-screen-placeholder p{font-size:var(--type-label)}.pl-screen ol{padding:0;margin:0;list-style:none}.pl-screen li{position:relative;padding:15px 0 24px 45px;border-bottom:1px solid #dceaf3}.pl-screen li>span{position:absolute;left:0;top:19px;font-weight:var(--weight-bold);color:var(--ds-blue600);font-size:var(--type-label)}.pl-screen li h2{font-size:var(--type-body)}.pl-screen li p{font-size:var(--type-supporting);line-height:1.5;margin-top:10px}.pl-dark .pl-background{object-position:center}.pl-dark .pl-wash{background:linear-gradient(90deg,#092e49ed,#092e4999 65%,#092e4933)}.pl-dark .pl-heading{top:150px;right:80px}.pl-dark .pl-heading h1{font-size:var(--type-display);line-height:1.25;color:white;margin-top:34px;max-width:820px}.pl-dark .pl-heading>p:first-child{color:#9ed6ff;font-size:var(--type-supporting)}.pl-dark .pl-heading .pl-subtitle{color:#dfedf6;margin-top:26px;font-size:var(--type-body)}.pl-dark .pl-footer{color:#dfedf6;border-color:#76b1e166}.pl-dark .pl-body{top:495px;color:white}.pl-chapter{font-size:var(--type-display);line-height:1.2;font-weight:var(--weight-bold);color:#76b1e1}.pl-cover-line{font-size:var(--type-body);border-left:4px solid var(--ds-orange500);padding:12px 20px}.pl-kind-closing .pl-panel{padding-top:24px}.pl-kind-metrics .pl-panel{border-top:4px solid var(--ds-blue600)}
.pl-cover-emphasis{color:var(--ds-text-emphasis-inverse,#ffbd80);font-weight:var(--weight-bold)}
.pl-kind-trace .pl-takeaway{font-weight:var(--weight-regular)}.pl-takeaway-emphasis{color:var(--ds-text-emphasis-inverse,#ffbd80);font-weight:var(--weight-bold)}

.pl-kind-process .pl-body{top:200px;height:380px}.pl-process .pl-panel{padding:16px 12px}.pl-process .proposal-illustration-icon{width:102px;height:102px;margin:5px auto 10px}.pl-process .pl-output{margin-top:12px;padding-top:10px}.pl-kind-trace .pl-body{top:200px}.pl-heading h1{font-size:var(--type-title)}
.pl-kind-evidence .pl-takeaway,.pl-kind-process .pl-takeaway{box-shadow:inset 5px 0 var(--presentation-accent,transparent);background:color-mix(in srgb,var(--presentation-accent,#eaf5fc) 12%,#eaf5fc)}
</style>
<style scoped>
.pl-kind-risk .pl-body{height:364px}
.pl-kind-risk .pl-takeaway{background:#eaf5fc;color:var(--ds-navy900);font-weight:var(--weight-regular)}
.pl-kind-risk .pl-takeaway-emphasis{color:var(--ds-orange700,#b85610)}
.pl-kind-evidence .pl-takeaway,.pl-kind-process .pl-takeaway{box-shadow:inset 5px 0 var(--presentation-accent,transparent);background:color-mix(in srgb,var(--presentation-accent,#eaf5fc) 12%,#eaf5fc)}
</style>
<style scoped>
.pl-kind-table .pl-body{height:364px}
.pl-kind-table .pl-takeaway{background:#eaf5fc;color:var(--ds-navy900);font-weight:var(--weight-regular)}
.pl-kind-table .pl-takeaway-emphasis{color:var(--ds-orange700,#b85610)}
.pl-kind-evidence .pl-takeaway,.pl-kind-process .pl-takeaway{box-shadow:inset 5px 0 var(--presentation-accent,transparent);background:color-mix(in srgb,var(--presentation-accent,#eaf5fc) 12%,#eaf5fc)}
</style>
<style scoped>
.pl-kind-evidence .pl-body{top:190px;height:374px}
.pl-kind-evidence .pl-takeaway{background:#eaf5fc;color:var(--ds-navy900);font-weight:var(--weight-regular)}
.pl-kind-evidence .pl-takeaway-emphasis{color:var(--ds-orange700,#b85610)}
.pl-kind-evidence .pl-takeaway,.pl-kind-process .pl-takeaway{box-shadow:inset 5px 0 var(--presentation-accent,transparent);background:color-mix(in srgb,var(--presentation-accent,#eaf5fc) 12%,#eaf5fc)}
</style>
<style scoped>
.pl-kind-process .pl-takeaway{background:#eaf5fc;color:var(--ds-navy900);font-weight:var(--weight-regular)}
.pl-kind-process .pl-takeaway-emphasis{color:var(--ds-orange700,#b85610)}
.pl-kind-process .pl-body{height:364px}
.pl-kind-evidence .pl-takeaway,.pl-kind-process .pl-takeaway{box-shadow:inset 5px 0 var(--presentation-accent,transparent);background:color-mix(in srgb,var(--presentation-accent,#eaf5fc) 12%,#eaf5fc)}

/* Keep the photograph in the heading so every process card has the same backdrop. */
.pl-kind-process .pl-background,.pl-kind-process .pl-wash{height:190px;bottom:auto}
.pl-kind-process .pl-background{object-position:center 30%}
.pl-kind-process .pl-wash{background:linear-gradient(90deg,#fffffff7 0%,#fffffff0 45%,#ffffff40),linear-gradient(0deg,#fff,transparent 75%)}
.pl-architecture .pl-nodes article{text-align:center;white-space:pre-line}
.pl-layer[data-level="1"] .pl-nodes article{background:white;border:2px solid var(--lane);color:var(--lane)}
.pl-layer[data-level="2"] .pl-nodes article{background:color-mix(in srgb,var(--lane) 10%,white);border-color:color-mix(in srgb,var(--lane) 32%,white)}
.pl-kind-architecture .pl-takeaway{background:#eaf5fc;color:var(--ds-navy900);border-left:5px solid var(--ds-orange500);font-weight:var(--weight-regular)}
.pl-kind-architecture .pl-takeaway-emphasis{color:var(--ds-orange700)}
.pl-slide.pl-composed .pl-body{top:182px;height:374px;transform:scale(.73);transform-origin:top center}
.pl-support{position:absolute;inset:462px 48px auto;margin:0;padding:0;list-style:none;display:grid;gap:6px;color:var(--ds-navy900);font-size:16px;line-height:1.35}
.pl-support.cards{grid-auto-flow:column;grid-auto-columns:1fr;gap:12px}
.pl-slide .pl-support li{margin:0;line-height:1.35;background:#f4f8fb;border:1px solid #d4e3ed}
.pl-support.cards li{padding:12px 16px;border-top:3px solid var(--ds-teal700,#007580);border-radius:6px}
.pl-support.cards strong{display:block;margin-bottom:6px}
.pl-support.rows li{display:grid;grid-template-columns:28px 144px 1fr;align-items:center;gap:10px;padding:5px 12px;border-radius:4px}
.support-index{color:var(--ds-teal700,#007580);font-weight:700}
.pl-slide.pl-composed:is(.pl-kind-timeline,.pl-kind-process) .pl-body{height:268px;transform:none}
.pl-composed :deep(.process-card){padding-top:9px}
.pl-composed :deep(.process-card .icon-slot){height:46px;margin:2px 0}
.pl-composed :deep(.process-card .icon-slot img){width:48px;height:48px}
.pl-composed :deep(.process-card h2){font-size:22px}
.pl-composed :deep(.process-card .step-body){margin:5px 0;font-size:18px;line-height:1.35}
.pl-composed :deep(.process-card .step-output){padding:6px 10px 8px}
.pl-composed :deep(.gantt-stage){padding:2px 10px}
.pl-composed :deep(.gantt-stage img){width:38px;height:38px}
.pl-slide:not(.pl-composed):is(.pl-kind-metrics,.pl-kind-trace) .pl-body{height:362px}

.pl-kind-closing .pl-panel{--card-ink:#075dad;background:#fff;border:0;border-top:6px solid var(--card-ink);padding:20px 24px;box-shadow:0 6px 20px #092e4914}
.pl-kind-closing .pl-panel:nth-child(2){--card-ink:#00767c}
.pl-kind-closing .pl-panel:nth-child(3){--card-ink:#594498}
.pl-kind-closing .pl-index{font-size:32px;line-height:1;font-weight:700;letter-spacing:-1px;color:var(--card-ink)}
.pl-kind-closing .pl-panel .proposal-illustration-icon{width:140px;height:140px;margin:0 auto 8px}
.pl-kind-closing .pl-panel h2{padding-top:12px;border-top:1px solid #ccdde7;color:var(--card-ink);font-size:28px}


.pl-slide:not(.pl-dark):not(:has(.pl-takeaway)):not(.pl-composed) .pl-body{height:auto;bottom:60px}
.pl-slide.pl-composed:not(:has(.pl-takeaway)) .pl-body{top:180px}
.pl-slide.pl-composed:not(:has(.pl-takeaway)) .pl-support{top:auto;bottom:56px}
.pl-slide.pl-composed:not(:has(.pl-takeaway)):is(.pl-kind-process,.pl-kind-timeline) .pl-body{height:310px}
.pl-kind-closing .pl-cards.dense{grid-auto-rows:minmax(0,1fr);gap:12px}
.pl-kind-closing .dense .pl-panel{display:grid;grid-template-columns:50px 1fr;grid-template-rows:auto 1fr;align-content:center;align-items:center;gap:5px 10px;padding:12px 16px}
.pl-kind-closing .dense .pl-index{font-size:20px}.pl-kind-closing .dense .proposal-illustration-icon{grid-column:1;grid-row:2;width:50px;height:50px;margin:0}
.pl-kind-closing .dense .pl-panel h2{grid-row:1;grid-column:2;border:0;padding:0;font-size:20px}.pl-kind-closing .dense .pl-panel p{grid-column:2;font-size:17px;line-height:1.4;margin:0}
.pl-screen figure{display:grid;grid-template-rows:minmax(0,1fr) auto}.screen-fit{container-type:size;display:grid;place-items:center;min-height:0}
.screen-image{position:relative;line-height:0;max-width:100%}.screen-image img{width:auto;height:auto;max-width:100cqw;max-height:100cqh}
.screen-pin{position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;border-radius:50%;background:#0063aa;color:white;border:2px solid white;width:26px;height:26px;font-size:15px;line-height:1}
.pl-screen.dense ol{display:grid;grid-auto-rows:minmax(0,1fr)}.pl-screen.dense li{padding:4px 0 4px 34px;align-content:center}.pl-screen.dense li>span{top:50%;transform:translateY(-50%)}.pl-screen.dense li h2{font-size:18px}.pl-screen.dense li p{font-size:15px;margin-top:2px}


.pl-slide.pl-composed:not(:has(.pl-takeaway)):not(.pl-kind-process):not(.pl-kind-timeline) .pl-body{transform:scale(.88)}


.pl-kind-cover .pl-wash{background:linear-gradient(90deg,#00152ba8,transparent 78%)}
.pl-kind-cover .pl-heading{top:172px}
.pl-kind-cover .pl-heading h1{font-size:66px;line-height:1.14;letter-spacing:-2.5px;margin:18px 0}
.pl-kind-cover .pl-heading h1 :deep(mark){color:#ffad63}
.pl-kind-cover .pl-heading .pl-subtitle{color:#fff}
.pl-kind-cover .pl-body{top:512px}


.pl-architecture .pl-layer {box-shadow:none}
.pl-layer h2 {padding:8px 12px;text-align:center;word-break:keep-all;text-wrap:balance;font-size:20px;line-height:1.25}
.pl-layer .pl-nodes {gap:10px;min-width:0}
.pl-layer .pl-nodes article {position:relative;min-width:0;padding:6px 8px;flex-direction:column;gap:3px;background:#fff;box-shadow:0 3px 7px #0c3b5017}
.pl-layer .pl-nodes strong {font-size:17px;line-height:1.23;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
.pl-layer .pl-nodes article .ui-icon {width:29px;height:29px;padding:4px;border-radius:50%;background:#dfedf5;color:#10547a;flex-shrink:0}
.pl-layer[data-level="1"] .pl-nodes article {border-width:1px;border-top-width:4px}
.pl-layer[data-level="2"] .pl-nodes article {background:#edf4f8}


.pl-screen ol {position:relative;isolation:isolate}
.pl-screen ol::before {content:'';position:absolute;inset:12px auto 12px 15px;width:4px;background:#74c7db;z-index:-1}
.pl-slide .pl-screen ol li {background:#eff8fb;border:1px solid #b4dce8;border-radius:10px;box-shadow:0 3px 7px #0c415215;padding-inline:44px 10px}
.pl-slide .pl-screen li>span {left:7px;width:26px;height:26px;display:grid;place-items:center;font-size:14px;color:#fff;background:#086491;border-radius:50%;box-shadow:0 0 0 3px #a4dfeb}
.pl-nodes article:not(:has(.ui-icon))::before {content:'';display:block;width:24px;height:3px;background:var(--lane);border-radius:2px}


.pl-support.cards li:has(img){display:grid;grid-template-columns:46px 1fr;align-items:center;gap:6px 10px;background:#ebf6fb;border:1px solid #a8cedf;border-top:4px solid #12728a;padding:12px}
.pl-support.cards li:has(img)>strong{font-size:19px;margin:0}.pl-support.cards li:has(img)>span{grid-column:1/-1;font-weight:500;line-height:1.45}


.pl-slide:has(.work-sequence){background:white}
.pl-slide:has(.work-sequence) .pl-background,.pl-slide:has(.work-sequence) .pl-wash{height:166px;object-fit:cover;object-position:50% 17%;opacity:.45}
.pl-slide:has(.work-sequence) .pl-body{top:173px}
.pl-slide:has(.work-sequence) .pl-takeaway{background:#093754;color:white;border-radius:10px}
.pl-slide:has(.work-sequence) .pl-takeaway-emphasis{color:#9ddce9}
.pl-slide:has(.process-ribbon):has(.pl-support) .pl-body{bottom:auto;height:204px}
.pl-slide:has(.process-ribbon) .pl-support.cards{top:405px;bottom:auto}
.pl-slide:has(.process-ribbon) .pl-support.cards li{min-height:145px}

.pl-slide:has(.editorial-spread) .pl-footer{left:405px;right:36px}
/* Let the object occupy a full page margin, like a facing-page photograph. */
.pl-slide:has(.editorial-spread) .pl-body{position:static}
.pl-slide:has(.editorial-spread) .pl-heading{left:405px;right:36px;top:39px}
.pl-slide:has(.editorial-spread) .pl-heading h1{font-size:39px;font-weight:800;line-height:1.15;margin-top:14px}
.pl-slide:has(.editorial-spread) .pl-heading .pl-subtitle{margin-top:10px;font-size:16px}
.pl-slide:has(.editorial-spread) .pl-takeaway{left:405px;right:36px;bottom:73px;padding:13px 16px;font-size:19px;line-height:1.4;border-radius:0}

.pl-kind-closing .pl-cards:has(>.pl-panel:nth-child(5):last-child){grid-template-columns:repeat(6,minmax(0,1fr))!important}
.pl-kind-closing .pl-cards:has(>.pl-panel:nth-child(5):last-child)>.pl-panel{grid-column:span 2}
.pl-kind-closing .pl-cards:has(>.pl-panel:nth-child(5):last-child)>.pl-panel:nth-child(n+4){grid-column:span 3}
.pl-kind-closing .pl-cards .pl-panel:nth-child(4){--card-ink:#a34d0b}
.pl-kind-closing .pl-cards .pl-panel:nth-child(5){--card-ink:#954469}
.pl-kind-closing .pl-cards.dense .pl-panel{background:color-mix(in srgb,var(--card-ink) 5%,white);border-top:4px solid var(--card-ink)}
.pl-kind-closing .pl-cards.dense .pl-index{align-self:center;justify-self:start;color:white;background:var(--card-ink);border-radius:16px;padding:4px 10px;font-size:16px;letter-spacing:0}
.pl-kind-closing .pl-cards:not(.dense){gap:0;background:#09263ce8;border:1px solid #99c7d5;border-radius:18px}
.pl-kind-closing .pl-cards:not(.dense) .pl-panel{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:white;background:transparent;box-shadow:none;border:0}
.pl-kind-closing .pl-cards:not(.dense) .pl-panel+ .pl-panel{border-left:1px solid #78a5b853;border-radius:0}
.pl-kind-closing .pl-cards:not(.dense) .pl-index{color:#b7deea;font-size:19px}
.pl-kind-closing .pl-cards:not(.dense) .pl-panel h2{border:0;color:white;padding-top:4px}
.pl-kind-closing .pl-cards:not(.dense) .pl-panel p{color:#daebf3}
.pl-kind-closing .pl-cards:not(.dense) .pl-panel img{border-radius:50%;background:#e0eff5;border:3px solid #6fa3b7;padding:10px;width:90px;height:90px;margin:10px auto}
</style>
