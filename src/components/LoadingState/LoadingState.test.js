import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LoadingState from './LoadingState.vue'

describe('LoadingState', () => {
  it('renders default loading message', () => {
    const wrapper = mount(LoadingState)
    expect(wrapper.text()).toContain('Loading order...')
  })

  it('renders custom loading message via slot', () => {
    const customMessage = 'Custom loading message'
    const wrapper = mount(LoadingState, {
      slots: {
        default: customMessage
      }
    })
    expect(wrapper.text()).toContain(customMessage)
  })

  it('has the correct CSS class', () => {
    const wrapper = mount(LoadingState)
    expect(wrapper.classes()).toContain('order__loading')
  })
})