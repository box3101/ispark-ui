<script setup lang="ts">
import {computed,useId} from 'vue'
import IllustrationIcon from './IllustrationIcon.vue'
import PresentationBadge from './PresentationBadge.vue'
import {presentationAssetUrl} from './asset-url'
import type {DiagramData} from './layout-library-model'
const props=defineProps<{data:DiagramData}>()
const arrow='relation-'+useId().replace(/[^a-z0-9_-]/gi,'')
const levels=computed(()=>props.data.layers??[])
const stacked = computed(() => {
 const layers = levels.value
 const links = props.data.connections ?? []
 return layers.length > 1 && layers.every(layer => layer.nodes.length === 1) &&
  links.length === layers.length - 1 && layers.slice(1).every((layer, index) =>
   links.some(link => link.from === layers[index].nodes[0].id && link.to === layer.nodes[0].id && !link.label))
})
const nodes=computed(()=>levels.value.flatMap((level,row)=>level.nodes.map((node,col)=>({
 ...node, x:170+(col+.5)*754/level.nodes.length, y:(row+.5)*360/levels.value.length,
}))))
const edges=computed(()=>(props.data.connections??[]).map(edge=>({
 from:nodes.value.find(n=>n.id===edge.from)!,to:nodes.value.find(n=>n.id===edge.to)!,label:edge.label,
})))
function orbit(i:number){
 const angle=2*Math.PI*i/props.data.items.length-Math.PI/2
 return {x:472+320*Math.cos(angle),y:180+120*Math.sin(angle)}
}
</script>
<template>
 <div v-if="data.kind==='hierarchy' && stacked" class="tier-diagram">
  <div v-for="(layer,i) in levels" :key="layer.nodes[0].id" class="tier" :style="{width:(50+i*12)+'%'}">
   <IllustrationIcon v-if="layer.nodes[0].icon" :name="layer.nodes[0].icon" :size="46"/>
   <div><small>{{layer.label}}</small><strong data-fit>{{layer.nodes[0].label}}</strong></div>
  </div>
 </div>
 <div v-else-if="data.kind==='hierarchy'" class="relation hierarchy">
  <svg viewBox="0 0 944 360" preserveAspectRatio="none" aria-hidden="true"><defs><marker :id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#2376a3"/></marker></defs>
   <g v-for="edge in edges" :key="edge.from.id+':'+edge.to.id"><path :d="`M${edge.from.x} ${edge.from.y+18} V${(edge.from.y+edge.to.y)/2} H${edge.to.x} V${edge.to.y-21}`" :marker-end="`url(#${arrow})`" fill="none" stroke="#2376a3" stroke-width="2"/><title>{{edge.label}}</title></g>
  </svg>
  <b v-for="(level,i) in levels" :key="i" class="level" :style="{top:(i+.5)*100/levels.length+'%'}">{{level.label}}</b>
  <strong v-for="node in nodes" :key="node.id" class="node" :style="{left:node.x/944*100+'%',top:node.y/360*100+'%'}" data-fit>{{node.label}}</strong>
 </div>
 <div v-else-if="data.kind==='role-screens'" class="role-screens" :style="{gridTemplateColumns:`repeat(${data.items.length},minmax(0,1fr))`}">
  <article v-for="item in data.items" :key="item.title"><h2>{{item.title}}<PresentationBadge :text="item.badge"/></h2><img v-if="item.screen" :src="presentationAssetUrl(item.screen.src)" :alt="item.screen.alt"/><p data-fit>{{item.body}}</p></article>
 </div>
 <div v-else class="relation cycle">
  <div v-if="data.cycleLabel" class="cycle-core"><strong>{{data.cycleLabel}}</strong></div>
  <svg viewBox="0 0 944 360" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="472" cy="180" rx="320" ry="120" fill="none" stroke="#b8e5eb" stroke-width="14"/><ellipse cx="472" cy="180" rx="320" ry="120" fill="none" stroke="#08798b" stroke-width="3"/>
   <path v-for="(_,i) in data.items" :key="i" d="M-8 -7 L6 0 L-8 7" fill="none" stroke="#006979" stroke-width="4" :transform="`translate(${orbit(i+.5).x} ${orbit(i+.5).y}) rotate(${Math.atan2((orbit(i+.51).y-orbit(i+.49).y),(orbit(i+.51).x-orbit(i+.49).x))*180/Math.PI})`"/>
  </svg>
  <article v-for="(item,i) in data.items" :key="i" :style="{left:orbit(i).x/944*100+'%',top:orbit(i).y/360*100+'%'}"><div class="cycle-icon" v-if="item.icon"><IllustrationIcon :name="item.icon" :size="65"/></div><b>{{String(i+1).padStart(2,'0')}}</b><div><h2>{{item.title}}<PresentationBadge :text="item.badge"/></h2><p data-fit>{{item.body}}</p></div></article>
 </div>
