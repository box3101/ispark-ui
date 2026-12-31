import { render, screen, fireEvent } from '@testing-library/vue'
import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent, h, nextTick } from 'vue'
import UiTable from './UiTable.vue'
import type { TableColumn } from './UiTable.vue'

describe('UiTable', () => {
  it('merges consecutive category cells and recomputes after filtering data', async () => {
    const columns: TableColumn[] = [{ key: 'category', label: 'Category', mergeRows: true }, { key: 'id', label: 'ID' }]
    const data = [{ category: 'SFR', id: 1 }, { category: 'SFR', id: 2 }, { category: 'ECR', id: 3 }, { category: 'SFR', id: 4 }]
    const { container, rerender, emitted } = render(UiTable, { props: { columns, data, clickable: true } })
    expect(container.querySelector('td')?.getAttribute('rowspan')).toBe('2')
    expect(container.querySelectorAll('tbody tr')[1].querySelectorAll('td')).toHaveLength(1)
    await fireEvent.click(container.querySelectorAll('tbody tr')[1])
    expect(emitted()['row-click'][0]).toEqual([data[1], 1])
    await rerender({ data: [data[1], data[3]] })
    expect(container.querySelector('td')?.getAttribute('rowspan')).toBe('2')
    await rerender({ data: [data[1]] })
    expect(container.querySelector('[rowspan]')).toBeNull()
  })

  it('recomputes merged cells after local sorting and keeps blanks separate', async () => {
    const { container } = render(UiTable, { props: {
      columns: [{ key: 'category', label: 'Category', mergeRows: true, sortable: true, sortType: 'string' }],
      data: [{ category: 'B' }, { category: 'A' }, { category: 'B' }, { category: '' }, { category: '' }],
    } })
    expect(container.querySelector('[rowspan]')).toBeNull()
    await fireEvent.click(screen.getByRole('button', { name: 'Category' }))
    expect(container.querySelector('[rowspan="2"]')?.textContent).toBe('B')
    expect(container.querySelectorAll('tbody td')).toHaveLength(4)
  })

  it('hides the initial hint after horizontal scrolling and stacks pinned columns', async () => {
    const { container } = render(UiTable, { props: {
      columns: [{ key: 'a', label: 'A', sticky: 'left' }, { key: 'b', label: 'B', sticky: 'left' }, { key: 'c', label: 'C' }],
      data: [{ a: 1, b: 2, c: 3 }],
    } })
    const wrap = container.querySelector('.ui-table-wrap') as HTMLElement
    Object.defineProperties(wrap, {
      clientWidth: { value: 400 }, scrollWidth: { value: 800 }, scrollLeft: { value: 0, writable: true },
    })
    container.querySelectorAll('th').forEach(cell => {
      vi.spyOn(cell, 'getBoundingClientRect').mockReturnValue({ width: 100 } as DOMRect)
    })
    await fireEvent.scroll(wrap)
    expect(screen.queryByRole('button', { name: '왼쪽 열 보기' })).toBeNull()
    expect(screen.getByRole('button', { name: '오른쪽 열 보기' })).toBeTruthy()
    expect((container.querySelectorAll('th')[1] as HTMLElement).style.left).toBe('100px')
    expect((container.querySelectorAll('td')[1] as HTMLElement).style.left).toBe('100px')
    wrap.scrollBy = vi.fn()
    await fireEvent.click(screen.getByRole('button', { name: '오른쪽 열 보기' }))
    expect(wrap.scrollBy).toHaveBeenCalled()
    wrap.scrollLeft = 400
    await fireEvent.scroll(wrap)
    expect(screen.queryByRole('button', { name: '오른쪽 열 보기' })).toBeNull()
    expect(screen.queryByRole('button', { name: '왼쪽 열 보기' })).toBeNull()
    wrap.scrollLeft = 0
    await fireEvent.scroll(wrap)
    expect(screen.queryByRole('button', { name: '오른쪽 열 보기' })).toBeNull()
  })

  it('resizes one column with a minimum width without sorting', async () => {
    const { container, rerender } = render(UiTable, { props: {
      resizable: true,
      columns: [{ key: 'name', label: 'Name', sortable: true }, { key: 'value', label: 'Value' }],
      data: [{ name: 'B', value: 2 }, { name: 'A', value: 1 }],
    } })
    container.querySelectorAll('th').forEach(cell => {
      vi.spyOn(cell, 'getBoundingClientRect').mockReturnValue({ width: 150 } as DOMRect)
    })
    const handle = screen.getAllByRole('separator')[0]
    handle.setPointerCapture = vi.fn()
    const pointer = (type: string, x: number) => {
      const event = new Event(type, { bubbles: true })
      Object.assign(event, { clientX: x, pointerId: 1, button: 0 })
      return fireEvent(handle, event)
    }
    await pointer('pointerdown', 100)
    await pointer('pointermove', 150)
    const cols = container.querySelectorAll('col')
    expect(cols[0].style.width).toBe('200px')
    expect(cols[1].style.width).toBe('150px')
    expect(container.querySelector('th')?.getAttribute('aria-sort')).toBe('none')
    await pointer('pointermove', -500)
    expect(cols[0].style.width).toBe('64px')
    await pointer('pointerup', -500)
    await pointer('pointermove', 400)
    expect(cols[0].style.width).toBe('64px')
    await rerender({ resizable: false })
    expect(screen.queryByRole('separator')).toBeNull()
    expect(cols[0].style.width).toBe('')
  })

  it('empty-action으로 데이터를 복원하면 빈 상태가 사라진다', async () => {
    const Wrapper = defineComponent({
      setup() {
        const rows = ref<Record<string, unknown>[]>([])
        return () => h(UiTable, {
          columns: [{ key: 'name', label: '제품명' }], data: rows.value,
        }, {
          'empty-action': () => h('button', { onClick: () => { rows.value = [{ name: '복원된 제품' }] } }, '필터 초기화'),
        })
      },
    })
    render(Wrapper)
    await fireEvent.click(screen.getByRole('button', { name: '필터 초기화' }))
    expect(screen.getByText('복원된 제품')).toBeTruthy()
    expect(screen.queryByRole('button', { name: '필터 초기화' })).toBeNull()
  })

  // 1. sortType:'number' — 쉼표 포함 문자열을 숫자로 비교
  it('sortType:number — 쉼표 포함 문자열 숫자 정렬', async () => {
    const columns: TableColumn[] = [
      { key: 'name', label: '이름', align: 'left' },
      { key: 'amount', label: '금액', align: 'right', sortable: true, sortType: 'number' },
    ]
    const data = [
      { name: 'A', amount: '1,000' },
      { name: 'B', amount: '500' },
      { name: 'C', amount: '12,500' },
    ]
    render(UiTable, { props: { columns, data } })
    await nextTick()

    // 금액 헤더 클릭 → asc
    const btn = screen.getByRole('button', { name: /금액/ })
    await fireEvent.click(btn)
    await nextTick()

    // tbody 첫 행 = 가장 작은 값(500 = B)
    const rows = document.querySelectorAll('tbody tr')
    expect(rows[0].textContent).toContain('B')
    expect(rows[1].textContent).toContain('A')
    expect(rows[2].textContent).toContain('C')
  })

  // 2. columns 갱신 시 정렬 컬럼이 사라지면 sortState 리셋
  it('columns에서 정렬 컬럼 제거 시 sortState 자동 리셋', async () => {
    const Wrapper = defineComponent({
      setup() {
        const columns = ref<TableColumn[]>([
          { key: 'name', label: '이름' },
          { key: 'score', label: '점수', sortable: true, sortType: 'number' },
        ])
        const data = [
          { name: 'A', score: 30 },
          { name: 'B', score: 10 },
          { name: 'C', score: 20 },
        ]
        return () =>
          h('div', [
            h(UiTable, { columns: columns.value, data }),
            h('button', { id: 'shrink', onClick: () => (columns.value = [{ key: 'name', label: '이름' }]) }, 'shrink'),
          ])
      },
    })
    render(Wrapper)
    await nextTick()

    // 점수 헤더 클릭 → asc 적용 (B,C,A 순)
    const sortBtn = screen.getByRole('button', { name: /점수/ })
    await fireEvent.click(sortBtn)
    await nextTick()
    let rows = document.querySelectorAll('tbody tr')
    expect(rows[0].textContent).toContain('B')

    // columns 축소 → 점수 컬럼 제거 → sortState 리셋되어 원본 순서
    ;(document.getElementById('shrink') as HTMLButtonElement).click()
    await nextTick()
    rows = document.querySelectorAll('tbody tr')
    // 원본 순서: A, B, C
    expect(rows[0].textContent).toContain('A')
    expect(rows[1].textContent).toContain('B')
    expect(rows[2].textContent).toContain('C')
  })

  // 3. emptyText prop 커스텀 메시지
  it('data 빈 배열 + 커스텀 emptyText 렌더', async () => {
    render(UiTable, {
      props: {
        columns: [{ key: 'name', label: '이름' }],
        data: [],
        emptyText: '조회 결과가 없습니다.',
      },
    })
    await nextTick()
    expect(screen.getByText('조회 결과가 없습니다.')).toBeTruthy()
  })

  // 4. aria-sort — sortable 컬럼은 'none' 기본, 비정렬 컬럼은 속성 자체가 없음
  it('aria-sort 접근성 속성: 비정렬 컬럼은 미렌더, 정렬 가능 컬럼은 토글에 따라 ascending/descending/none', async () => {
    const columns: TableColumn[] = [
      { key: 'name', label: '이름', align: 'left' },
      { key: 'score', label: '점수', align: 'right', sortable: true, sortType: 'number' },
    ]
    const data = [
      { name: 'A', score: '30' },
      { name: 'B', score: '10' },
    ]
    render(UiTable, { props: { columns, data } })
    await nextTick()

    const ths = document.querySelectorAll('thead th')
    // 비정렬 컬럼: aria-sort 속성 자체가 없어야 함 (undefined 바인딩 → 미렌더)
    expect(ths[0].hasAttribute('aria-sort')).toBe(false)
    // 정렬 가능 컬럼: 초기 'none'
    expect(ths[1].getAttribute('aria-sort')).toBe('none')

    // 1차 클릭 → ascending
    const btn = screen.getByRole('button', { name: /점수/ })
    await fireEvent.click(btn)
    await nextTick()
    expect(ths[1].getAttribute('aria-sort')).toBe('ascending')

    // 2차 클릭 → descending
    await fireEvent.click(btn)
    await nextTick()
    expect(ths[1].getAttribute('aria-sort')).toBe('descending')

    // 3차 클릭 → 다시 none
    await fireEvent.click(btn)
    await nextTick()
    expect(ths[1].getAttribute('aria-sort')).toBe('none')
  })

  // 5. uncontrolled selection — clickable=true 시 클릭한 행 자동 is-selected
  it('uncontrolled selection: clickable=true 시 클릭한 행 자동 is-selected', async () => {
    const columns: TableColumn[] = [
      { key: 'name', label: '이름', align: 'left' },
      { key: 'score', label: '점수', align: 'right' },
    ]
    const data = [
      { name: 'A', score: 1 },
      { name: 'B', score: 2 },
      { name: 'C', score: 3 },
    ]
    render(UiTable, { props: { columns, data, clickable: true } })
    await nextTick()

    const rows = document.querySelectorAll('tbody tr')
    // 초기엔 어느 행도 is-selected 아님
    expect(rows[0].classList.contains('is-selected')).toBe(false)
    expect(rows[1].classList.contains('is-selected')).toBe(false)

    // 두 번째 행(B) 클릭
    await fireEvent.click(rows[1])
    await nextTick()
    expect(rows[1].classList.contains('is-selected')).toBe(true)
    expect(rows[0].classList.contains('is-selected')).toBe(false)

    // 첫 행(A) 클릭 → A로 이동, B 해제
    await fireEvent.click(rows[0])
    await nextTick()
    expect(rows[0].classList.contains('is-selected')).toBe(true)
    expect(rows[1].classList.contains('is-selected')).toBe(false)
  })

  // 6. clickable=false면 클릭해도 uncontrolled selection 비활성
  it('clickable=false면 uncontrolled selection도 비활성', async () => {
    const columns: TableColumn[] = [{ key: 'name', label: '이름' }]
    const data = [{ name: 'A' }, { name: 'B' }]
    render(UiTable, { props: { columns, data, clickable: false } })
    await nextTick()

    const rows = document.querySelectorAll('tbody tr')
    await fireEvent.click(rows[0])
    await nextTick()
    expect(rows[0].classList.contains('is-selected')).toBe(false)
  })

  // 7. draggable 모드 — sortable 컬럼이어도 정렬 UI 비활성 (정렬된 뷰 재정렬 모순 방지)
  it('draggable=true면 sortable 컬럼이어도 정렬 버튼 미렌더', async () => {
    const columns: TableColumn[] = [
      { key: 'name', label: '이름', align: 'left' },
      { key: 'score', label: '점수', sortable: true, sortType: 'number' },
    ]
    const data = [
      { id: 1, name: 'A', score: 30 },
      { id: 2, name: 'B', score: 10 },
    ]
    render(UiTable, { props: { columns, data, draggable: true, itemKey: 'id' } })
    await nextTick()

    // 정렬 버튼은 렌더되지 않고(정렬 비활성), 헤더 라벨만 표시
    expect(screen.queryByRole('button', { name: /점수/ })).toBeNull()
    expect(screen.getByText('점수')).toBeTruthy()
  })
})

