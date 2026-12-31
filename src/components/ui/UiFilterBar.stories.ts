import type { Meta, StoryObj } from '@storybook/vue3'
import UiFilterBar from './UiFilterBar.vue'
import UiTable from './UiTable.vue'
import UiTableToolbar from './UiTableToolbar.vue'
import UiFormField from './UiFormField.vue'
import UiSkeleton from './UiSkeleton.vue'
import { ref, onBeforeUnmount } from 'vue'
import UiInput from './UiInput.vue'

const meta = {
  title: 'Components/Form/UiFilterBar',
  component: UiFilterBar,
  parameters: { layout: 'padded', docs: { description: { component: '조회는 Enter 또는 조회 버튼으로 실행합니다. reset 이벤트에서 부모가 검색 조건을 초기화합니다. 기존 form 안에 중첩하지 마세요.' } } },
} satisfies Meta<typeof UiFilterBar>

export default meta

export const Playground: StoryObj<typeof meta> = {
  args: { loading: false, resettable: true },
  render: args => ({
    components: { UiFilterBar, UiInput },
    setup() {
      const query = ref('')
      const result = ref('전체')
      return { args, query, result }
    },
    template: `
      <div>
        <UiFilterBar v-bind="args" @search="result = query || '전체'" @reset="query = ''; result = '전체'">
          <UiInput v-model="query" label="대학명" placeholder="대학명 입력" />
        </UiFilterBar>
        <output>조회 조건 · {{ result }}</output>
      </div>`,
  }),
}

export const Directory: StoryObj<typeof meta> = {
  name: '대학 목록 조회',
  render: () => ({
    components: { UiFilterBar, UiInput, UiFormField, UiTableToolbar, UiTable, UiSkeleton },
    setup() {
      const data = [
        { id: 1, school: '가람대학교', name: '김담당' },
        { id: 2, school: '나래대학교', name: '이담당' },
        { id: 3, school: '다온대학교', name: '박담당' },
      ]
      const columns = [{ key: 'school', label: '대학명' }, { key: 'name', label: '담당자' }]
      const query = ref('')
      const rows = ref(data)
      const loading = ref(false)
      let timer: ReturnType<typeof setTimeout>
      function search() {
        const value = query.value.trim()
        loading.value = true
        timer = setTimeout(() => {
          rows.value = data.filter(row => row.school.includes(value))
          loading.value = false
        }, 600)
      }
      onBeforeUnmount(() => clearTimeout(timer))
      function reset() {
        query.value = ''
        rows.value = data
      }
      return { columns, rows, query, loading, reset, search }
    },
    template: `
      <div style="max-width: 840px; margin: 0 auto">
        <UiFilterBar :loading="loading" @search="search" @reset="reset">
          <UiFormField v-slot="{ field }" label="대학명">
            <UiInput v-bind="field" v-model="query" placeholder="대학명 입력" :disabled="loading" />
          </UiFormField>
        </UiFilterBar>
        <UiTableToolbar title="대학 목록" :total="loading ? undefined : rows.length" />
        <UiSkeleton v-if="loading" :lines="4" height="28px" />
        <UiTable v-else :columns="columns" :data="rows" />
      </div>`,
  }),
}
