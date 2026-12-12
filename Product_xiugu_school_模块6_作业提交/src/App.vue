<template>
  <div class="app">
        <header class="navbar">
      <div class="navbar-container">
        <div class="logo">
          <h1>EBook Store</h1>
        </div>
        <nav class="nav-links">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/category/1" class="nav-link">分类</router-link>
          <router-link to="/new-products" class="nav-link">新品</router-link>
          <router-link :to="{name:'ProductDetail',params:{id:1}}" class="nav-link">查看商品</router-link>
          <router-link to="/hot-sales" class="nav-link">热卖</router-link>
          <router-link to="/user" class="nav-link">用户中心</router-link>
          <button @click="toCheckout">结算</button>
        </nav>
        <div class="nav-actions">
          <div class="search-box">
            <input type="text" placeholder="搜索商品..." class="search-input" />
            <button class="search-button">搜索</button>
          </div>
          <!-- 新增：购物车图标（点击进 /cart）+ 数量角标 -->
          <router-link to="/cart" class="cart-icon">
            🛒
            <span class="cart-count">{{ cartStore.cartCount }}</span>
          </router-link>
          <router-link v-if="!userStore.isLoggedIn" to="/login" class="login-link">登录</router-link>
          <div v-else class="user-box">
            <router-link to="/user" class="user-name">你好，{{ userStore.userName }}</router-link>
            <button class="logout-btn" @click="handleLogout">退出</button>
          </div>
        </div>
      </div>
    </header>

    <!-- 路由视图：匹配的路由组件渲染在此处 -->
    <main class="main-content">
      <div class="content-container">
        <Breadcrumb />        <!-- 新增：面包屑放在页面内容上方 -->
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import router from './router'
import { useCartStore } from './stores/cart'    // 新增：购物车仓库
import Breadcrumb from './components/Breadcrumb.vue'   // 新增：面包屑组件
import { useUserStore } from './stores/user'

const cartStore = useCartStore()                // 新增：拿到购物车数据
const userStore = useUserStore()

const toCheckout = () => {
  router.push('/checkout')
}

const handleLogout = () => {
  userStore.logout()
  router.push('/')
}
</script>

<style scoped>
.app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo h1 {
  color: #4caf50;
  font-size: 24px;
  margin: 0;
  font-weight: 700;
}

/* 新增：拉开 logo 和导航链接的间距，避免 EBook Store 和"首页"贴在一起 */
.logo {
  margin-right: 24px;
  white-space: nowrap;   /* 保证 EBook Store 不折成两行 */
}

.nav-links {
  display: flex;
  gap: 30px;
  align-items: center;
}

.nav-link {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;              /* 新增：禁止中文一个字一行 */
  padding-bottom: 4px;              /* 新增：给下划线留位置，避免文字跳动 */
  border-bottom: 2px solid transparent;  /* 新增：未选中时占位，防止布局抖动 */
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #4caf50;
}

/* 新增：当前路由精确匹配时高亮（如访问 / 时只有"首页"亮） */
.nav-link.router-link-exact-active {
  color: #4caf50;
  border-bottom-color: #4caf50;
}

/* 新增：购物车图标容器 */
.cart-icon {
  position: relative;
  font-size: 22px;
  line-height: 1;
  text-decoration: none;
}

/* 新增：购物车数量角标 */
.cart-count {
  position: absolute;
  top: -8px;
  right: -12px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background-color: #ff6b6b;
  color: #ffffff;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
}

/* 新增：结算按钮改成橙色，和绿色搜索按钮区分开 */
.nav-links > button {
  padding: 8px 18px;
  background-color: #ff9800;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

/* 新增：搜索区（.nav-actions）整体往右让开，避免点到结算 */
.nav-actions {
  margin-left: 36px;
}

.nav-links > button:hover {
  background-color: #f57c00;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-box {
  display: flex;
  align-items: center;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px 0 0 4px;
  font-size: 14px;
  width: 200px;
}

.search-button {
  padding: 8px 16px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.search-button:hover {
  background-color: #45a049;
}

.main-content {
  flex: 1;
  background-color: #f5f5f5;
  padding: 40px 0;
}

.content-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}

.login-link {
  color: #4caf50; text-decoration: none; font-size: 15px;
  padding: 6px 14px; border: 1px solid #4caf50; border-radius: 4px;
}

.login-link:hover {
  background-color: #4caf50; color: #ffffff;
}

.user-box {
  display: flex; align-items: center; gap: 10px; white-space: nowrap;
}

.user-name {
  color: #4caf50; text-decoration: none; font-size: 15px;
}

.logout-btn {
  padding: 6px 12px; border: 1px solid #e0e0e0; border-radius: 4px;
  background-color: #ffffff; color: #666; font-size: 14px; cursor: pointer;
}

.logout-btn:hover {
  border-color: #e4393c; color: #e4393c;
}
</style>
