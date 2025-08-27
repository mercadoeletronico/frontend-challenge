<script setup>
import { UserRound, Mail, Phone, Info, IdCard, MapPinCheckInside, Eye, ChevronUp,} from "lucide-vue-next";
import { onMounted } from 'vue'
import { useOrders } from '@/composables/useOrders'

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
    <div v-if="loading" class="order__loading">
      Loading order...
    </div>

    <div v-else-if="error" class="order__error">
      Order not found. <br> Please restart the page or contact support.
    </div>
    
    <div v-else-if="order" class="details">
      <header v-if="headerInfo" class="details__header">
        <div class="details__badge">
          <div class="details__badge-status">Pre-Order</div>
          <div v-if="headerInfo.number" class="details__badge-number">
            {{ headerInfo.number }}
          </div>
          <div v-if="headerInfo.serial" class="details__badge-id">
            #ME{{ headerInfo.serial }}
          </div>
        </div>
  
        <div class="details__info">
          <h2 v-if="headerInfo.buyer" class="details__info-title">
            {{ headerInfo.buyer }}
          </h2>
  
          <div v-if="headerInfo.contact" class="details__info-wrapper">
            <div v-if="headerInfo.contact.name" class="details__info-item">
              <UserRound size="16" aria-hidden="true" />
              <div class="details__info-label">
                {{ headerInfo.contact.name }}
              </div>
            </div>
  
            <div class="details__info-break">
              <div v-if="headerInfo.contact.email" class="details__info-item">
                <Mail size="16" aria-hidden="true" />
                <div class="details__info-label">
                  {{ headerInfo.contact.email }}
                </div>
              </div>
  
              <div v-if="headerInfo.contact.phone" class="details__info-item">
                <Phone size="16" aria-hidden="true" />
                <div class="details__info-label">
                  {{ headerInfo.contact.phone }}
                </div>
              </div>
  
              <div v-if="headerInfo.contact.fax" class="details__info-item">
                <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
                <div class="details__info-label">
                  {{ headerInfo.contact.fax }}
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="details__order">
          <div v-if="headerInfo.price" class="details__order-price">
            USD {{ headerInfo.price }}
          </div>
  
          <div 
            v-if="headerInfo.status" 
            class="details__order-status details__order-status--need-confirm"
          >
            {{ headerInfo.status }}
          </div>
  
          <div v-if="createdAtMessage" class="details__order-created">
            <span>{{ createdAtMessage }}</span>
            <Info size="14" aria-hidden="true" />
          </div>
        </div>
      </header>
  
      <section v-if="supplierInfo" class="details__supplier details__card">
        <h2 class="details__card-title">Supplier</h2>
        <p class="details__card-subtitle">
          <span class="details__card-location">
            {{ supplierInfo.name }}
          </span>
          <span v-if="supplierInfo.code" class="details__card-id">
            #{{ supplierInfo.code }}
          </span>
        </p>
  
        <div class="details__card-info">
          <div class="details__card-info-column">
            <div 
              v-if="supplierInfo?.document?.type && supplierInfo?.document?.value" 
              class="details__card-info-item"
            >
              <IdCard size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo.document.type }}:
                {{ supplierInfo.document.value }}
              </div>
            </div>
  
            <div v-if="supplierInfo?.address" class="details__card-info-item">
              <MapPinCheckInside size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo?.address }}
              </div>
            </div>
  
            <div v-if="supplierInfo?.contact?.name" class="details__card-info-item">
              <UserRound size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo?.contact?.name }}
              </div>
            </div>
          </div>
  
          <div class="details__card-info-column">
            <div v-if="supplierInfo?.contact?.email" class="details__card-info-item">
              <Mail size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo?.contact?.email }}
              </div>
            </div>
            <div v-if="supplierInfo?.contact?.phone" class="details__card-info-item">
              <Phone size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo?.contact?.phone }}
              </div>
            </div>
            <div v-if="supplierInfo?.contact?.fax" class="details__card-info-item">
              <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
              <div class="details__card-info-label">
                {{ supplierInfo?.contact?.fax }}
              </div>
            </div>
            <div v-if="supplierInfo?.readAt" class="details__card-info-item">
              <Eye size="16" aria-hidden="true" />
              <div class="details__card-info-label">
                {{ supplierInfo?.readAt }}
              </div>
            </div>
          </div>
        </div>
      </section>
  
      <details class="details__addresses" open>
        <summary 
          class="details__addresses-button"
          role="button" 
          tabindex="0"
          aria-expanded="true"
          aria-describedby="addresses-description"
        >
          <div class="details__addresses-arrow" aria-hidden="true" focusable="false">
            <ChevronUp size="16" />
          </div>
          <h2 class="details__addresses-title">Addresses</h2>
          <span class="sr-only">
            Click to expand or insert the address section
          </span>
        </summary>
  
        <div class="details__wrapper">
          <section v-if="addressesInfos[0]" class="details__card">
            <h2 class="details__card-title">
              {{ addressesInfos[0]?.label }}
            </h2>
            <p class="details__card-subtitle">
              <span v-if="addressesInfos[0]?.name" class="details__card-location">
                {{ addressesInfos[0]?.name }}
              </span>
              <span v-if="addressesInfos[0]?.code" class="details__card-id">
                #{{ addressesInfos[0]?.code }}
              </span>
            </p>
  
            <div class="details__card-info">
              <div class="details__card-info-column">
                <div class="details__card-info-item">
                  <MapPinCheckInside size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[0].address }}
                  </div>
                </div>
                <div class="details__card-info-item">
                  <UserRound size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[0].contact?.name }}
                  </div>
                </div>
              </div>
              <div class="details__card-info-column">
                <div class="details__card-info-item">
                  <Mail size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[0].contact?.email }}
                  </div>
                </div>
                <div class="details__card-info-item">
                  <Phone size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[0].contact?.phone }}
                  </div>
                </div>
                <div class="details__card-info-item">
                  <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
                  <div class="details__card-info-label">
                    {{ addressesInfos[0].contact?.fax }}
                  </div>
                </div>
              </div>
            </div>
          </section>
  
          <section v-if="addressesInfos[1]" class="details__card details__card-bill-to">
            <h2 class="details__card-title">
              {{ addressesInfos[1]?.label }}
            </h2>
            <p class="details__card-subtitle">
              <span v-if="addressesInfos[1]?.name" class="details__card-location">
                {{ addressesInfos[1]?.name }}
              </span>
              <span v-if="addressesInfos[1]?.code" class="details__card-id">
                #{{ addressesInfos[1]?.code }}
              </span>
            </p>
  
            <div class="details__card-info">
              <div v-if="addressesInfos[1].address" class="details__card-info-item">
                <MapPinCheckInside size="16" aria-hidden="true" />
                <div class="details__card-info-label">
                  {{ addressesInfos[1].address }}
                </div>
              </div>
              <div v-if="addressesInfos[1].contact?.name" class="details__card-info-item">
                <UserRound size="16" aria-hidden="true" />
                <div class="details__card-info-label">
                  {{ addressesInfos[1].contact?.name }}
                </div>
              </div>
              <div v-if="addressesInfos[1].contact?.email" class="details__card-info-item">
                <Mail size="16" aria-hidden="true" />
                <div class="details__card-info-label">
                  {{ addressesInfos[1].contact?.email }}
                </div>
              </div>
              <div v-if="addressesInfos[1].contact?.phone" class="details__card-info-item">
                <Phone size="16" aria-hidden="true" />
                <div class="details__card-info-label">
                  {{ addressesInfos[1].contact?.phone }}
                </div>
              </div>
              <div v-if="addressesInfos[1].contact?.fax" class="details__card-info-item">
                <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
                <div class="details__card-info-label">
                  {{ addressesInfos[1].contact?.fax }}
                </div>
              </div>
            </div>
          </section>
  
          <section v-if="addressesInfos[2]" class="details__card">
            <h2 class="details__card-title">
              {{ addressesInfos[2]?.label }}
            </h2>
            <p class="details__card-subtitle">
              <span class="details__card-location">
                {{ addressesInfos[2]?.name }}
              </span>
              <span v-if="addressesInfos[2]?.code" class="details__card-id">
                #{{ addressesInfos[2]?.code }}
              </span>
            </p>
  
            <div class="details__card-info">
              <div class="details__card-info-column">
                <div class="details__card-info-item">
                  <IdCard size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    CNPJ: 00.000.000/0000-00
                  </div>
                </div>
                <div v-if="addressesInfos[2]?.address" class="details__card-info-item">
                  <MapPinCheckInside size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[2]?.address }}
                  </div>
                </div>
                <div v-if="addressesInfos[2].contact?.name" class="details__card-info-item">
                  <UserRound size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[2].contact?.name }}
                  </div>
                </div>
              </div>
              <div class="details__card-info-column">
                <div v-if="addressesInfos[2].contact?.email" class="details__card-info-item">
                  <Mail size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[2].contact?.email }}
                  </div>
                </div>
                <div v-if="addressesInfos[2].contact?.phone" class="details__card-info-item">
                  <Phone size="16" aria-hidden="true" />
                  <div class="details__card-info-label">
                    {{ addressesInfos[2].contact?.phone }}
                  </div>
                </div>
                <div v-if="addressesInfos[2].contact?.fax" class="details__card-info-item">
                  <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
                  <div class="details__card-info-label">
                    {{ addressesInfos[2].contact?.fax }}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </details>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.order__loading,
