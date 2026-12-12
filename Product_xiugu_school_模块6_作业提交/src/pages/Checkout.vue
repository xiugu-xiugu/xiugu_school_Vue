<template>
  <div class="checkout">
    <h2 class="page-title">订单结算</h2>

    <!-- 购物车有商品时 -->
    <div v-if="cartStore.items.length > 0" class="checkout-container">

      <!-- ===== 左栏：收货信息 / 配送方式 / 支付方式 ===== -->
      <div class="checkout-left">

        <!-- 1. 收货信息 -->
        <section class="card">
          <h3 class="card-title">收货信息</h3>

          <div class="form-row">
            <label class="form-label" for="receiverName">收货人姓名 *</label>
            <input id="receiverName" v-model="orderForm.name" type="text" class="form-input" placeholder="请输入收货人姓名" />
          </div>

          <div class="form-row">
            <label class="form-label" for="receiverPhone">手机号码 *</label>
            <input id="receiverPhone" v-model="orderForm.phone" type="tel" class="form-input" placeholder="请输入手机号码" />
          </div>

          <div class="form-row">
            <label class="form-label" for="receiverCity">所在城市 *</label>
            <input id="receiverCity" v-model="orderForm.city" type="text" class="form-input" placeholder="请输入所在城市" />
          </div>

          <div class="form-row">
            <label class="form-label" for="receiverAddress">详细地址 *</label>
            <input id="receiverAddress" v-model="orderForm.address" type="text" class="form-input" placeholder="请输入详细收货地址" />
          </div>
        </section>

        <!-- 2. 配送方式：两个方块，选中哪个 shippingFee 就跟着变 -->
        <section class="card">
          <h3 class="card-title">配送方式</h3>

          <label class="option-row" :class="{ active: orderForm.delivery === 'standard' }">
            <input v-model="orderForm.delivery" type="radio" value="standard" class="option-radio" />
            <span>标准配送（免费，3-5天）</span>
          </label>

          <label class="option-row" :class="{ active: orderForm.delivery === 'express' }">
            <input v-model="orderForm.delivery" type="radio" value="express" class="option-radio" />
            <span>快速配送（¥10，次日达）</span>
          </label>
        </section>

        <!-- 3. 支付方式：只影响提交时的提示文字，不影响金额 -->
        <section class="card">
          <h3 class="card-title">支付方式</h3>

          <label class="option-row" :class="{ active: orderForm.payment === 'alipay' }">
            <input v-model="orderForm.payment" type="radio" value="alipay" class="option-radio" />
            <span>支付宝</span>
          </label>

          <label class="option-row" :class="{ active: orderForm.payment === 'wechat' }">
            <input v-model="orderForm.payment" type="radio" value="wechat" class="option-radio" />
            <span>微信支付</span>
          </label>

          <label class="option-row" :class="{ active: orderForm.payment === 'cod' }">
            <input v-model="orderForm.payment" type="radio" value="cod" class="option-radio" />
            <span>货到付款</span>
          </label>
        </section>
      </div>

      <!-- ===== 右栏：订单明细 ===== -->
      <aside class="checkout-summary">
        <div class="card summary-card">
          <h3 class="card-title">订单明细</h3>

          <!-- 商品行：名称 ×数量 在左，小计在右 -->
          <div v-for="item in cartStore.items" :key="item.id" class="summary-product">
            <span class="product-name">{{ item.name }} ×{{ item.quantity }}</span>
            <span class="product-subtotal">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>

          <div class="summary-divider"></div>

          <div class="summary-item">
            <span>商品总价</span>
            <span>¥{{ cartStore.cartTotal.toFixed(2) }}</span>
          </div>

          <!-- 没应用优惠券时 discountAmount 是 0，这一行自动隐藏 -->
          <div v-if="cartStore.discountAmount > 0" class="summary-item discount">
            <span>优惠券优惠</span>
            <span>-¥{{ cartStore.discountAmount.toFixed(2) }}</span>
          </div>

          <div class="summary-item">
            <span>配送费</span>
            <span>{{ shippingFee > 0 ? '¥' + shippingFee.toFixed(2) : '免费' }}</span>
          </div>

          <div class="summary-divider"></div>

          <div class="summary-total">
            <span>应付总额</span>
            <span class="total-price">¥{{ totalAmount.toFixed(2) }}</span>
          </div>

          <!-- 提交订单按钮，点了走假付款流程 -->
          <button class="submit-btn" type="button" @click="handleSubmit">提交订单</button>

          <router-link to="/cart" class="back-link">← 返回购物车</router-link>
        </div>
      </aside>
    </div>

    <!-- 购物车为空时 -->
    <div v-else class="empty-checkout">
      <p class="empty-text">购物车为空，先去挑几本书</p>
      <router-link to="/" class="back-to-home">返回首页</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { useRouter } from 'vue-router'
