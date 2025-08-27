<script setup>
import { UserRound, Mail, Phone, Info } from "lucide-vue-next";

const props = defineProps({
  headerInfo: {
    type: Object,
    required: true
  },
  createdAtMessage: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <header class="details__header">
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
</template>

<style lang="scss" scoped>
.details {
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
}

@media (max-width: 950px) {
  .details {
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
  }
}
</style>