.order__error {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 18px;
  width: 100vw;
  height: 100vh;
}
.details {
  padding: 24px;

  &__header {
    display: flex;
    width: 100%;
    margin-bottom: 32px;
  }
  &__badge {
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-bottom-right-radius: 8px;
    border-top-right-radius: 8px;
    max-width: 200px;
    width: 100%;
    background-color: $primary-500;
    color: $white;
    padding: 20px 16px;
    margin-right: 24px;

    &-status {
      font-size: 18px;
      font-weight: 400;
      line-height: 24px;
    }
    &-number {
      font-size: 24px;
      font-weight: 700;
      line-height: 32px;
    }
    &-id {
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
    }
  }
  &__info {
    max-width: 70%;
    width: 100%;

    &-title {
      font-size: 20px;
      line-height: 28px;
      font-weight: 800;
      color: $gray-700;
      margin-bottom: 12px;
    }
    &-wrapper {
      display: flex;
      gap: 4px;
      flex-direction: column;
    }
    &-break {
      display: flex;
      gap: 16px;
    }
    &-item {
      display: flex;
      gap: 4px;
      align-items: center;
      font-size: 12px;
      line-height: 16px;
      color: $gray-500;
    }
  }
  &__order {
    display: flex;
    flex-direction: column;
    align-items: end;
    gap: 4px;
    min-width: 203px;
    max-width: 24%;
    width: 100%;

    &-price {
      font-size: 20px;
      font-weight: 800;
      line-height: 28px;
      color: $gray-500;
    }
    &-status {
      font-size: 20px;
      font-weight: 800;
      line-height: 28px;

      &--need-confirm {
        color: $green-500;
      }
    }
    &-created {
      font-size: 12px;
      line-height: 16px;
      color: $gray-700;
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }
  &__supplier {
    margin-bottom: 32px;
  }
  &__addresses {
    &[open] &-arrow {
      transform: rotate(0deg);
    }

    &-button {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      width: fit-content;
      margin-bottom: 16px;

      &:hover {
        outline: 2px solid $primary-50;
        outline-offset: 2px;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    }
    &-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      background-color: $primary-50;
      color: $primary-500;
      border-radius: 50%;
      transition: 300ms all ease-in-out;
      transform: rotate(180deg);

      svg {
        margin-bottom: 1px;
      }
    }
    &-title {
      font-size: 16px;
      font-weight: 600;
      color: $gray-700;
      user-select: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
    }
  }
  &__wrapper {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));
    gap: 16px;
  }
  &__card {
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);
    -webkit-box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);
    -moz-box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);

    &-bill-to {
      .details__card-info {
        display: flex;
        align-items: flex-start;
        flex-direction: column;
      }
    }
    &-title {
      font-size: 12px;
      line-height: 16px;
      font-weight: 400;
      color: $gray-500;
      margin-bottom: 4px;
    }
    &-subtitle {
      margin-bottom: 16px;
    }
    &-location {
      font-size: 14px;
      font-weight: 600;
      color: $gray-700;
    }
    &-name {
      font-size: 14px;
      font-weight: 700;
      color: $gray-700;
    }
    &-id {
      background-color: $primary-50;
      border-radius: 8px;
      padding: 4px;
      font-size: 12px;
      font-weight: 600;
      line-height: 16px;
      color: $primary-500;
      margin-left: 4px;
    }

    &-info {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 8px;

      &-column {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      &-item {
        display: flex;
        align-items: center;
        gap: 4px;
        color: $gray-500;
      }
      &-label {
        display: flex;
        align-items: center;
        font-size: 12px;
        line-height: 16px;
      }
    }
  }
}

