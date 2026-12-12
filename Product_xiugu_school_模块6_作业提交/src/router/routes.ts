import type { RouteRecordRaw } from 'vue-router'
import Home from '../pages/Home.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Category from '../pages/Category.vue'
import Cart from '../pages/Cart.vue'
import Checkout from '../pages/Checkout.vue'
import UserCenter from '../pages/UserCenter.vue'
import UserLayout from '../pages/UserLayout.vue'
import UserProfile from '../pages/use/UserProfile.vue'
import UserOrder from '../pages/use/UserOrder.vue'
import UserOrderDetail from '../pages/use/UserOrderDetail.vue'   // 新增：订单详情页
import UserFavorite from '../pages/use/UserFavorite.vue'
import NewProducts from '../pages/NewProducts.vue'
import HotSales from '../pages/HotSales.vue'
import About from '../pages/About.vue'
import Login from '../pages/Login.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { breadcrumbName: '首页' }            // 新增：面包屑文字
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: { breadcrumbName: '商品详情' }        // 新增
  },
  {
    path: '/category/:type?',
    name: 'Category',
    component: Category,
    meta: { breadcrumbName: '分类浏览' }        // 新增
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { breadcrumbName: '购物车' }          // 新增
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { breadcrumbName: '订单结算' }        // 新增（名字取自 PDF 第 24 页 meta.title）
  },
  {
  path: '/user',
  name: 'UserCenter',              // 保留原名，导航守卫的 protectedRoutes 里要用
  component: UserLayout,           // 改成父布局，不再是 UserCenter
  meta: { breadcrumbName: '用户中心' },   // 新增：父级也要有名字，才会有三级面包屑
  children: [
    {
      path: '',                    // 新增：访问 /user 时自动跳到这里
      redirect: { name: 'UserOrder' }
    },
    {
      path: 'profile',             // 新增：实际路径 /user/profile
      name: 'UserProfile',
      component: UserProfile,
      meta: { breadcrumbName: '账户信息' }   // 新增
    },
    {
      path: 'orders',              // 新增：实际路径 /user/orders
      name: 'UserOrder',
      component: UserOrder,
      meta: { breadcrumbName: '我的订单' }   // 新增
    },
        {
      path: 'orders/:id',          // 订单详情，实际路径 /user/orders/ORD2026...
      name: 'UserOrderDetail',
      component: UserOrderDetail,
      meta: { breadcrumbName: '订单详情' }
    },
    {
      path: 'favorites',           // 新增：实际路径 /user/favorites
      name: 'UserFavorite',
      component: UserFavorite,
      meta: { breadcrumbName: '我的收藏' }   // 新增
    }
  ]
  },
  {
    path: '/new-products',
    name: 'NewProducts',
    component: NewProducts,
    meta: { breadcrumbName: '新品上市' }        // 新增
  },
  {
    path: '/hot-sales',
    name: 'HotSales',
    component: HotSales,
    meta: { breadcrumbName: '热卖排行' }        // 新增
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { breadcrumbName: '关于我们' }        // 新增
  },
    {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { breadcrumbName: '登录' }       // 面包屑文字，和其他页保持一致
  }
]

export default routes