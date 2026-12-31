import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/vue'
import UiSkeleton from './UiSkeleton.vue'

it('uses one accessible status for all lines and a single block for other shapes', async () => {
  const { rerender } = render(UiSkeleton, { props: { lines: 3 } })
  const status = screen.getByRole('status', { name: '불러오는 중' })
  expect(status.children).toHaveLength(3)
  await rerender({ shape: 'circle', height: '32px' })
  expect(status.children).toHaveLength(1)
  expect(status.style.width).toBe('32px')
})
