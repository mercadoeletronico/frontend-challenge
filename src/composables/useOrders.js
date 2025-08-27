import { ref, computed } from 'vue'

export function useOrders() {
  const order = ref(null)
  const loading = ref(false)
  const error = ref(null)
  
  const getApiUrl = () => {
    if (import.meta.env.DEV) {
      return '/api'
    }
    return 'https://api.mercadoe.space'
  }
  
  const fetchOrder = async (orderId) => {
    try {
      loading.value = true
      
      const apiUrl = getApiUrl()
      const response = await fetch(`${apiUrl}/orders/${orderId}`)
  
      if (!response.ok) {
        throw new Error(`Erro: ${response.status}: ${response.statusText}`)
      }
  
      order.value = await response.json()
    } catch (err) {
      error.value = err.message
      console.error(`Erro ao buscar pedido ${orderId}:`, err)
    } finally {
      loading.value = false
    }
  }

  const formatDate = (createdAtString) => {
    if(!createdAtString) return ''

    return `Created at ${createdAtString.slice(0, 10)} at ${createdAtString.slice(11, 19)}`
  }

  const headerInfo = computed(() => order.value?.header)
  const supplierInfo = computed(() => order.value?.supplier)
  const addressesInfos = computed(() => order.value?.addresses)
  const createdAtMessage = computed(() => formatDate(order.value?.header?.createdAt))

  return {
    order,
    loading,
    error,

    fetchOrder,

    headerInfo,
    supplierInfo,
    addressesInfos,
    createdAtMessage
  }
}