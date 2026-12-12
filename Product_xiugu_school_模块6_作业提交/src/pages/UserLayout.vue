<template>
  <div class="userLayout">
    <h2 class="page-title">个人中心</h2>

    <div class="user-body">
      <!-- 左栏：用户卡片 -->
      <aside class="user-sidebar">
        <div class="user-card">
          <div class="user-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                 stroke-linecap="round" width="52" height="52">
              <circle cx="12" cy="8" r="3.6" />
              <path d="M4.5 20c0-4.2 3.4-7.2 7.5-7.2s7.5 3 7.5 7.2" />
            </svg>
          </div>
          <p class="user-name">{{ userStore.userName }}</p>
          <p class="user-email">{{ userStore.userEmail }}</p>
          <button class="logout-btn" type="button" @click="handleLogout">退出登录</button>
        </div>
      </aside>

      <!-- 右栏：标签导航 + 子路由出口 -->
      <main class="user-main">
        <nav class="user-tabs">
          <router-link to="/user/orders" class="tab-link">我的订单</router-link>
          <router-link to="/user/favorites" class="tab-link">我的收藏</router-link>
          <router-link to="/user/profile" class="tab-link">账户信息</router-link>
        </nav>

        <div class="tab-content">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const router = useRouter()

// 退出登录：清掉用户状态，回到登录页
const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.userLayout {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
}

.page-title {
  font-size: 26px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin: 16px 0 28px;
}

/* 左右两栏：左固定 260px，右占满剩余 */
.user-body {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.user-sidebar {
  width: 260px;
  flex: none;
}

.user-card {
  background: #fff;
  border: 1px solid #ebedf0;
  border-radius: 8px;
  padding: 32px 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.user-avatar {
  width: 88px;
  height: 88px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: #f2f3f5;
  color: #5a6b9e;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.user-email {
  font-size: 13px;
  color: #999;
  margin: 0 0 20px;
  word-break: break-all;
}

/* 浅灰描边按钮，和老师图二一致 */
.logout-btn {
  width: 100%;
  height: 36px;
  background: #f5f6f7;
  border: 1px solid #e6e8eb;
  border-radius: 4px;
  color: #555;
  font-size: 14px;
  cursor: pointer;
}

.logout-btn:hover {
  background: #eef0f2;
}

.user-main {
  flex: 1;
  min-width: 0;
}

/* 标签条：白底圆角卡片，选中的标签变成绿色块 */
.user-tabs {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  background: #fff;
  border: 1px solid #ebedf0;
  border-radius: 8px;
  margin-bottom: 16px;
}

.tab-link {
  padding: 8px 26px;
  border-radius: 4px;
  color: #333;
  text-decoration: none;
  font-size: 14px;
}

.tab-link.router-link-active {
  background: #4caf50;
  color: #fff;
}

/* 内容区：白底卡片，子页面渲染在这里 */
.tab-content {
  background: #fff;
  border: 1px solid #ebedf0;
  border-radius: 8px;
  padding: 20px 24px 28px;
  min-height: 420px;
}

@media (max-width: 768px) {
  .user-body {
    flex-direction: column;
  }

  .user-sidebar {
    width: 100%;
  }
}
</style>