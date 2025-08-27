<script setup>
import { onMounted } from 'vue'
import { useOrders } from '@/composables/useOrders'
import OrderHeader from '@/components/OrderHeader/OrderHeader.vue'
import DetailsCard from '@/components/DetailsCard/DetailsCard.vue'
import AddressesSection from '@/components/AddressesSection/AddressesSection.vue'
import LoadingState from '@/components/LoadingState/LoadingState.vue'
import ErrorState from '@/components/ErrorState/ErrorState.vue'

const {
  order,
  loading,
  error,
  fetchOrder,
  headerInfo,
  supplierInfo,
  addressesInfos,
  createdAtMessage
} = useOrders();

onMounted(() => {
  fetchOrder(1)
})
</script>

<template>
  <main class="order-page">
    <LoadingState v-if="loading" />

    <ErrorState v-else-if="error" />
    
    <div v-else-if="order" class="details">
      <OrderHeader 
        v-if="headerInfo" 
        :header-info="headerInfo" 
        :created-at-message="createdAtMessage" 
      />

      <DetailsCard 
        v-if="supplierInfo" 
        class="details__supplier"
        title="Supplier"
        :name="supplierInfo.name"
        :code="supplierInfo.code"
        :address="supplierInfo.address"
        :document="supplierInfo.document"
        :contact="supplierInfo.contact"
        :read-at="supplierInfo.readAt"
      />

      <AddressesSection 
        v-if="addressesInfos" 
        :addresses="addressesInfos" 
      />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.details {
  padding: 24px;

  &__supplier {
    margin-bottom: 32px;
  }
}

@media (max-width: 950px) {
  .details {
    padding: 16px;

    svg {
      min-width: 18px;
      min-height: 18px;
    }
  }
}
</style>
