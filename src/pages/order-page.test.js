import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'
import OrderPage from './order-page.vue'
import { useOrders } from '../composables/useOrders'

vi.mock('../composables/useOrders', () => ({
  useOrders: vi.fn()
}))

beforeEach(() => {
  vi.resetAllMocks()
})

describe('OrderPage', () => {

  it('shows loading state when loading is true', async () => {
    const order = ref(null)
    const loading = ref(true)
    const error = ref(null)
    const headerInfo = ref(null)
    const supplierInfo = ref(null)
    const addressesInfos = ref(null)
    const createdAtMessage = ref('')

    useOrders.mockReturnValue({
      order,
      loading,
      error,
      fetchOrder: vi.fn(),
      headerInfo,
      supplierInfo,
      addressesInfos,
      createdAtMessage
    })

    const wrapper = mount(OrderPage, {
      global: {
        stubs: {
          'LoadingState': true,
          'ErrorState': true,
          'OrderHeader': true,
          'DetailsCard': true,
          'AddressesSection': true
        }
      }
    })
    
    await nextTick()
    
    expect(wrapper.html()).toContain('loading-state-stub')

    expect(wrapper.html()).not.toContain('error-state-stub')
    expect(wrapper.html()).not.toContain('order-header-stub')
    expect(wrapper.html()).not.toContain('details-card-stub')
    expect(wrapper.html()).not.toContain('addresses-section-stub')
  })

  it('shows error state when error is present', async () => {
    const order = ref(null)
    const loading = ref(false)
    const error = ref('Error message')
    const headerInfo = ref(null)
    const supplierInfo = ref(null)
    const addressesInfos = ref(null)
    const createdAtMessage = ref('')

    useOrders.mockReturnValue({
      order,
      loading,
      error,
      fetchOrder: vi.fn(),
      headerInfo,
      supplierInfo,
      addressesInfos,
      createdAtMessage
    })

    const wrapper = mount(OrderPage, {
      global: {
        stubs: {
          'LoadingState': true,
          'ErrorState': true,
          'OrderHeader': true,
          'DetailsCard': true,
          'AddressesSection': true
        }
      }
    })
    
    await nextTick()
    
    expect(wrapper.html()).toContain('error-state-stub')
    
    expect(wrapper.html()).not.toContain('loading-state-stub')
    expect(wrapper.html()).not.toContain('order-header-stub')
    expect(wrapper.html()).not.toContain('details-card-stub')
    expect(wrapper.html()).not.toContain('addresses-section-stub')
  })

  it('shows order details when order is loaded', async () => {
    const order = ref({ id: 1 })
    const loading = ref(false)
    const error = ref(null)
    const headerInfo = ref({ number: '123' })
    const supplierInfo = ref({ name: 'Supplier' })
    const addressesInfos = ref([{ label: 'Ship To' }])
    const createdAtMessage = ref('Created at 2023-01-01')

    useOrders.mockReturnValue({
      order,
      loading,
      error,
      fetchOrder: vi.fn(),
      headerInfo,
      supplierInfo,
      addressesInfos,
      createdAtMessage
    })

    const wrapper = mount(OrderPage, {
      global: {
        stubs: {
          'LoadingState': true,
          'ErrorState': true,
          'OrderHeader': true,
          'DetailsCard': true,
          'AddressesSection': true
        }
      }
    })
    
    await nextTick()
    
    expect(wrapper.find('.order-page').exists()).toBe(true)
    expect(wrapper.find('.details').exists()).toBe(true)
    
    expect(wrapper.html()).not.toContain('loading-state-stub')
    expect(wrapper.html()).not.toContain('error-state-stub')
    
    expect(wrapper.html()).toContain('order-header-stub')
    expect(wrapper.html()).toContain('details-card-stub')
    expect(wrapper.html()).toContain('addresses-section-stub')
  })

  it('calls fetchOrder on mount', () => {
    const mockFetchOrder = vi.fn()
    
    useOrders.mockReturnValue({
      order: { value: null },
      loading: { value: true },
      error: { value: null },
      fetchOrder: mockFetchOrder,
      headerInfo: { value: null },
      supplierInfo: { value: null },
      addressesInfos: { value: null },
      createdAtMessage: { value: '' }
    })

    mount(OrderPage)
    
    expect(mockFetchOrder).toHaveBeenCalledWith(1)
  })
})