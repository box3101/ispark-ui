import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/vue'
import UiFormField from './UiFormField.vue'
import UiInput from './UiInput.vue'

it('links the input and updates the external description when validation changes', async () => {
  const { rerender } = render({
    props: { error: String },
    components: { UiFormField, UiInput },
    template: '<UiFormField label="대학명" hint="정식 명칭" :error="error" v-slot="{ field }"><UiInput v-bind="field" /></UiFormField>',
  })
  const input = screen.getByLabelText('대학명')
  expect(input.getAttribute('aria-describedby')).toBe(screen.getByText('정식 명칭').id)
  await rerender({ error: '필수 항목' })
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(input.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
  await rerender({ error: '' })
  expect(input.hasAttribute('aria-invalid')).toBe(false)
})