@media (max-width: 950px) {
  .details {
    padding: 16px;

    svg {
      min-width: 18px;
      min-height: 18px;
    }

    &__header {
      flex-direction: column;
      gap: 18px;
      margin-bottom: 22px;
    }
    &__badge {
      border-radius: 8px;
      max-width: 100%;
      margin: 0;

      &-id {
        font-size: 16px;
        margin-top: 2px;
      }
    }
    &__info {
      padding: 0 4px;
      max-width: 100%;
      &-wrapper {
        gap: 12px;
      }
      &-break {
        flex-direction: column;
        gap: 12px;
      }
      &-item {
        gap: 6px;
        font-size: 16px;
      }
    }
    &__order {
      max-width: 100%;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);
      -webkit-box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);
      -moz-box-shadow: 0px 3px 8px -1px rgba(0, 0, 0, 0.15);
      align-items: flex-start;
    }
    &__addresses {
      &-title {
        font-size: 18px;
      }
      &-arrow {
        width: 40px;
        height: 40px;

        svg {
          min-width: 24px;
          min-height: 24px;
        }
      }
    }

    &__card {
      &-title {
        font-size: 16px;
        line-height: 1.25;
      }
      &-location {
        font-size: 18px;
      }
      &-id {
        font-size: 16px;
        line-height: 1.25;
      }
      &-info {
        grid-template-columns: 1fr;
        gap: 12px;

        &-column {
          gap: 12px;
        }
        &-item {
          gap: 6px;
        }
        &-label {
          font-size: 16px;
          line-height: 1.25;
        }
      }
    }
  }
}
</style>
