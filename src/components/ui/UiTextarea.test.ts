import { render, screen, fireEvent } from '@testing-library/vue'
import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent, h, nextTick } from 'vue'
import UiTextarea from './UiTextarea.vue'

describe('UiTextarea', () => {
  // 1. input 시 update:modelValue emit (textarea value)
  it('input 시 update:modelValue emit', async () => {
    const onUpdate = vi.fn()
    const { container } = render(UiTextarea, {
      props: { modelValue: '', 'onUpdate:modelValue': onUpdate },
    })
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    await fireEvent.update(ta, '안녕하세요')
    expect(onUpdate).toHaveBeenCalledWith('안녕하세요')
  })

  // 2. label htmlFor ↔ textarea id 자동 매칭 (useId)
  it('id 미지정 시 label htmlFor가 textarea id와 매칭', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', label: '메시지' },
    })
    const label = container.querySelector('label')!
    const ta = container.querySelector('textarea')!
    expect(label.getAttribute('for')).toBeTruthy()
    expect(label.getAttribute('for')).toBe(ta.id)
  })

  // 3. errorMessage 시 role="alert" + aria-invalid=true + aria-describedby 연결
  it('errorMessage 시 role=alert + aria-invalid + describedby', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', errorMessage: '필수입니다.', label: '제목' },
    })
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    expect(ta.getAttribute('aria-invalid')).toBe('true')
    const alert = screen.getByRole('alert')
    expect(alert.textContent).toContain('필수입니다.')
    // describedby가 alert의 id를 가리킴
    expect(ta.getAttribute('aria-describedby')).toBe(alert.id)
  })

  // 4. desc는 errorMessage가 있으면 미렌더 (errorMessage 우선)
  it('errorMessage가 있으면 desc는 미렌더', () => {
    const { container } = render(UiTextarea, {
      props: {
        modelValue: '',
        errorMessage: 'err',
        desc: 'this should not render',
        label: 'T',
      },
    })
    expect(screen.queryByText('this should not render')).toBeNull()
    // desc id도 describedby에 안 들어감 — alert id만
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    const alert = screen.getByRole('alert')
    expect(ta.getAttribute('aria-describedby')).toBe(alert.id)
  })

  // 5. desc만 있을 때 — aria-describedby가 desc id를 가리킴
  it('desc만 있을 때 aria-describedby로 desc id 연결', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', desc: '설명 텍스트', label: 'T' },
    })
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    const descEl = container.querySelector('.ui-textarea-desc')!
    expect(descEl.textContent).toContain('설명 텍스트')
    expect(ta.getAttribute('aria-describedby')).toBe(descEl.id)
  })

  // 6. required — 라벨 별표 + HTML required + aria-required 자동(native)
  it('required=true: 라벨 * + HTML required attribute', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', label: '제목', required: true },
    })
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    expect(ta.hasAttribute('required')).toBe(true)
    const label = container.querySelector('label')!
    expect(label.textContent).toContain('*')
  })

  // 7. disabled — native + cursor 차단 검증
  it('disabled=true: native disabled 적용', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', disabled: true },
    })
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    expect(ta.disabled).toBe(true)
  })

  // 8. modelValue prop 변경 외부 동기화
  it('외부 modelValue 변경 시 textarea value 동기화', async () => {
    const Wrapper = defineComponent({
      setup() {
        const v = ref('initial')
        return () => h('div', [
          h(UiTextarea, { modelValue: v.value, label: 'T' }),
          h('button', { onClick: () => (v.value = 'updated'), id: 'flip' }, 'flip'),
        ])
      },
    })
    const { container } = render(Wrapper)
    const ta = container.querySelector('textarea') as HTMLTextAreaElement
    expect(ta.value).toBe('initial')
    ;(document.getElementById('flip') as HTMLButtonElement).click()
    await nextTick()
    expect(ta.value).toBe('updated')
  })

  // 9. labelHidden — .is-hidden 클래스 + 텍스트 DOM 존재
  it('labelHidden=true: is-hidden 클래스 + 텍스트 DOM 존재(SR 노출)', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', label: '숨김 라벨', labelHidden: true },
    })
    const label = container.querySelector('label')!
    expect(label.classList.contains('is-hidden')).toBe(true)
    expect(screen.getByText('숨김 라벨')).toBeTruthy()
  })

  // 10. counter 렌더 — showCounter + maxLength 둘 다 있을 때만
  it('showCounter + maxLength: counter 렌더 (n / max)', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '안녕', maxLength: 10, showCounter: true },
    })
    const counter = container.querySelector('.ui-textarea-counter')!
    expect(counter).not.toBeNull()
    expect(counter.textContent?.replace(/\s/g, '')).toBe('2/10')
  })

  // 11. showCounter=true이지만 maxLength 없으면 counter 미렌더
  it('showCounter만 있고 maxLength 없으면 counter 미렌더', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '안녕', showCounter: true },
    })
    expect(container.querySelector('.ui-textarea-counter')).toBeNull()
  })

  // 12. resizable 기본 true → is-resizable 클래스
  it('resizable 기본 true: is-resizable 클래스', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '' },
    })
    const ta = container.querySelector('textarea')!
    expect(ta.classList.contains('is-resizable')).toBe(true)
  })

  // 13. resizable=false → 클래스 없음
  it('resizable=false: is-resizable 클래스 없음', () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '', resizable: false },
    })
    const ta = container.querySelector('textarea')!
    expect(ta.classList.contains('is-resizable')).toBe(false)
  })

  // 14. 전체보기 모달 textarea — .ui-textarea + .type-modal, expand 관련 클래스 없음
  it('전체보기 모달: ui-textarea type-modal, has-expand/is-resizable 없음', async () => {
    const { container } = render(UiTextarea, {
      props: { modelValue: '본문', expandable: true, border: true, label: '메모' },
    })
    const expandBtn = container.querySelector('.ui-textarea-expand') as HTMLButtonElement
    expect(expandBtn).not.toBeNull()
    await fireEvent.click(expandBtn)
    await nextTick()
    const modalTa = document.querySelector('.ui-textarea.type-modal') as HTMLTextAreaElement
    expect(modalTa).not.toBeNull()
    expect(modalTa.classList.contains('ui-textarea')).toBe(true)
    expect(modalTa.classList.contains('type-modal')).toBe(true)
    expect(modalTa.classList.contains('has-expand')).toBe(false)
    expect(modalTa.classList.contains('is-resizable')).toBe(false)
    expect(modalTa.classList.contains('has-counter')).toBe(false)
    expect(modalTa.value).toBe('본문')
  })

  // 15. expandMode — 기본은 일반 모달, 'fullscreen'이면 처음부터 전체화면
  it('expandMode: 기본 modal은 일반 크기, fullscreen은 처음부터 is-fullscreen', async () => {
    const openModal = async (props: Record<string, unknown>) => {
      const { container, unmount } = render(UiTextarea, { props: { modelValue: '본문', label: '메모', ...props } })
      await fireEvent.click(container.querySelector('.ui-textarea-expand') as HTMLButtonElement)
      await nextTick()
      const dialog = document.querySelector('.ui-modal-content.ui-textarea-modal') as HTMLElement | null
      const full = dialog?.classList.contains('is-fullscreen')
      unmount()
      return full
    }
    expect(await openModal({})).toBe(false)
    expect(await openModal({ expandMode: 'fullscreen' })).toBe(true)
  })
})