it('preserves mergeRows for adjacent nonempty cells after data changes', async () => {
 const {container,rerender}=render(UiTable,{props:{columns:[{key:'a',label:'A',mergeRows:true},{key:'b',label:'B'}],data:[{a:'same',b:1},{a:'same',b:2},{a:'',b:3},{a:'',b:4}]}})
 expect(container.querySelector('tbody td')?.getAttribute('rowspan')).toBe('2')
 expect(container.querySelectorAll('tbody td')).toHaveLength(7)
 await rerender({data:[{a:'same',b:1},{a:'different',b:2}]})
 expect(container.querySelectorAll('tbody td')).toHaveLength(4)
 expect((container.querySelector('tbody td') as HTMLTableCellElement)?.rowSpan).toBe(1)
})

function cellSlot(key: string, renderCell: () => ReturnType<typeof h>) {
  return { [`cell-${key}`]: renderCell }
}

it('keeps uncontrolled cell edits with the same row after reordering', async () => {
  const data = [{ code: 0 }, { code: 1 }]
  const { container, rerender } = render(UiTable, {
    props: { columns: [{ key: 'code', label: 'Code' }], data, itemKey: 'code' },
    slots: cellSlot('code', () => h('input')),
  })
  await fireEvent.update(container.querySelector('input')!, 'memo')
  await rerender({ data: [...data].reverse().map(row => ({ ...row })) })
  expect(Array.from(container.querySelectorAll('input'), el => el.value)).toEqual(['', 'memo'])
})

it('activates rows only outside interactive cell controls', async () => {
  const { container, emitted } = render(UiTable, {
    props: { columns: [{ key: 'id', label: 'ID' }], data: [{ id: 1 }], clickable: true },
    slots: cellSlot('id', () => h('button', [h('span', 'Edit')])),
  })
  const row = container.querySelector('tbody tr')!
  await fireEvent.click(row.querySelector('span')!)
  await fireEvent.keyDown(row.querySelector('button')!, { key: 'Enter' })
  expect(emitted()['row-click']).toBeUndefined()
  await fireEvent.click(row.querySelector('td')!)
  await fireEvent.keyDown(row, { key: ' ' })
  expect(emitted()['row-click']).toHaveLength(2)
})
