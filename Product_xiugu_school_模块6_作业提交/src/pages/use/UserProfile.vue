<template>
  <div class="userProfile">
    <h2 class="page-title">个人信息</h2>   <!-- 页面标题 -->

    <!-- ❌ 注释掉（占位文字，本步换成真实资料；老师原码：<p>用户个人信息</p>） -->

    <!-- ✅ 新增：头像 + 昵称 + 邮箱 -->
    <div class="profile-head">
      <div class="user-avatar" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
             stroke-linecap="round" width="40" height="40">
          <circle cx="12" cy="8" r="3.6" />
          <path d="M4.5 20c0-4.2 3.4-7.2 7.5-7.2s7.5 3 7.5 7.2" />
        </svg>
      </div>
      <div class="profile-id">
        <p class="profile-name">{{ userStore.userName }}</p>
        <p class="profile-email">{{ userStore.userEmail }}</p>
      </div>
    </div>

    <!-- ✅ 新增：姓名 / 邮箱 / 电话 / 地址，一行一条 -->
    <ul class="info-list">
      <li class="info-row"><span class="info-label">姓名</span><span class="info-value">{{ userStore.userName }}</span></li>
      <li class="info-row"><span class="info-label">邮箱</span><span class="info-value">{{ userStore.userEmail }}</span></li>
      <li class="info-row"><span class="info-label">电话</span><span class="info-value">{{ userPhone }}</span></li>
      <li class="info-row"><span class="info-label">地址</span><span class="info-value">{{ userAddress }}</span></li>
    </ul>

    <!-- ✅ 新增：底部编辑按钮 -->
    <button class="edit-btn" type="button" @click="handleEdit">编辑个人信息</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '../../stores/user'   // 引入用户状态，取昵称/邮箱/电话/地址

const userStore = useUserStore()

// store 只给了 userName / userEmail 的 getter，电话和地址在这里单独算
const userPhone = computed(() => userStore.user?.phone || '未填写')
const userAddress = computed(() => userStore.user?.address || '未填写')

// 编辑按钮先占位，本模块不做编辑表单
const handleEdit = () => {
  alert('编辑功能将在后续模块实现')
}
</script>

<style scoped>
.userProfile {
  padding: 8px 4px 4px;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px;
}

/* 头像和昵称横向一排 */
.profile-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

/* 76px 浅灰圆底，人像用灰色 */
.user-avatar {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #f2f3f5;
  color: #b8bcc4;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.profile-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 6px;
}

.profile-email {
  font-size: 13px;
  color: #999;
  margin: 0;
}

/* 资料明细：标签靠左、值靠右对齐 */
.info-list {
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
  border-top: 1px solid #f0f0f0;
}

.info-row {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.info-label {
  width: 88px;
  color: #999;
  flex: none;
}

.info-value {
  color: #333;
  word-break: break-all;
}

/* 绿色主按钮 */
.edit-btn {
  display: block;
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  background: #00a870;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

.edit-btn:hover {
  background: #008f5f;
}
</style>