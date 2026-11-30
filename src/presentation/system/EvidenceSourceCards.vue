<script setup lang="ts">
import {presentationAssetUrl} from './asset-url'
import PresentationBadge from './PresentationBadge.vue'
import EmphasisText from './EmphasisText.vue'
import IllustrationIcon from './IllustrationIcon.vue'
import type {DiagramItem} from './layout-library-model'
withDefaults(defineProps<{items:DiagramItem[];criteriaLabel?:string;illustratedFlow?:boolean;compact?:boolean}>(),{criteriaLabel:'핵심 포인트'})
const colors=['#0064c8','#007b83','#5946b5']
</script>
<template>
 <div v-if="illustratedFlow && !compact && items.length<=4" class="work-sequence">
  <article v-for="(item,index) in items" :key="index" :style="{'--work-ink':item.accent}">
   <div class="work-heading">
    <p class="work-stage"><span>{{String(index+1).padStart(2,'0')}}</span>{{item.title}}<PresentationBadge :text="item.badge"/></p>
    <h2 v-if="item.outcome || item.question" :aria-label="(item.footerLabel||criteriaLabel)+' '+(item.outcome||item.question)">{{item.outcome||item.question}}</h2>
   </div>
   <div class="work-art"><img v-if="item.illustration" :src="presentationAssetUrl(item.illustration)" alt=""/><IllustrationIcon v-else-if="item.icon" :name="item.icon" :size="116"/></div>
   <div class="work-copy">
    <strong v-if="item.category || item.detail">{{[item.category,item.detail].filter(Boolean).join(' · ')}}</strong>
    <p>{{item.body}}</p>
    <ul v-if="item.phrases?.length"><li v-for="(phrase,i) in item.phrases" :key="i"><EmphasisText :text="phrase" :highlight="item.highlight" tone="bold"/></li></ul>
   </div>
  </article>
 </div>
 <div v-else class="source-cards" :class="{ dense: items.length > 3, exhibit:!compact && items.length===4 && items.every(item=>item.category && item.detail && !item.phrases?.length && !item.outcome && !item.question), illustrated:items.length===4 && items.every(item=>item.icon && item.phrases?.length && !item.detail && !item.category) }" :style="{gridTemplateColumns:`repeat(${items.length},minmax(0,1fr))`}">
  <article v-for="(item,i) in items" :key="i" class="source-card" :style="{'--source-accent':item.accent||colors[i%colors.length]}">
   <header v-if="item.category || item.icon"><span v-if="item.category" class="category" data-fit>{{item.category}}</span><IllustrationIcon v-if="item.icon" :name="item.icon" :size="64"/></header>
   <h2 data-fit>{{item.title}}<PresentationBadge :text="item.badge"/></h2>
   <strong v-if="item.detail" class="key-message" data-fit>{{item.detail}}</strong>
   <p class="source-body" data-fit><EmphasisText :text="item.body" :highlight="item.highlight" tone="bold"/></p>
   <ul v-if="item.phrases?.length" class="source-phrases"><li v-for="(phrase,index) in item.phrases" :key="index"><EmphasisText :text="phrase" :highlight="item.highlight" tone="bold"/></li></ul>
   <div v-if="item.outcome||item.question" class="criteria"><small>{{item.footerLabel||criteriaLabel}}</small><p data-fit>{{item.outcome||item.question}}</p></div>
  </article>
 </div>
