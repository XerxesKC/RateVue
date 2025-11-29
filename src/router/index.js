import { createRouter, createWebHistory } from 'vue-router'

// 主路由模块
import authRoutes from './routes/auth'
import userRoute from './routes/user'
import merchantRoute from './routes/merchant'
import adminRoute from './routes/admin'

const routes = [
  // 认证路由
  ...authRoutes,

  // 用户路由
  userRoute,

  // 商家路由
  merchantRoute,

  // 管理员路由
  adminRoute,

  // 默认重定向
  {
    path: '/',
    redirect: '/login',
    meta: { hidden: true }
  },

  // 404处理
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/PageNotFound.vue'),
    meta: {
      layout: 'empty' // 使用空布局
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // scrollBehavior(to, from, savedPosition) {
  //   // 增强的滚动行为控制
  //   if (to.hash) {
  //     return {
  //       el: to.hash,
  //       behavior: 'smooth',
  //       top: 80 // 考虑固定头部高度
  //     }
  //   }
  //   return savedPosition || { top: 0 }
  // }
})

export default router