</template>
<style scoped>
.relation,.role-screens{height:100%;position:relative;font-family:var(--presentation-font);color:#12374f}
.relation svg{position:absolute;inset:0;width:100%;height:100%}
.hierarchy .node,.level,.cycle article{position:absolute;transform:translate(-50%,-50%);border-radius:8px}
.level{left:0;transform:translateY(-50%);width:15%;padding:10px;text-align:center;background:#113c55;color:white}
.hierarchy .node{display:grid;place-items:center;width:18%;height:10%;text-align:center;background:#f0f8fc;border:2px solid #3595aa;font-size:18px}
.role-screens{display:grid;gap:12px}.role-screens article{display:grid;grid-template-rows:auto minmax(0,1fr) auto;border:1px solid #bbd2df;border-radius:12px;overflow:hidden;background:white}
.role-screens h2{background:#103e58;color:white;padding:12px 16px;font-size:22px}.role-screens img{width:100%;height:100%;object-fit:contain}.role-screens p{padding:14px;border-top:1px solid #cfdee6;font-size:17px}
.cycle article{width:205px;display:flex;align-items:center;gap:10px;background:white;border:1px solid #9bc4d3;border-top:4px solid #007984;padding:10px 12px}
.cycle article b{color:#00717a;font-size:22px}.cycle h2{font-size:19px}.cycle p{font-size:15px;line-height:1.4}

.cycle-core{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-radius:50%;width:160px;height:94px;display:grid;place-items:center;background:#0a3c56;border-bottom:8px solid #042a40;box-shadow:0 0 0 6px #d6edf2,0 0 0 8px #9ed3df,0 13px 18px #0b486628;color:white;font-size:24px;letter-spacing:-1px}
.cycle article{width:218px;min-height:80px;padding:9px 10px;gap:5px;border-top:0;border-left:4px solid #05818c;box-shadow:0 6px 12px #033b5214}
.cycle article:first-of-type{border-left-color:#ed811e}
.cycle article:has(.cycle-icon) b{position:absolute;left:3px;top:-13px;border-radius:15px;background:#0b586d;border:2px solid white;padding:1px 6px;font-size:14px;color:white}
.cycle article:first-of-type:has(.cycle-icon) b{background:#a64905}
.cycle-icon{flex:none;width:59px;display:grid;place-items:center}


.tier-diagram {height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.tier {position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;gap:16px;min-height:0;flex:0 1 66px;border-radius:50% / 20%;background:#145577;color:white;border-bottom:5px solid #86bdd4;box-shadow:0 5px 8px #123d5726}
.tier::before {content:'';position:absolute;z-index:-1;inset:0 0 auto;height:24%;border-radius:50%;background:#ffffff29}
.tier:nth-child(2) {background:#086989}.tier:nth-child(3) {background:#057c9a}.tier:nth-child(4) {background:#135aa1}
.tier small,.tier strong {display:block}.tier small {font-size:14px;color:#dbf5ff}.tier strong {font-size:21px}

</style>
