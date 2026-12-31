<script setup lang="ts">
import { computed, ref } from 'vue'
import UiBadge from './components/ui/UiBadge.vue'
import UiButton from './components/ui/UiButton.vue'
import UiCheckbox from './components/ui/UiCheckbox.vue'
import UiIcon from './components/ui/UiIcon.vue'
import UiTab from './components/ui/UiTab.vue'
import UiToggle from './components/ui/UiToggle.vue'
import IntroductionPreview from './IntroductionPreview.vue'
import components from './introduction-components.json'
import { themes } from './introduction-themes'
import packageInfo from '../package.json'

const categories = ['form', 'display', 'feedback', 'overlay', 'navigation', 'data']
const title = (value: string) => value[0].toUpperCase() + value.slice(1)
const category = ref('all')
const tabs = ['all', ...categories].map(value => ({ value, label: value === 'all' ? '전체' : title(value) }))

// 분류 안에서 보여줄 순서와 칸 크기. 네 칸 표에 빈틈이 없도록 맞췄다.
// 목록에 없는 새 컴포넌트는 분류 맨 뒤에 한 칸으로 붙는다.
const order = [
  'UiButton', 'UiInput', 'UiSelect', 'UiDateRangePicker', 'UiDatePicker', 'UiMultiSelect',
  'UiCheckbox', 'UiRadio', 'UiToggle', 'UiRate', 'UiTextarea', 'UiMarkdownEditor',
  'UiTable', 'UiAccordion', 'UiAvatar', 'UiBadge', 'UiPageHeader', 'UiPagination', 'UiBadgeGroup',
  'UiAlert', 'UiToast', 'UiProgress', 'UiEmpty', 'UiLoading',
  'UiModal', 'UiDropdownMenu', 'UiDrawer', 'UiTooltip',
  'UiChart', 'UiFileUpload', 'UiFileList',
]
const wide = new Set([
  'UiTableToolbar', 'UiFilterBar',
  'UiButton', 'UiDateRangePicker', 'UiMultiSelect', 'UiTextarea', 'UiMarkdownEditor', 'UiTable', 'UiAccordion',
  'UiPageHeader', 'UiPagination', 'UiBadgeGroup', 'UiAlert', 'UiToast', 'UiProgress', 'UiChart',
])
const tall = new Set(['UiSelect', 'UiDateRangePicker'])
const rank = (name: string) => order.includes(name) ? order.indexOf(name) : order.length
const groups = computed(() => categories
  .filter(value => category.value === 'all' || category.value === value)
  .map(value => ({
    value,
    items: components.filter(item => item.category === value).sort((a, b) => rank(a.name) - rank(b.name)),
  })))

// 고른 색은 이 화면 안에서만 CSS 변수로 덮어쓴다.
const theme = ref(themes[0].name)
const themeVars = computed(() => themes.find(item => item.name === theme.value)!.vars)
function nextTheme() {
  const index = themes.findIndex(item => item.name === theme.value)
  theme.value = themes[(index + 1) % themes.length].name
}

const toggled = ref(true)
const checked = ref(true)
const command = `npm install ${packageInfo.name}`
const copied = ref('')
async function copy() {
  try {
    await navigator.clipboard.writeText(command)
    copied.value = '복사했습니다'
  } catch {
    copied.value = '복사하지 못했습니다. 직접 선택해 주세요'
  }
  setTimeout(() => { copied.value = '' }, 2000)
}
</script>

