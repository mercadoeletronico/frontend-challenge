<template>
  <div class="order__error">
    <slot>
      Order not found. <br> Please restart the page or contact support.
    </slot>
  </div>
</template>

<style lang="scss" scoped>
.order__error {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 18px;
  width: 100vw;
  height: 100vh;
}
</style>