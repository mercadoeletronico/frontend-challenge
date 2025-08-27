import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ErrorState from './ErrorState.vue'

describe('ErrorState', () => {
  it('renders default error message', () => {
    const wrapper = mount(ErrorState)
    expect(wrapper.text()).toContain('Order not found')
    expect(wrapper.text()).toContain('Please restart the page or contact support')
  })

  it('renders custom error message via slot', () => {
    const customMessage = 'Custom error message'
    const wrapper = mount(ErrorState, {
      slots: {
        default: customMessage
      }
    })
    expect(wrapper.text()).toContain(customMessage)
  })

  it('has the correct CSS class', () => {
    const wrapper = mount(ErrorState)
    expect(wrapper.classes()).toContain('order__error')
  })
})