</template>
<style scoped>
.source-cards,.source-cards *{box-sizing:border-box}.source-cards{display:grid;gap:24px;height:100%;font-family:var(--presentation-font);color:var(--ds-navy900,#092e49)}
.source-card{position:relative;min-width:0;display:flex;flex-direction:column;border:1px solid #d8e3ec;border-radius:12px;background:#fffffffa;box-shadow:0 5px 15px #092e4908;padding:16px 18px 14px;overflow:hidden}.source-card:before{content:'';position:absolute;top:0;left:0;right:0;height:5px;background:var(--source-accent)}
header{display:flex;align-items:center;justify-content:space-between;height:54px;flex-shrink:0;margin-bottom:6px}header>div{display:flex;align-items:flex-start;flex-direction:column;gap:5px}.category{display:inline-block;padding:4px 12px;border-radius:20px;background:color-mix(in srgb,var(--source-accent) 10%,white);color:var(--source-accent);font-size:var(--type-micro,14px);line-height:1.3;font-weight:700}
.source-card h2{font-size:var(--type-body,24px);line-height:1.25;margin:0 0 8px;font-weight:700;word-break:keep-all;white-space:pre-line}.key-message{font-size:calc(var(--type-step,32px) - 2px);line-height:1.15;letter-spacing:-.7px;color:var(--source-accent);font-weight:700;white-space:pre-line;word-break:keep-all;min-height:69px}
.source-body{border-top:1px solid #d4e0e9;margin:12px 0;padding-top:12px;font-size:var(--type-label,18px);line-height:1.5;white-space:pre-line;word-break:keep-all}.criteria{margin-top:auto;padding:10px 12px;background:color-mix(in srgb,var(--source-accent) 6%,white);border-radius:8px}.criteria small{display:block;color:var(--source-accent);font-size:var(--type-source,12px);font-weight:500;margin-bottom:4px}.criteria p{font-size:var(--type-detail,16px);line-height:1.4;margin:0;word-break:keep-all}
.source-phrases{margin:0;padding-left:1.1em;font-size:var(--type-detail,16px);line-height:1.55;word-break:keep-all}
.source-cards.dense{gap:10px}.dense .source-card{padding:12px}.dense .source-card h2{font-size:20px}.dense .key-message{font-size:20px;min-height:0}.dense .source-body{font-size:16px;margin:8px 0;padding-top:8px}.dense .criteria{margin:auto -12px -12px}.dense .criteria p{font-size:15px;min-height:30px}
</style>
<style scoped>
.source-card{background:white;box-shadow:0 5px 18px #092e4908}
header{position:relative;height:62px;align-items:center;margin-bottom:4px}.category{padding:0 0 6px;border-radius:0;background:none;border-bottom:1px solid color-mix(in srgb,var(--source-accent) 35%,white);font-size:var(--type-detail,16px);max-width:65%;min-width:40%}
.source-body{margin-bottom:12px}.criteria{margin: auto -18px -14px;padding:0;border-radius:0;background:none}.criteria small{margin:0;padding:7px 18px;background:color-mix(in srgb,var(--source-accent) 9%,white);font-size:var(--type-source,12px)}.criteria p{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0;padding:10px 12px;background:var(--source-accent);color:white;font-size:var(--type-label,18px);font-weight:700;line-height:1.35;text-align:center;white-space:pre-line}

.source-card:before{height:6px}
.source-card header:has(.category){border-bottom:1px solid #d7e3eb}
.source-card header .category{border:0;padding:0;color:var(--source-accent);font-weight:700}
.source-card .criteria p{border-radius:0 0 8px 8px}
.source-phrases{list-style:disc}
.source-phrases li::marker{color:var(--source-accent)}


.source-cards.illustrated{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));gap:12px}
.illustrated .source-card{display:grid;grid-template-columns:112px minmax(0,1fr);grid-template-rows:auto auto 1fr auto;align-content:center;gap:2px 14px;padding:12px 16px 10px 0;border:1px solid #bfdae7;background:#fff;border-radius:12px}
.illustrated .source-card:before{display:none}
.illustrated .source-card header{grid-column:1;grid-row:1/-1;align-self:stretch;height:auto;margin:-12px 0 -10px;display:grid;place-items:center;position:relative;isolation:isolate;background:color-mix(in srgb,var(--source-accent) 10%,white)}
.illustrated header:after{content:'';position:absolute;z-index:-1;width:78px;height:23px;border-radius:50%;top:calc(50% + 21px);background:color-mix(in srgb,var(--source-accent) 23%,white);border-bottom:5px solid color-mix(in srgb,var(--source-accent) 45%,white);box-shadow:0 7px 12px #10355120}
.illustrated header img{width:98px;height:98px;object-fit:contain}
.illustrated .source-card h2{font-size:23px;margin:0;color:#102f47}
.illustrated .source-body{font-size:15px;margin:0;padding:0;border:0}
.illustrated .source-phrases{padding-left:17px;font-size:14px;line-height:1.35}
.illustrated .criteria{display:flex;align-items:baseline;gap:8px;margin:3px 0 0;border-top:1px solid #d4e3ec;padding-top:4px}
.illustrated .criteria small,.illustrated .criteria p{background:none;padding:0;margin:0;min-height:0}
.illustrated .criteria p{color:var(--source-accent);font-size:16px}




.work-sequence{height:100%;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;color:#18364b;background:white}
.work-sequence article{--work-ink:#17568b;min-width:0;display:grid;grid-row:span 3;grid-template-rows:subgrid}
.work-sequence article:nth-child(2){--work-ink:#006d74}.work-sequence article:nth-child(3){--work-ink:#264e91}.work-sequence article:nth-child(4){--work-ink:#a54e16}
.work-heading{padding:8px 14px 0;border-top:2px solid var(--work-ink)}
.work-heading .work-stage{display:flex;gap:9px;align-items:center;font-size:16px;font-weight:700;color:var(--work-ink)}
.work-stage>span:first-child{font-size:14px;font-variant-numeric:tabular-nums;border-right:1px solid #b8c7d2;padding-right:9px}
.work-heading h2{font-size:29px;line-height:1.2;letter-spacing:-1.1px;margin-top:5px;color:#102e44}
.work-art{display:grid;min-height:0;place-items:center}
.work-art>img{width:100%;height:100%;object-fit:contain}
.work-copy{position:relative;margin:0 6px;padding:10px 12px 10px 14px;background:#f1f6f8;border-left:3px solid var(--work-ink);display:flex;flex-direction:column;gap:6px}
.work-copy p,.work-copy li{font-size:16px;line-height:1.4;word-break:keep-all}
.work-copy p{font-weight:700;min-height:2.8em}
.work-copy ul{list-style:none;margin:0;padding:0}
.work-copy li{display:flex;gap:8px;align-items:baseline}
.work-copy li:before{content:'';width:5px;height:5px;border-radius:50%;background:var(--work-ink);flex:none;align-self:flex-start;margin-top:9px}

.source-cards.exhibit{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));gap:14px}
.exhibit .source-card{display:grid;grid-template-columns:108px minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;column-gap:16px;align-items:center;padding:12px 18px;background:#fff;border:1px solid #c3d8e5;border-radius:8px}
.exhibit .source-card:before{width:4px;height:100%}
.exhibit .source-card header{grid-column:1;grid-row:1/-1;display:flex;flex-direction:column-reverse;justify-content:center;gap:4px;height:100%;border:0;margin:0}
.exhibit header img{width:87px;height:87px;object-fit:contain}
.exhibit header .category{font-size:13px;white-space:nowrap}
.exhibit .source-card h2{grid-column:2;grid-row:2;margin:0 0 7px;font-size:23px;color:#102f46}
.exhibit .source-card .source-body{grid-column:2;grid-row:3;margin:0;padding:0;font-size:17px;border:0}
.exhibit .source-card .key-message{grid-column:2;grid-row:4;align-self:start;margin:8px 0 0;padding:5px 0 0;border-top:1px solid #bfd4df;min-height:0;font-size:18px}
</style>
