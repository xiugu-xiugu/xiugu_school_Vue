import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: number
  name: string
  email: string
  phone: string
  address: string
}

export const useUserStore = defineStore('user', () => {
  // State
  // localStorage 里存用户信息的 key，改了名字旧数据就读不回来
  const STORAGE_KEY = 'user_info'

  // 启动时先读 localStorage，有用户就直接算已登录（刷新不丢的关键）
  const savedUser: User | null = (() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  })()
  const isLoggedIn = ref(savedUser !== null)
  const user = ref<User | null>(savedUser)

  // Getters
  const userName = computed(() => {
    return user.value?.name || '游客'
  })

  const userEmail = computed(() => {
    return user.value?.email || ''
  })

  const isAuthenticated = computed(() => {
    return isLoggedIn.value && user.value !== null
  })

  // Actions
  // 把当前登录信息写进 localStorage，退出时清掉
  const persist = () => {
    if (user.value) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const login = (username: string, password: string) => {
    // 简单的模拟登录逻辑
    if (username.trim() && password.trim()) {
      isLoggedIn.value = true
      user.value = {
        id: 1,
        name: username,
        email: `${username}@example.com`,
        phone: '13800138000',
        address: '北京市朝阳区'
      }
      persist()   // 登录成功立刻存起来
      return true
    }
    return false
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
    persist()   // 清掉 localStorage 里的人
  }

  const register = (username: string, email: string, password: string) => {
    if (username.trim() && email.trim() && password.trim()) {
      isLoggedIn.value = true
      user.value = {
        id: 2,
        name: username,
        email,
        phone: '',
        address: ''
      }
      persist()   // 注册完直接是登录状态，也存起来
      return true
    }
    return false
  }

  const updateProfile = (updates: Partial<User>) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      persist()   // 改了资料也要存，不然刷新就还原了
    }
  }

  return {
    isLoggedIn,
    user,
    userName,
    userEmail,
    isAuthenticated,
    login,
    logout,
    register,
    updateProfile
  }
})
