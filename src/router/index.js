import { createRouter, createWebHistory } from 'vue-router'
import orderPage from '@/pages/order-page.vue'

const routes = [
  {
    path: '/',
    name: 'OderPage',
    component: orderPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router