/**
 * router/index.ts
 *
 * Manual routes for ./src/pages/*.vue
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/campaign',
    },
    {
      path: '/campaign',
      component: () => import('@/pages/campaign/index.vue'),
    },
    {
      path: '/campaign/advance',
      component: () => import('@/pages/campaign/advance.vue'),
    },
    {
      path: '/campaign/standard',
      component: () => import('@/pages/campaign/StandardWorkflow.vue'),
    },
  ],
})

export default router
