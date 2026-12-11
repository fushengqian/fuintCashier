import Router from 'vue-router'
// 引入路由表
import asyncRouterMap from './constantRouterMap'

export const constantRouterMap = [{
  // 欢迎页作为独立全屏页，不套 Layout，避免带出顶部导航栏和左侧菜单
  path: '/dashboard',
  name: '总览',
  component: () => import('@/views/home'),
  hidden: true
}, {
  path: '/',
  redirect: '/dashboard',
  hidden: true
}, {
  path: '/login',
  component: () => import('@/views/login'),
  hidden: true
}, {
  path: '/cashier',
  component: () => import('@/views/cashier'),
  hidden: true
} , {
  path: '/setting',
  component: () => import('@/views/setting'),
  hidden: true
}]
export const asyncRoutes = asyncRouterMap

const createRouter = () => new Router({
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRouterMap
})

export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher
}
const router = createRouter()

export default router
