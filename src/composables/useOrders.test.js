import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useOrders } from './useOrders'
import { nextTick } from 'vue'

global.fetch = vi.fn()

describe('useOrders', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('initializes with default values', () => {
    const { order, loading, error } = useOrders()
    
    expect(order.value).toBe(null)
    expect(loading.value).toBe(false)
    expect(error.value).toBe(null)
  })

  it('fetches order successfully', async () => {
    const mockOrderData = {
      header: {
        number: '123',
        serial: '456',
        buyer: 'Test Buyer',
        contact: { name: 'Contact Name' },
        price: '1000.00',
        status: 'Need Confirmation',
        createdAt: '2023-01-01T12:00:00Z'
      },
      supplier: {
        name: 'Supplier Name',
        code: 'SUP123'
      },
      addresses: [
        { label: 'Ship To', name: 'Address 1' },
        { label: 'Bill To', name: 'Address 2' }
      ]
    }

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockOrderData)
    })

    const { order, loading, error, fetchOrder, headerInfo, supplierInfo, addressesInfos, createdAtMessage } = useOrders()
    
    await fetchOrder(1)
    await nextTick()
    
    expect(loading.value).toBe(false)
    expect(error.value).toBe(null)
    
    expect(order.value).toEqual(mockOrderData)
    
    expect(headerInfo.value).toEqual(mockOrderData.header)
    expect(supplierInfo.value).toEqual(mockOrderData.supplier)
    expect(addressesInfos.value).toEqual(mockOrderData.addresses)
    expect(createdAtMessage.value).toBe('Created at 2023-01-01 at 12:00:00')
    
    expect(global.fetch).toHaveBeenCalledWith('/api/orders/1')
  })

  it('handles fetch error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'))

    const { order, loading, error, fetchOrder } = useOrders()
    
    await fetchOrder(1)
    await nextTick()
    
    expect(loading.value).toBe(false)
    expect(error.value).toBe('Network error')
    expect(order.value).toBe(null)
  })

  it('handles non-ok response', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    })

    const { order, loading, error, fetchOrder } = useOrders()
    
    await fetchOrder(1)
    await nextTick()
    
    expect(loading.value).toBe(false)
    expect(error.value).toBe('Erro: 404: Not Found')
    expect(order.value).toBe(null)
  })

  it('formats date correctly', () => {
    const { order, createdAtMessage } = useOrders()
    
    order.value = { header: { createdAt: '2023-01-01T12:34:56Z' } }
    expect(createdAtMessage.value).toBe('Created at 2023-01-01 at 12:34:56')
    
    order.value = { header: { createdAt: '' } }
    expect(createdAtMessage.value).toBe('')
    
    order.value = { header: { createdAt: null } }
    expect(createdAtMessage.value).toBe('')
  })
})