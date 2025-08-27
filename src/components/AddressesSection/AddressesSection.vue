<script setup>
import { ChevronUp } from "lucide-vue-next";
import DetailsCard from '@/components/DetailsCard/DetailsCard.vue';

const props = defineProps({
  addresses: {
    type: Array,
    default: () => []
  }
});
</script>

<template>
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
      <DetailsCard 
        v-if="addresses[0]" 
        :title="addresses[0]?.label"
        :name="addresses[0]?.name"
        :code="addresses[0]?.code"
        :address="addresses[0]?.address"
        :contact="addresses[0]?.contact"
      />

      <DetailsCard 
        v-if="addresses[1]" 
        :title="addresses[1]?.label"
        :name="addresses[1]?.name"
        :code="addresses[1]?.code"
        :address="addresses[1]?.address"
        :contact="addresses[1]?.contact"
        custom-class="details__card-bill-to"
      />

      <DetailsCard 
        v-if="addresses[2]" 
        :title="addresses[2]?.label"
        :name="addresses[2]?.name"
        :code="addresses[2]?.code"
        :address="addresses[2]?.address"
        :contact="addresses[2]?.contact"
        :document="{ type: 'CNPJ', value: '00.000.000/0000-00' }"
      />
    </div>
  </details>
</template>

<style lang="scss" scoped>
.details {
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
}

@media (max-width: 950px) {
  .details {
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
  }
}
</style>