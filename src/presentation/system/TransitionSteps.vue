<script setup lang="ts">
import type {ManuscriptSheet} from './manuscript-layouts'
import {presentationAssetUrl as asset} from './asset-url'
defineProps<{sheet:ManuscriptSheet}>()
</script>
<template><div class="transition-plan"><ol class="transfer-route">
 <li v-for="([step,work,proof],i) in sheet.rows" :key="step" :class="{cutover:i===sheet.focus}">
  <div class="station"><img :src="asset('/presentation/illustrated/icons/'+sheet.icons?.[i]+'.png')" alt=""><b>{{String(i+1).padStart(2,'0')}}</b></div>
  <div class="instruction"><h4>{{step}}</h4><p>{{work}}</p></div>
  <div class="evidence"><small>확인 자료</small><strong>{{proof}}</strong></div>
 </li>
</ol></div></template>
<style scoped>
.transition-plan{width:100%;container-type:inline-size}.transfer-route{display:flex;isolation:isolate;position:relative;padding:0;margin:0;list-style:none;color:#163e42}.transfer-route:before{content:'';position:absolute;z-index:-1;top:4.5cqw;left:9%;right:9%;height:.66cqw;border-block:1px solid #75988a;background:linear-gradient(#92bbad,#476e64)}.transfer-route li{flex:1;min-width:0;display:grid;grid-template-rows:auto 1fr auto;padding:0 .7cqw}.station{position:relative;justify-self:center;display:grid;place-items:center;width:8.2cqw;height:8.2cqw;margin:.35cqw 0 1.25cqw;border-radius:50%;background:radial-gradient(circle at 33% 20%,#fffef1,#dfede3 67%,#98b7a7);border:.24cqw solid #9dbbaa;box-shadow:inset 0 0 0 .3cqw #fffdf3,0 .35cqw 0 #759287,0 .6cqw .8cqw #2b4e3b20}.station img{width:70%;height:70%;object-fit:contain}.station b{position:absolute;bottom:-.65cqw;right:-.35cqw;background:#21564d;color:#fffcec;border:2px solid white;padding:.15cqw .55cqw;font:bold 1.35cqw/1.2 sans-serif;border-radius:9px}.instruction{padding:.8cqw .6cqw}.instruction h4{font-size:1.93cqw;line-height:1.2;margin:0 0 .55cqw;color:#163e42}.instruction p{margin:0;font-size:1.57cqw;line-height:1.48}.evidence{border-top:1px solid #acbfb3;margin:0 .6cqw;padding:.55cqw 0 0}.evidence small,.evidence strong{display:block}.evidence small{font-size:1.15cqw;color:#526d62}.evidence strong{font-size:1.5cqw;color:#244d45}
.cutover .station{background:radial-gradient(circle at 33% 20%,#fff8d4,#eac78d 67%,#bc8a51);border-color:#c29860;box-shadow:inset 0 0 0 .3cqw #fff2d4,0 .35cqw 0 #896334}.cutover .station b{background:#82572a}.cutover .instruction{background:#184e4b;border-radius:.5cqw .5cqw 0 0;color:white}.cutover .instruction h4{color:#ffe0a2}.cutover .evidence{margin:0;border-color:#638881;background:#184e4b;padding:.5cqw .6cqw;border-radius:0 0 .5cqw .5cqw}.cutover .evidence small{color:#c7dfd5}.cutover .evidence strong{color:white}
@container(max-width:620px){.transfer-route{display:grid;gap:7px}.transfer-route:before{top:18px;bottom:18px;left:21px;right:auto;height:auto;width:3px}.transfer-route li{grid-template-columns:44px 1fr;column-gap:10px;grid-template-rows:auto auto}.station{width:39px;height:39px;grid-row:1/3;margin:5px 0}.station b{font-size:10px}.instruction,.cutover .instruction{padding:6px}.instruction h4{font-size:16px}.instruction p,.evidence strong{font-size:13px}.evidence,.cutover .evidence{grid-column:2;padding:3px 6px}.evidence small{font-size:11px;display:inline;margin-right:6px}.evidence strong{display:inline}}
</style>