<template>
  <div class="ispark-page" :style="themeVars">
    <header class="ispark-top">
      <div class="ispark-top__bar">
        <strong>
          <svg class="ispark-mark" viewBox="0 0 340 310" aria-hidden="true" fill="currentColor">
            <path d="M8 205 148 276Q170 287 192 276L332 205V220Q332 229 320 235L190 301Q170 311 150 301L20 235Q8 229 8 220Z" opacity=".5" />
            <path d="M8 150 148 221Q170 232 192 221L332 150V165Q332 174 320 180L190 246Q170 256 150 246L20 180Q8 174 8 165Z" opacity=".75" />
            <path d="M16 105Q-4 94 16 83L146 17Q170 5 194 17L324 83Q344 94 324 105L194 171Q170 183 146 171Z" />
            <g transform="matrix(1 .51 -1 .51 170 94)" fill="white">
              <rect x="-49" y="-49" width="98" height="29" rx="6" />
              <rect x="-49" y="-12" width="32" height="61" rx="6" opacity=".76" />
              <rect x="-9" y="-12" width="58" height="61" rx="6" opacity=".92" />
            </g>
          </svg>
          ispark-ui
        </strong>
        <UiBadge variant="primary" size="sm">v{{ packageInfo.version }}</UiBadge>
        <nav aria-label="바로가기">
          <UiButton as="a" href="https://github.com/box3101/ispark-ui" target="_blank" variant="ghost">GitHub</UiButton>
          <UiButton as="a" href="./?path=/docs/get-started-install--docs" target="_top">설치 및 사용법</UiButton>
        </nav>
      </div>

      <!-- 제목의 단어 자리에 진짜 컴포넌트를 넣었다. 버튼을 누르면 테마 색이 바뀐다. -->
      <h1>
        <span class="ispark-line">
          <span class="ispark-inline is-button"><UiButton size="xlg" title="누르면 테마 색이 바뀝니다" @click="nextTheme">버튼</UiButton></span> 하나,
          토글 <span class="ispark-inline is-toggle"><UiToggle v-model="toggled" label="토글 예시" label-hidden /></span> 하나
        </span>
        <span class="ispark-line">
          매번 새로 만들지 않도록
          <span class="ispark-inline is-check"><UiCheckbox v-model="checked" label="체크박스 예시" label-hidden /></span>
        </span>
      </h1>
      <p class="ispark-top__lead">사내 프로젝트에서 반복하던 화면 부품 {{ components.length }}개를 모은 Vue 3 컴포넌트 라이브러리입니다.</p>

      <div class="ispark-top__foot">
        <div class="ispark-command">
          <code>{{ command }}</code>
          <button type="button" aria-label="설치 명령어 복사" @click="copy"><UiIcon :name="copied === '복사했습니다' ? 'check' : 'copy'" :size="18" /></button>
          <span role="status">{{ copied }}</span>
        </div>
        <fieldset class="ispark-colors">
          <legend>테마 색</legend>
          <label v-for="item in themes" :key="item.name" :title="item.name">
            <input v-model="theme" type="radio" name="ispark-theme" :value="item.name" :aria-label="item.name">
            <span :style="{ background: item.color }" />
          </label>
          <a href="./?path=/docs/get-started-theming--docs" target="_top">바꾸는 방법</a>
        </fieldset>
      </div>
    </header>

    <UiTab v-model="category" :tabs="tabs" align="left" size="lg" aria-label="컴포넌트 카테고리" class="ispark-catalog-tabs" />

    <section v-for="group in groups" :key="group.value" class="ispark-group" :aria-labelledby="`intro-${group.value}`">
      <h2 :id="`intro-${group.value}`">{{ title(group.value) }} <span>{{ group.items.length }}</span></h2>
      <div class="ispark-sheet">
        <a
          v-for="item in group.items" :key="item.name" target="_top" class="ispark-card" :href="item.href"
          :class="{ 'is-wide': wide.has(item.name), 'is-tall': tall.has(item.name), 'is-full': group.items.length === 1 }"
        >
          <div class="ispark-card__meta">
            <strong>{{ item.name.replace(/^Ui/, '') }}</strong>
            <span>{{ item.description }}</span>
          </div>
          <div class="ispark-card__demo"><IntroductionPreview :name="item.name" :fallback="item.preview" /></div>
        </a>
      </div>
    </section>
  </div>
</template>
