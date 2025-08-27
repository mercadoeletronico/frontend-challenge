<template>
  <div class="order__loading">
    <slot>Loading order...</slot>
  </div>
</template>

<style lang="scss" scoped>
.order__loading {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 18px;
  width: 100vw;
  height: 100vh;
}
</style>