import type { RouteRecordRaw } from 'vue-router'

export default [
  {
    path: '/',
    name: 'MainLayout',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'HomeView',
        component: () => import('../views/HomeView.vue'),
      },
    ],
  },
] as RouteRecordRaw[]
