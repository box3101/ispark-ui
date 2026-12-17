<script setup lang="ts">
import {presentationAssetUrl} from './asset-url'

import {computed,ref} from 'vue'
import IllustrationIcon from './IllustrationIcon.vue'
import AssetSetTabs from './AssetSetTabs.vue'
import ArtworkWindow from './ArtworkWindow.vue'
import {SemanticIcon} from './components'
import {illustrationAssets,illustrationUrl,finishOf,type Finish} from './illustration-assets'
import UiInput from '../../components/ui/UiInput.vue'
import UiButton from '../../components/ui/UiButton.vue'
import UiSelect from '../../components/ui/UiSelect.vue'
import './system.css'
const query=ref(''),surface=ref<string|number>('checker'),tab=ref<Finish>('all')
/** 입력 중인 검색어 — [검색] 버튼이나 Enter로 적용, 다 지우면 바로 전체로 */
const draft=ref<string|number>('')
const runSearch=()=>{query.value=String(draft.value??'')}
const onDraft=(v:string|number)=>{draft.value=v;if(String(v??'').trim()==='')query.value=''}
const surfaceOptions=[{label:'투명 격자',value:'checker'},{label:'밝은 배경',value:'light'},{label:'남색 배경',value:'dark'}]
const setLabel={gloss:'유광',semi:'반광',matte:'무광',clean:'클린'} as const
const counts=computed(()=>({all:illustrationAssets.length,...Object.fromEntries((['gloss','semi','matte','clean'] as const).map(f=>[f,illustrationAssets.filter(a=>finishOf(a.set)===f).length]))}) as Record<Finish,number>)
/** 반광 → 무광 → 클린 → 유광 순 (주력 먼저) */
const finishRank={semi:0,matte:1,clean:2,gloss:3} as const
const ordered=[...illustrationAssets].sort((x,y)=>finishRank[finishOf(x.set)]-finishRank[finishOf(y.set)])
const matches=computed(()=>ordered.filter(a=>(tab.value==='all'||finishOf(a.set)===tab.value)&&[a.id,a.label,a.concept,...a.tags].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
</script>
<template>
 <div class="asset-library">
  <header class="asset-head"><h1>아이콘 검색 및 다운로드</h1><p>필요한 아이콘을 찾아 투명 PNG로 내려받아 장표에 바로 씁니다.</p></header>
  <AssetSetTabs v-model="tab" :counts="counts" />
  <div class="asset-toolbar">
   <div class="asset-search"><span class="asset-toolbar__label">아이콘 검색</span><UiInput :model-value="draft" size="md" clearable placeholder="데이터, 제도, 성과…" aria-label="아이콘 검색" class="asset-search__input" @update:model-value="onDraft" @enter="runSearch" /><UiButton size="md" @click="runSearch">검색</UiButton></div>
   <div class="asset-surface"><span class="asset-toolbar__label">미리보기 배경</span><UiSelect v-model="surface" :options="surfaceOptions" size="md" aria-label="미리보기 배경" class="asset-surface__select" /></div>
   <span class="asset-count">{{matches.length}} / {{illustrationAssets.length}}개</span>
  </div>
  <div class="asset-grid">
   <article v-for="a in matches" :key="a.id" class="asset-card">
    <div class="asset-preview" :class="surface"><IllustrationIcon :name="a.id" :size="220" :decorative="false" /></div>
    <h2>{{a.label}}</h2><code>{{a.id}}</code> <small class="asset-set">{{setLabel[finishOf(a.set)]}}</small><p>{{a.tags.join(' · ')}}</p>
    <div class="asset-semantic"><SemanticIcon :concept="a.concept" /><span>기본 아이콘: {{a.concept}}</span></div>
    <a :href="illustrationUrl(a.id)" :download="a.file.split('/').pop()">투명 이미지 다운로드 ↓</a>
   </article>
  </div>
  <p v-if="!matches.length" role="status">검색 결과가 없습니다.</p>
  <h2 class="asset-group-title">배경 · 장식</h2>
  <div class="asset-backgrounds">
   <article><img :src="presentationAssetUrl('/presentation/illustrated/jeju-background.png')" alt="제주 해안 배경"/><h3>제주 해안 배경</h3><p>AI 생성 콘셉트 이미지 · 문구 없음</p><a :href="presentationAssetUrl('/presentation/illustrated/jeju-background.png')" download>배경 PNG 다운로드 ↓</a></article>
   <article><div class="asset-wave"><ArtworkWindow src="/presentation/illustrated/artwork-atlas.png" :x="65" :y="641" :width="438" :height="178" /></div><h3>카드 하단 물결</h3><p>밝은 카드용 아트워크 영역 · 투명 파일 아님</p><code>ArtworkWindow · 65, 641, 438, 178</code></article>
  </div>
  <p class="asset-note">입체 아이콘은 이미지이므로 색상 토큰으로 재색칠되지 않습니다. 기본 SVG는 색상 변경이 가능하며, 두 표현은 같은 의미 이름으로 연결됩니다.</p>
 </div>
</template>
<style scoped>
.asset-library{padding:32px;width:100%;min-height:100vh;font-family:var(--presentation-font);color:#092e49;background:#f5f8fb;box-sizing:border-box}/* 머리말 — 아이콘 보기(SemanticPairs)와 같은 규격 */.asset-head{margin-bottom:20px}.asset-head h1{margin:0 0 8px;font-size:32px;font-weight:800;line-height:1.3;color:#092e49}.asset-head p{margin:0;font-size:16px;color:#52647d}.asset-toolbar{display:flex;gap:24px;align-items:center;flex-wrap:wrap;margin:16px 0}.asset-search,.asset-surface{display:flex;gap:8px;align-items:center}.asset-toolbar__label{font-weight:var(--weight-bold);margin-right:4px;white-space:nowrap}.asset-search__input{width:280px}.asset-surface__select{width:140px}.asset-count{color:#52647d}.asset-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}.asset-card{background:white;padding:16px;border:1px solid #dce6ee;border-radius:12px;min-width:0}.asset-preview{height:230px;border-radius:8px;display:flex;align-items:center;justify-content:center}.asset-preview.checker{background-color:#fff;background-image:conic-gradient(#e5e8eb 25%,transparent 0 50%,#e5e8eb 0 75%,transparent 0);background-size:24px 24px}.asset-preview.dark{background:#092e49}.asset-preview.light{background:#fff}.asset-card h2{font-size:var(--type-supporting);margin:18px 0 9px}.asset-card p{font-size:var(--type-micro);color:#52647d}.asset-card code{font-size:var(--type-source)}.asset-semantic{display:flex;align-items:center;gap:12px;margin:15px 0;font-size:var(--type-source)}.asset-semantic :deep(.ds-icon){width:35px;height:35px;background:#dfedf6;color:#006fbd}.asset-semantic :deep(svg){width:23px;height:23px}.asset-library a{display:inline-block;color:#006fbd;font-weight:var(--weight-bold);margin-top:10px}.asset-group-title{margin-top:36px}.asset-backgrounds{display:grid;grid-template-columns:1fr 1fr;gap:24px}.asset-backgrounds article{background:white;padding:20px;border-radius:10px}.asset-backgrounds img,.asset-wave{width:100%;height:230px;object-fit:cover}.asset-wave{display:flex;align-items:center;background:#f0f8fe}.asset-wave svg{width:100%}.asset-backgrounds p,.asset-note{font-size:var(--type-micro);color:#52647d}.asset-note{margin-top:30px}@media(max-width:800px){.asset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.asset-backgrounds{grid-template-columns:1fr}}
.asset-set{margin-left:6px;font-size:13px;color:#52647d}
</style>
