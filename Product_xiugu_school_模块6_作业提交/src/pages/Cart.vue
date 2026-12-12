<template>
  <div class="cart">
    <h2 class="page-title">购物车</h2>

    <!-- 购物车有商品时 -->
    <div v-if="cartItems.length > 0" class="cart-container">
      <!-- 左侧：商品列表 -->
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <!-- 商品图片 -->
          <img :src="item.image" :alt="item.name" class="item-image" />
          <!-- 商品信息 -->
          <div class="item-details">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
          </div>
          <!-- 数量调节 -->
          <div class="item-quantity">
            <button @click="decreaseQuantity(item.id)" class="qty-btn">-</button>
            <input
              type="number"
              v-model.number="item.quantity"
              class="qty-input"
              min="1"
              @change="validateQuantity(item)"
            />
            <button @click="increaseQuantity(item.id)" class="qty-btn">+</button>
          </div>
          <!-- 金额小计 -->
          <div class="item-subtotal">
            ¥{{ (item.price * item.quantity).toFixed(2) }}
          </div>
          <!-- 删除按钮 -->
          <button @click="removeItem(item.id)" class="remove-btn">删除</button>
        </div>
      </div>

      <!-- 右侧：订单汇总 -->
      <aside class="cart-summary">
        <div class="summary-card">
          <h3>订单汇总</h3>
          <div class="summary-item">
            <span>商品总数:</span>
            <span>{{ cartStore.cartCount }}</span>
          </div>
          <div class="summary-item">
            <span>商品总价:</span>
            <span>¥{{ cartStore.cartTotal.toFixed(2) }}</span>
          </div>

          <!-- 优惠券 -->
          <div class="coupon-section">
            <div class="coupon-input-group">
              <input
                v-model="couponInput"
                type="text"
                placeholder="输入优惠码"
                class="coupon-input"
              />
              <button @click="handleApplyCoupon" class="coupon-btn">使用</button>
            </div>
            <p v-if="couponMessage" :class="couponMessageType">{{ couponMessage }}</p>
          </div>

          <!-- 有优惠才显示这一行 -->
          <div v-if="cartStore.discountAmount > 0" class="summary-item discount">
            <span>优惠:</span>
            <span class="discount-amount">-¥{{ cartStore.discountAmount.toFixed(2) }}</span>
          </div>

          <div class="summary-divider"></div>
          <div class="summary-total">
            <span>应付总额:</span>
            <span class="total-price">¥{{ cartStore.finalTotal.toFixed(2) }}</span>
          </div>
          <button class="checkout-btn" @click="goToCheckout">去结算</button>
          <router-link to="/" class="continue-shopping">继续购物</router-link>
        </div>
      </aside>
    </div>

    <!-- 购物车为空时 -->
    <div v-else class="empty-cart">
      <div class="empty-icon">🛒</div>
      <p class="empty-text">购物车为空</p>
      <router-link to="/" class="back-to-home">返回首页继续购物</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

// 直接用 cartStore.items 拿不到列表的后续变化，这里用 storeToRefs 取
const { items: cartItems } = storeToRefs(cartStore)

// 数量增加/减少——调用 Store 中的 Action
const increaseQuantity = (itemId: number) => {
  cartStore.increaseQuantity(itemId)
}

const decreaseQuantity = (itemId: number) => {
  cartStore.decreaseQuantity(itemId)
}

// 删除单个商品
const removeItem = (itemId: number) => {
  cartStore.removeFromCart(itemId)
}

// 跳转到结账页面
const goToCheckout = () => {
  router.push('/checkout')
}

// 校验输入框里手敲的数量：非数字、小于1 归 1，小数向下取整
const validateQuantity = (item: any) => {
  if (isNaN(item.quantity) || item.quantity < 1) {
    item.quantity = 1
  }
  if (!Number.isInteger(item.quantity)) {
    item.quantity = Math.floor(item.quantity)
  }
  cartStore.updateQuantity(item.id, item.quantity)
}

// 优惠券输入
const couponInput = ref('')
const couponMessage = ref('')
const couponMessageType = ref('success')

