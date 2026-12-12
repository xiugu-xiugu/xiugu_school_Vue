import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { useUserStore } from '../stores/user'   // 引入用户状态，守卫里要用它判断登录

// 创建路由实例：History 模式（URL 中无 # 符号）
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 需要登录才能访问的路由名称
const protectedRoutes = ['Checkout', 'UserCenter', 'UserProfile', 'UserOrder', 'UserFavorite']

// 全局前置守卫：每次跳转前先检查是否需要登录
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

    // 目标页需要登录，且当前未登录 → 提示并退回首页
    if (protectedRoutes.includes(to.name as string) && !userStore.isLoggedIn) {
      next('/login')
    } else {
      // 其他情况正常放行
      next()
    }
})

// 全局后置守卫：页面切换完成后执行（没有 next 参数）
router.afterEach((to, from) => {
  window.scrollTo(0, 0)   // 切页后回到顶部，避免停在上一页的滚动位置
})

export default router