import { useOrderStore } from '../stores/orders'
import { useUserStore } from '../stores/user'

const cartStore = useCartStore()
const router = useRouter()
const orderStore = useOrderStore()
const userStore = useUserStore()

// 修改：表单从 1 项扩到 6 项，收货信息默认为空让用户自己填
const orderForm = ref({
  name: '',
  phone: '',
  city: '',
  address: '',
  delivery: 'standard',
  payment: 'alipay'
})

// 支付方式英文值 → 中文，只用于提交时的提示
const PAYMENT_TEXT: Record<string, string> = {
  alipay: '支付宝',
  wechat: '微信支付',
  cod: '货到付款'
}
const paymentText = computed(() => PAYMENT_TEXT[orderForm.value.payment] || '')

// 配送费：标准配送免费，快速配送 10 元
const shippingFee = computed(() => {
  return orderForm.value.delivery === 'express' ? 10 : 0
})

// 应付总额 = 商品总价 - 优惠 + 配送费
const totalAmount = computed(() => {
  return cartStore.cartTotal - cartStore.discountAmount + shippingFee.value
})

// 假付款：先校验 → 确认 → 生成订单 → 清空购物车 → 跳到我的订单
const handleSubmit = () => {
  // 购物车空了就不让付款
  if (cartStore.items.length === 0) return

  // 新增：四个必填项任一为空就提示，不往下走
  const { name, phone, city, address } = orderForm.value
  if (!name || !phone || !city || !address) {
    window.alert('请先填写完整的收货信息')
    return
  }

  // 用浏览器确认框假装支付，点取消就什么都不做
  const ok = window.confirm(`确认使用${paymentText.value}支付 ¥${totalAmount.value.toFixed(2)} 吗？`)
  if (!ok) return

  // 修改：优先用表单里填的「城市 + 详细地址」
  const fullAddress = `${city} ${address}`

  // 生成订单，只取订单需要的四个字段
  const order = orderStore.createOrder(
    cartStore.items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    })),
    totalAmount.value,
    fullAddress || userStore.user?.address || '北京市朝阳区'
  )

  // 订单先生成成功，再清空购物车，顺序不能反
  cartStore.clearCart()

  window.alert(`支付成功！订单号：${order.id}`)
  router.push('/user/orders')
}
</script>

<style scoped>
.checkout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  text-align: center;
  margin: 20px 0 30px;
}

/* 左右两栏：左自适应，右固定 400px */
.checkout-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
  align-items: start;
}

.checkout-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 白底卡片，三块表单和明细共用 */
.card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  padding: 24px 28px;
  box-sizing: border-box;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin: 0 0 20px;
}

.form-row {
  margin-bottom: 16px;
}

/* 标签居中放在输入框上方 */
.form-label {
  display: block;
  text-align: center;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  box-sizing: border-box;
  outline: none;
}

.form-input::placeholder {
  color: #bbb;
}

.form-input:focus {
  border-color: #4caf50;
}

/* 每个选项一个带边框的方块，整块可点 */
.option-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.option-row:last-child {
  margin-bottom: 0;
}

/* 选中的方块描绿边 */
.option-row.active {
  border-color: #4caf50;
}

.option-radio {
  width: 16px;
  height: 16px;
  flex: none;
  accent-color: #4caf50;
  cursor: pointer;
}

/* 右栏滚动时跟着走 */
.checkout-summary {
  position: sticky;
  top: 100px;
}

.summary-product {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;
}

/* 商品名太长就换行，不把金额挤出去 */
.product-name {
  flex: 1;
  min-width: 0;
}

.product-subtotal {
  flex: none;
}

.summary-divider {
  height: 1px;
  background: #eee;
  margin: 16px 0;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.summary-item.discount {
  color: #4caf50;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* 应付总额：红色大字 */
.total-price {
  font-size: 26px;
  font-weight: 700;
  color: #e1251b;
}

.submit-btn {
  width: 100%;
  height: 44px;
  margin-top: 20px;
  border: none;
  border-radius: 4px;
  background: #4caf50;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}

.submit-btn:hover {
  background: #45a049;
}

.back-link {
  display: block;
  text-align: center;
  margin-top: 14px;
  font-size: 14px;
  color: #666;
  text-decoration: none;
}

.back-link:hover {
  color: #4caf50;
}

.empty-checkout {
  text-align: center;
  padding: 60px 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.empty-text {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}

.back-to-home {
  display: inline-block;
  padding: 10px 24px;
  background: #4caf50;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
}

.back-to-home:hover {
  background: #45a049;
}

@media (max-width: 900px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }

  .checkout-summary {
    position: static;
  }
}
</style>