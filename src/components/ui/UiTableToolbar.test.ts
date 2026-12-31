import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/vue'
import UiTableToolbar from './UiTableToolbar.vue'

it('keeps zero totals visible and clears the selection count', async () => {
  const { rerender } = render(UiTableToolbar, { props: { title: '목록', total: 1200, selected: 3 } })
  expect(screen.getByText('총 1,200건')).toBeTruthy()
  expect(screen.getByText('3건 선택')).toBeTruthy()
  await rerender({ total: 0, selected: 0 })
  expect(screen.getByText('총 0건')).toBeTruthy()
  expect(screen.queryByText(/선택/)).toBeNull()
})
