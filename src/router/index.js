import { createRouter, createWebHistory } from 'vue-router';

import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import DashboardLayout from '../layouts/DashboardLayout.vue';

import DashboardHome from '../views/DashboardHome.vue';
import ProductsManagement from '../views/ProductsManagement.vue';
import OrdersManagement from '../views/OrdersManagement.vue';
import OrderDetails from '../views/OrderDetails.vue';

const routes = [
  { path: '/', redirect: '/login' },

  { path: '/login', component: Login },
  { path: '/register', component: Register },

  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { requiresAuth: true },

    children: [
      { path: '', component: DashboardHome },
      { path: 'products', component: ProductsManagement },
      { path: 'orders', component: OrdersManagement },
      { path: 'orders/:id', component: OrderDetails },
    ]
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  if (to.meta.requiresAuth && !token) {
    next('/login');
  } else if ((to.path === '/login' || to.path === '/register') && token) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;
