<template>
  <div class="login-page">
    <h2 class="title">登录</h2>

    <div class="form">
      <label class="row">
        <span class="label">账号</span>
        <input v-model="username" class="input" type="text" placeholder="请输入账号" />
      </label>

      <label class="row">
        <span class="label">密码</span>
        <input v-model="password" class="input" type="password" placeholder="请输入密码" @keyup.enter="handleLogin" />
      </label>

      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

      <button class="btn" @click="handleLogin">登录</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')    // 用户输入的账号
const password = ref('')    // 用户输入的密码
const errorMsg = ref('')    // 登录失败时的红字提示

const handleLogin = () => {
  errorMsg.value = ''

  // 有空项就直接提示，不去调 store
  if (!username.value.trim() || !password.value.trim()) {
    errorMsg.value = '账号和密码都要填'
    return
  }

  // store 里的 login 已经写好了校验和存储，这里只管调用
  if (userStore.login(username.value, password.value)) {
    router.push('/')    // 登录成功回首页
  } else {
    errorMsg.value = '账号或密码错误'
  }
}
</script>

<style scoped>
.login-page {
  max-width: 420px;
  margin: 60px auto;
  padding: 32px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
}

.title {
  margin: 0 0 24px;
  text-align: center;
  font-size: 20px;
}

.row {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.label {
  width: 56px;
  font-size: 14px;
  color: #333;
}

.input {
  flex: 1;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #dcdcdc;
  border-radius: 4px;
  font-size: 14px;
}

.error {
  margin: 0 0 12px;
  font-size: 13px;
  color: #e4393c;
}

.btn {
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 4px;
  background: #e4393c;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

.btn:hover {
  background: #c81623;
}
</style>