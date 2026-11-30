<script setup lang="ts">
import {computed} from 'vue'
import {presentationAssetUrl as asset} from './asset-url'
const props=withDefaults(defineProps<{icon:string,tone?:'blue'|'jade'|'amber'}>(),{tone:'blue'})
const studio = new Set(['analytics-review','calendar-notice','deliverable','evaluation-criteria','people','performance-target','quality','schedule','training'])
const src=computed(()=>asset('/presentation/illustrated/icons/'+(studio.has(props.icon)?'studio/'+props.icon+'.webp':props.icon+'.png')))
</script>
<template><span class="sculpture" :class="tone" aria-hidden="true"><i class="floor"></i><i class="base"></i><i class="top"></i><img :src="src" alt=""></span></template>
<style scoped>
.sculpture{--metal:#3971ba;--rim:#94c4fb;--light:#ecf6ff;position:relative;isolation:isolate;width:var(--object,8cqw);aspect-ratio:1.07;display:inline-block;flex:none;vertical-align:middle}
.jade{--metal:#187e81;--rim:#81d7cf;--light:#dcfff5}.amber{--metal:#b96d27;--rim:#ffba65;--light:#fff1ce}
.sculpture i{position:absolute;display:block}.floor{left:12%;bottom:1%;width:88%;height:19%;background:#17364755;border-radius:50%;filter:blur(.45cqw);transform:rotate(-5deg)}
.base{inset:auto 4% 6%;height:25%;border-radius:50% / 42%;background:linear-gradient(90deg,var(--metal),var(--rim) 22%,var(--light) 38%,var(--rim) 47%,var(--metal) 88%);box-shadow:inset 0 -2px 0 #12344036}
.top{inset:auto 4% 15%;height:22%;border-radius:50%;border:1px solid var(--rim);background:radial-gradient(ellipse at 50% 62%,var(--rim),var(--light) 61%,white 68%,var(--rim) 73%,var(--light) 83%);box-shadow:0 1px 0 white}
.sculpture img{position:absolute;left:9%;top:0;width:82%;height:80%;object-fit:contain;filter:drop-shadow(.19cqw .46cqw .32cqw #14354c40)}
</style>
