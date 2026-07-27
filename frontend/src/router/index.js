import Vue from 'vue'
import VueRouter from 'vue-router'
import { isAuthenticated } from '@/services/auth'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/books'
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Register.vue')
  },
  {
    path: '/books',
    name: 'books-list',
    component: () => import('@/views/BookList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/books/new',
    name: 'books-new',
    component: () => import('@/views/BookForm.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/books/:id/edit',
    name: 'books-edit',
    component: () => import('@/views/BookForm.vue'),
    meta: { requiresAuth: true },
    props: true
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

router.beforeEach((to, from, next) => {
  const authenticated = isAuthenticated()

  if (to.meta.requiresAuth && !authenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else if ((to.name === 'login' || to.name === 'register') && authenticated) {
    next({ name: 'books-list' })
  } else {
    next()
  }
})

export default router
