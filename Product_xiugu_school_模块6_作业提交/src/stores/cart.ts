import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Product } from './products'

// localStorage 的存储键名，统一从这里取，避免字母拼错
const CART_STORAGE_KEY = 'ebook-store-cart'

// 从浏览器本地存储读回购物车，读不到或读坏了一律当空车
const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

// 购物车项类型——继承 Product 的所有字段并添加 quantity
// 购物车里的一条记录：商品全部字段 + 购买数量
export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {

  // ===== State（状态——用 ref 定义）=====
  // State —— 购物车商品列表
   const items = ref<CartItem[]>(loadCart())

  // 新增：购物车一有变化就写回 localStorage，刷新后数据还在
  watch(
    items,
    (val) => {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(val))
    },
    { deep: true }   // 深层监听：改 quantity 这种内部字段也能触发
  )

  // ===== Getters（计算属性——用 computed 定义）=====
  // Getter 1：购物车商品总件数
  const cartCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  // Getter 2：购物车商品总金额
  const cartTotal = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  // Getter 3：购物车是否为空
  const isEmpty = computed(() => items.value.length === 0)

  // Getter 4：优惠券
  const couponCode = ref('')

  // 可用优惠券列表（模拟数据）
  const availableCoupons = ref([
    { code: 'SAVE10', type: 'fixed', value: 10, minAmount: 50, description: '满50减10' },
    { code: 'SAVE20', type: 'percent', value: 0.2, minAmount: 100, description: '满100打8折' },
    { code: 'NEWUSER', type: 'fixed', value: 15, minAmount: 0, description: '新用户立减15' },
  ])

  // 优惠金额计算
  const discountAmount = computed(() => {
    const coupon = availableCoupons.value.find(c => c.code === couponCode.value)
    if (!coupon) return 0

    // 判断是否满足使用门槛
    if (cartTotal.value < coupon.minAmount) return 0

    // 根据优惠券类型计算金额
    if (coupon.type === 'fixed') {
      return coupon.value
    } else if (coupon.type === 'percent') {
      return cartTotal.value * coupon.value
    }
    return 0
  })

  // 应付总额（含优惠）
  const finalTotal = computed(() => {
    const total = cartTotal.value - discountAmount.value
    return total > 0 ? total : 0  // 确保不为负数
  })

  // 应用优惠券
  const applyCoupon = (code: string) => {
    const coupon = availableCoupons.value.find(c => c.code === code)
    if (coupon) {
      couponCode.value = code
      return true
    }
    return false
  }

  // 移除优惠券
  const removeCoupon = () => {
    couponCode.value = ''
  }


  // ===== Actions（方法——普通函数）=====
  // Action 1：添加商品到购物车
  const addToCart = (product: Product, quantity: number = 1) => {
    // 检查购物车中是否已经存在该商品
    const existing = items.value.find(item => item.id === product.id)
    if (existing) {
      // 已存在 → 累加数量
      existing.quantity += quantity
    } else {
      // 不存在 → 新增购物车项
      items.value.push({
         ...product,          // 展开商品的所有属性
         quantity             // 添加数量字段
        })
    }
  }

  // Action 2：从购物车中删除商品
  const removeFromCart = (productId: number) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)      // splice：从数组中删除指定位置的元素
    }
  }

  // Action 3：更新商品数量（直接设置值）
  const updateQuantity = (productId: number, quantity: number) => {
    const target = items.value.find(item => item.id === productId)
    if (!target) return
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      target.quantity = quantity
    }
  }

  // Action 4：增加一个商品数量
  const increaseQuantity = (productId: number) => {
    const target = items.value.find(item => item.id === productId)
    if (target) {
      target.quantity += 1
    }
  }

  // Action 5：减少一个商品数量（最小值为 1）
  const decreaseQuantity = (productId: number) => {
    const target = items.value.find(item => item.id === productId)
    if (target && target.quantity > 1) {
      target.quantity -= 1
    }
  }

  // Action 6：清空购物车
  const clearCart = () => {
    items.value = []
  }

  // ===== 必须 return 暴露给外部使用的内容 =====
  return {
    items,
    isEmpty,
    cartCount,
    cartTotal,
    couponCode,
    availableCoupons,
    discountAmount,
    finalTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    applyCoupon,
    removeCoupon
  }
})