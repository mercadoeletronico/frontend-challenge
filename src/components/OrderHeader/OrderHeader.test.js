import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OrderHeader from './OrderHeader.vue'

describe('OrderHeader', () => {
  const defaultProps = {
    headerInfo: {
      number: '123',
      serial: '456',
      buyer: 'Test Buyer',
      contact: {
        name: 'Contact Name',
        email: 'contact@example.com',
        phone: '(11) 1234-5678',
        fax: '(11) 8765-4321'
      },
      price: '1000.00',
      status: 'Need Confirmation'
    },
    createdAtMessage: 'Created at 2023-01-01 at 12:00:00'
  }

  it('renders with required props', () => {
    const wrapper = mount(OrderHeader, {
      props: {
        headerInfo: defaultProps.headerInfo
      }
    })
    expect(wrapper.text()).toContain('Pre-Order')
    expect(wrapper.text()).toContain('123')
    expect(wrapper.text()).toContain('#ME456')
    expect(wrapper.text()).toContain('Test Buyer')
  })

  it('renders with all props including createdAtMessage', () => {
    const wrapper = mount(OrderHeader, {
      props: defaultProps
    })
    
    expect(wrapper.text()).toContain('Pre-Order')
    expect(wrapper.text()).toContain('123')
    expect(wrapper.text()).toContain('#ME456')
    
    expect(wrapper.text()).toContain('Test Buyer')
    expect(wrapper.text()).toContain('Contact Name')
    expect(wrapper.text()).toContain('contact@example.com')
    expect(wrapper.text()).toContain('(11) 1234-5678')
    expect(wrapper.text()).toContain('(11) 8765-4321')
    
    expect(wrapper.text()).toContain('USD 1000.00')
    expect(wrapper.text()).toContain('Need Confirmation')
    expect(wrapper.text()).toContain('Created at 2023-01-01 at 12:00:00')
  })

  it('does not render optional elements when props are not provided', () => {
    const minimalProps = {
      headerInfo: {}
    }
    
    const wrapper = mount(OrderHeader, {
      props: minimalProps
    })
    
    expect(wrapper.find('.details__badge-number').exists()).toBe(false)
    expect(wrapper.find('.details__badge-id').exists()).toBe(false)
    expect(wrapper.find('.details__info-title').exists()).toBe(false)
    expect(wrapper.find('.details__info-wrapper').exists()).toBe(false)
    expect(wrapper.find('.details__order-price').exists()).toBe(false)
    expect(wrapper.find('.details__order-status').exists()).toBe(false)
    expect(wrapper.find('.details__order-created').exists()).toBe(false)
  })
})