<script setup lang="ts">
import {computed} from 'vue'
import IllustrationIcon from './IllustrationIcon.vue'
import type {DiagramData,DiagramItem} from './layout-library-model'
const props=defineProps<{coverage:NonNullable<DiagramData['coverage']>;items:DiagramItem[]}>()
const colors=['#075470','#095fbd','#a54e08','#69559a']
const points=computed(()=>{
 const series=props.coverage.trend ?? []
 const values=series.map(point=>point.value)
 const min=Math.min(...values), max=Math.max(...values)
 return series.map((point,i)=>[5+190*i/(series.length-1),max===min?25:45-40*(point.value-min)/(max-min)].join(',')).join(' ')
})
</script>
<template>
 <div class="coverage">
  <div class="breakdown">
   <div v-for="row in coverage.rows" :key="row.label" class="measure">
    <h2>{{row.label}}</h2>
    <div class="bar" :aria-label="row.label"><span v-for="(v,i) in row.values" :key="i" :style="{flexBasis:v+'%',background:colors[i]}" :title="coverage.categories[i]+' '+v+'%'">
     <b v-if="v>=5" :class="{narrow:v<8}">{{v}}%</b>
    </span></div>
    <small v-if="row.values.some(v=>v>0 && v<5)">{{row.values.map((v,i)=>v>0 && v<5 ? coverage.categories[i]+' '+v+'%' : '').filter(Boolean).join(' · ')}}</small>
   </div>
   <div class="legend"><span v-for="(category,i) in coverage.categories" :key="category"><i :style="{background:colors[i]}"/>{{category}}</span></div>
  </div>
  <svg class="junction" viewBox="0 0 65 180" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 C32 12 29 80 54 90 C28 100 33 168 0 168 L0 155 C20 151 22 105 38 90 C20 72 21 29 0 25Z" fill="#77d5df"/><path d="M35 80H47V70L64 90L47 110V100H35Z" fill="#008eae"/></svg>
  <section class="analysis">
   <header><IllustrationIcon name="analytics-review" :size="40"/><h2>{{coverage.analysisTitle}}</h2></header>
   <figure v-if="coverage.trend?.length"><svg viewBox="0 0 200 50" preserveAspectRatio="none" role="img" :aria-label="coverage.trend.map(p=>p.label+' '+p.value).join(', ')"><polyline :points="points" fill="none" stroke="#75eff7" stroke-width="2"/></svg><figcaption>{{coverage.trend[0].label}} — {{coverage.trend[coverage.trend.length-1].label}}</figcaption></figure>
   <article v-for="item in items" :key="item.title"><h3>{{item.title}}</h3><p>{{item.body}}</p></article>
  </section>
 </div>
</template>
<style scoped>
.coverage{display:grid;grid-template-columns:minmax(0,1.15fr) 52px minmax(0,1fr);height:100%;align-items:stretch}
.breakdown{min-width:0;display:flex;flex-direction:column;justify-content:space-evenly;padding:12px 0}
.measure h2{font-size:21px;margin-bottom:12px}.bar{display:flex;border-radius:28px;overflow:hidden;border:5px solid #e3f3f8;box-shadow:0 3px 9px #0c38592b}
.bar>span{min-width:0;display:grid;place-items:center;height:42px;color:white;font-size:15px}.legend{display:flex;flex-wrap:wrap;gap:14px;font-weight:700;font-size:15px}.legend i{display:inline-block;width:16px;height:10px;border-radius:5px;margin-right:5px}
.bar .narrow{font-size:12px}
.junction{width:100%;height:74%;align-self:center}
.analysis{min-height:0;display:flex;flex-direction:column;justify-content:space-evenly;gap:4px;padding:14px 20px;color:white;background:#083650;border:2px solid #44c0d0;border-radius:18px;box-shadow:0 6px 14px #10395522}
.analysis header{display:flex;align-items:center;gap:9px}.analysis h2{font-size:20px}.analysis article{border-top:1px solid #497184;padding-top:6px}.analysis h3{margin:0 0 3px;color:#ffcb79;font-size:17px}.analysis p,.analysis figcaption{font-size:15px;line-height:1.35}.analysis figure{margin:0}.analysis svg{width:100%;height:40px}

</style>