const handleApplyCoupon = () => {
  const code = couponInput.value.trim().toUpperCase()
  if (!code) {
    couponMessage.value = '请输入优惠码'
    couponMessageType.value = 'error'
    return
  }
  const success = cartStore.applyCoupon(code)
  if (success) {
    couponMessage.value = '优惠券已应用'
    couponMessageType.value = 'success'
  } else {
    couponMessage.value = '无效的优惠码'
    couponMessageType.value = 'error'
  }
}
</script>

<style scoped>
.cart {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.page-title {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 30px;
  color: #333;
}

/* Grid 双栏布局：左侧自适应，右侧固定 320px */
.cart-container {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 30px;
}

/* 购物车商品列表 */
.cart-items {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

/* 单个购物车商品行：五列 */
.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr 150px 120px 60px;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
  transition: background-color 0.3s ease;
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item:hover {
  background-color: #f9f9f9;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.item-price {
  font-size: 14px;
  color: #999;
  margin: 0;
}

/* 数量调节 */
.item-quantity {
  display: flex;
  align-items: center;
  gap: 8px;
}

  .qty-btn {
  box-sizing: border-box;      /* 宽高含边框和内边距，按钮才真是 30×30 */
  width: 30px;
  height: 30px;
  padding: 0;                  /* 清掉全局 button 塞进来的 padding */
  display: flex;               /* 让 + - 两个字横竖都居中 */
  align-items: center;
  justify-content: center;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}

/* 全局有 button:hover 上浮效果，数量按钮不需要，取消掉免得点的时候乱跳 */
.qty-btn:hover {
  border-color: #4caf50;
  color: #4caf50;
  transform: none;
  box-shadow: none;
}

.qty-btn:hover {
  border-color: #4caf50;
  color: #4caf50;
}

.qty-input {
  box-sizing: border-box;
  width: 50px;
  height: 30px;
  text-align: center;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
}

.item-subtotal {
  font-size: 16px;
  font-weight: 600;
  color: #ff6b6b;
}

.remove-btn {
  padding: 6px 10px;
  background-color: white;
  color: #999;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.remove-btn:hover {
  color: #ff6b6b;
  border-color: #ff6b6b;
}

/* 汇总卡片：position: sticky 让它跟着视口固定在顶部 */
.cart-summary {
  height: fit-content;
  position: sticky;
  top: 100px;
}

.summary-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.summary-card h3 {
  font-size: 18px;
  margin: 0 0 20px;
  color: #333;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  color: #666;
  margin-bottom: 15px;
}

.summary-divider {
  height: 1px;
  background-color: #e0e0e0;
  margin: 15px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  color: #333;
  margin-bottom: 20px;
}

.total-price {
  font-size: 24px;
  font-weight: 700;
  color: #ff6b6b;
}

/* 优惠券输入区 */
.coupon-section {
  margin-bottom: 15px;
}

.coupon-input-group {
  display: flex;
  gap: 8px;
}

.coupon-input {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 14px;
}

.coupon-btn {
  padding: 8px 14px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.coupon-btn:hover {
  background-color: #45a049;
}

.success {
  color: #4caf50;
  font-size: 13px;
  margin: 8px 0 0;
}

.error {
  color: #f44336;
  font-size: 13px;
  margin: 8px 0 0;
}

.discount {
  color: #4caf50;
}

.discount-amount {
  color: #4caf50;
}

.checkout-btn {
  width: 100%;
  padding: 12px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 12px;
}

.checkout-btn:hover {
  background-color: #45a049;
}

.continue-shopping {
  display: block;
  text-align: center;
  font-size: 14px;
  color: #4caf50;
  text-decoration: none;
}

.continue-shopping:hover {
  color: #45a049;
}

/* 空购物车状态 */
.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}

.back-to-home {
  display: inline-block;
  padding: 10px 24px;
  background-color: #4caf50;
  color: white;
  border-radius: 4px;
  text-decoration: none;
}

.back-to-home:hover {
  background-color: #45a049;
}

/* 移动端适配：单栏布局 */
@media (max-width: 768px) {
  .cart-container {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 60px 1fr;
  }

  .cart-summary {
    position: relative;
    top: 0;
  }
}
</style>