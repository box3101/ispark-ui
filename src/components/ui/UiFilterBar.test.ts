import { it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/vue'
import UiFilterBar from './UiFilterBar.vue'

it('submits once and handles reset separately', async () => {
  const { emitted } = render(UiFilterBar)
  await fireEvent.click(screen.getByText('조회'))
  await fireEvent.click(screen.getByText('초기화'))
  expect(emitted().search).toHaveLength(1)
  expect(emitted().reset).toHaveLength(1)
})

it('blocks submission while loading', async () => {
  const { emitted } = render(UiFilterBar, { props: { loading: true } })
  await fireEvent.submit(screen.getByRole('search'))
  expect(emitted().search).toBeUndefined()
})
