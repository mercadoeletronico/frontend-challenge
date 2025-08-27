import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import AddressesSection from './AddressesSection.vue'
import DetailsCard from '../DetailsCard/DetailsCard.vue'

vi.mock('../DetailsCard/DetailsCard.vue', () => ({
  default: {
    name: 'DetailsCard',
    props: ['title', 'name', 'code', 'address', 'contact', 'customClass'],
    template: '<div data-testid="details-card">{{ title }}</div>'
  }
}))

describe('AddressesSection', () => {
  const mockAddresses = [
    {
      label: 'Ship To',
      name: 'Address 1',
      code: '123',
      address: 'Street 1, City 1',
      contact: { name: 'Contact 1', email: 'contact1@example.com' }
    },
    {
      label: 'Bill To',
      name: 'Address 2',
      code: '456',
      address: 'Street 2, City 2',
      contact: { name: 'Contact 2', email: 'contact2@example.com' }
    },
    {
      label: 'Deliver To',
      name: 'Address 3',
      code: '789',
      address: 'Street 3, City 3',
      contact: { name: 'Contact 3', email: 'contact3@example.com' }
    }
  ]

  it('renders with addresses', () => {
    const wrapper = mount(AddressesSection, {
      props: {
        addresses: mockAddresses
      },
      global: {
        stubs: {
          DetailsCard: true
        }
      }
    })
    
    expect(wrapper.find('.details__addresses-title').text()).toBe('Addresses')
    
    const detailsCards = wrapper.findAllComponents(DetailsCard)
    expect(detailsCards.length).toBe(3)
  })

  it('renders with empty addresses array', () => {
    const wrapper = mount(AddressesSection, {
      props: {
        addresses: []
      },
      global: {
        stubs: {
          DetailsCard: true
        }
      }
    })
    
    expect(wrapper.find('.details__addresses-title').text()).toBe('Addresses')
    
    const detailsCards = wrapper.findAllComponents(DetailsCard)
    expect(detailsCards.length).toBe(0)
  })

  it('applies custom class to second address', () => {
    const wrapper = mount(AddressesSection, {
      props: {
        addresses: mockAddresses
      },
      global: {
        stubs: {
          DetailsCard: false
        }
      }
    })
    
    const detailsCards = wrapper.findAllComponents(DetailsCard)
    
    expect(detailsCards[1].props('customClass')).toBe('details__card-bill-to')
  })
})