import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DetailsCard from './DetailsCard.vue'

describe('DetailsCard', () => {
  const defaultProps = {
    title: 'Test Title',
    name: 'Test Name',
    code: '12345',
    address: 'Test Address, 123',
    document: { type: 'CNPJ', value: '12.345.678/0001-90' },
    contact: {
      name: 'Contact Name',
      email: 'contact@example.com',
      phone: '(11) 1234-5678',
      fax: '(11) 8765-4321'
    },
    readAt: '2023-01-01 12:00:00'
  }

  it('renders with required props only', () => {
    const wrapper = mount(DetailsCard, {
      props: {
        title: 'Test Title'
      }
    })
    expect(wrapper.text()).toContain('Test Title')
  })

  it('renders with all props', () => {
    const wrapper = mount(DetailsCard, {
      props: defaultProps
    })
    
    expect(wrapper.text()).toContain('Test Title')
    expect(wrapper.text()).toContain('Test Name')
    expect(wrapper.text()).toContain('#12345')
    
    expect(wrapper.text()).toContain('CNPJ')
    expect(wrapper.text()).toContain('12.345.678/0001-90')
    
    expect(wrapper.text()).toContain('Test Address, 123')
    
    expect(wrapper.text()).toContain('Contact Name')
    expect(wrapper.text()).toContain('contact@example.com')
    expect(wrapper.text()).toContain('(11) 1234-5678')
    expect(wrapper.text()).toContain('(11) 8765-4321')
    
    expect(wrapper.text()).toContain('2023-01-01 12:00:00')
  })

  it('applies custom class when provided', () => {
    const wrapper = mount(DetailsCard, {
      props: {
        ...defaultProps,
        customClass: 'custom-class'
      }
    })
    expect(wrapper.classes()).toContain('custom-class')
  })

  it('does not render optional elements when props are not provided', () => {
    const wrapper = mount(DetailsCard, {
      props: {
        title: 'Test Title'
      }
    })
    
    expect(wrapper.find('.details__card-id').exists()).toBe(false)
    expect(wrapper.find('.details__card-info-item').exists()).toBe(false)
  })
})