<script setup>
import { UserRound, Mail, Phone, IdCard, MapPinCheckInside, Eye } from "lucide-vue-next";

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  name: {
    type: String,
    default: ''
  },
  code: {
    type: String,
    default: ''
  },
  address: {
    type: String,
    default: ''
  },
  document: {
    type: Object,
    default: () => ({})
  },
  contact: {
    type: Object,
    default: () => ({})
  },
  readAt: {
    type: String,
    default: ''
  },
  customClass: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <section :class="['details__card', customClass]">
    <h2 class="details__card-title">{{ title }}</h2>
    <p class="details__card-subtitle">
      <span v-if="name" class="details__card-location">
        {{ name }}
      </span>
      <span v-if="code" class="details__card-id">
        #{{ code }}
      </span>
    </p>

    <div class="details__card-info">
      <div class="details__card-info-column">
        <div 
          v-if="document?.type && document?.value" 
          class="details__card-info-item"
        >
          <IdCard size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ document.type }}:
            {{ document.value }}
          </div>
        </div>

        <div v-if="address" class="details__card-info-item">
          <MapPinCheckInside size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ address }}
          </div>
        </div>

        <div v-if="contact?.name" class="details__card-info-item">
          <UserRound size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ contact?.name }}
          </div>
        </div>
      </div>

      <div class="details__card-info-column">
        <div v-if="contact?.email" class="details__card-info-item">
          <Mail size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ contact?.email }}
          </div>
        </div>
        <div v-if="contact?.phone" class="details__card-info-item">
          <Phone size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ contact?.phone }}
          </div>
        </div>
        <div v-if="contact?.fax" class="details__card-info-item">
          <img src="@/assets/icons/icon-fax.svg" aria-hidden="true">
          <div class="details__card-info-label">
            {{ contact?.fax }}
          </div>
        </div>
        <div v-if="readAt" class="details__card-info-item">
          <Eye size="16" aria-hidden="true" />
          <div class="details__card-info-label">
            {{ readAt }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.details__card {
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

@media (max-width: 950px) {
  .details__card {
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
</style>