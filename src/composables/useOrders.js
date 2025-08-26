import { ref, computed } from 'vue'

export function useOrders() {
  const order = ref(null)
  const loading = ref(false)
  const error = ref(null)
  
  const fetchOrder = async (orderId) => {
    try {
      loading.value = true
  
      const response = await fetch(`/api/orders/${orderId}`)
  
      if (!response.ok) {
        throw new Error(`Erro: ${response.status}: ${response.statusText}`)
      }
  
      order.value = await response.json()
    } catch (err) {
      error.value = err.message
      console.error(`Erro ao busca pedido ${orderId}:`, err)
    } finally {
      loading.value = false
    }
  }

  const headerInfo = computed(() => order.value?.header)
  const supplierInfo = computed(() => order.value?.supplier)
  const addressesInfos = computed(() => order.value?.addresses)

  return {
    order,
    loading,
    error,

    fetchOrder,

    headerInfo,
    supplierInfo,
    addressesInfos
  }
}