<template>
  <div class="orderDetail">
    <h2 class="page-title">订单详情</h2>

    <!-- 订单找不到时（手改网址、或这单已被取消） -->
    <div v-if="!order" class="detail-empty">
      <p>订单不存在或已被取消</p>
      <router-link to="/user/orders" class="back-btn">返回我的订单</router-link>
    </div>

    <template v-else>
      <!-- 订单基本信息 -->
      <section class="card">
        <div class="card-head">
          <span class="order-id">订单号：{{ order.id }}</span>
          <span class="status-tag" :class="'status-' + order.status">{{ statusText(order.status) }}</span>
        </div>

        <p class="line"><span class="label">下单时间</span><span>{{ order.date }}</span></p>
        <p class="line"><span class="label">收货地址</span><span>{{ order.shippingAddress }}</span></p>

        <!-- 物流单号可能没有，没有就显示提示 -->
        <p class="line">
          <span class="label">物流单号</span>
          <span v-if="order.trackingNumber">{{ order.trackingNumber }}</span>
          <span v-else class="muted">暂无（未发货）</span>
        </p>
      </section>

      <!-- 商品清单：这一单买了什么 -->
      <section class="card">
        <h3 class="card-title">商品清单</h3>

        <div v-for="item in order.items" :key="item.id" class="item-row">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-price">¥{{ item.price.toFixed(2) }} × {{ item.quantity }}</span>
          <span class="item-subtotal">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
        </div>
      </section>

      <!-- 金额汇总 -->
      <section class="card">
        <div class="summary-line">
          <span>商品合计</span>
          <span>¥{{ goodsTotal.toFixed(2) }}</span>
        </div>

        <!-- 选了快速配送才有运费，差额来自订单金额与商品合计的差 -->
        <div v-if="shippingFee > 0.005" class="summary-line">
          <span>配送费</span>
          <span>¥{{ shippingFee.toFixed(2) }}</span>
        </div>

        <div class="summary-total">
          <span>实付金额</span>
          <span class="amount">¥{{ order.amount.toFixed(2) }}</span>
        </div>
      </section>

      <router-link to="/user/orders" class="back-btn">← 返回我的订单</router-link>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore, type Order } from '../../stores/orders'

const route = useRoute()
const orderStore = useOrderStore()

// 从网址里取出订单号，再用 store 里现成的 orderById 查这一单
const order = computed(() => orderStore.orderById(String(route.params.id)))

// 英文状态码 → 中文文字
const statusText = (status: Order['status']) => {
  const map: Record<Order['status'], string> = {
    pending: '待支付',
    processing: '待发货',
    shipped: '已发货',
    delivered: '已签收'
  }
  return map[status] || status
}

// 商品合计：每行 单价 × 数量 再相加
const goodsTotal = computed(() => {
  if (!order.value) return 0
  return order.value.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

// 配送费 = 实付金额 - 商品合计，负数一律当 0
const shippingFee = computed(() => {
  if (!order.value) return 0
  return Math.max(order.value.amount - goodsTotal.value, 0)
})
</script>

<style scoped>
.orderDetail {
  padding: 8px 4px 4px;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px;
}

/* 每块信息一张卡片，风格和我的订单页保持一致 */
.card {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 12px;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid #f5f5f5;
}

.order-id {
  font-size: 14px;
  font-weight: 700;
  color: #333;
}

/* 圆角小标签，底色由下面四个状态类决定 */
.status-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 18px;
  color: #fff;
  flex: none;
}

.status-pending    { background: #faad14; }   /* 待支付 · 黄 */
.status-processing { background: #1677ff; }   /* 待发货 · 蓝 */
.status-shipped    { background: #52c41a; }   /* 已发货 · 绿 */
.status-delivered  { background: #00a870; }   /* 已签收 · 绿 */

/* 一行信息：左侧固定宽度标签，右侧内容 */
.line {
  display: flex;
  gap: 16px;
  margin: 0 0 10px;
  font-size: 13px;
  color: #333;
  line-height: 20px;
}

.line:last-child {
  margin-bottom: 0;
}

.label {
  flex: none;
  width: 72px;
  color: #999;
}

.muted {
  color: #bbb;
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px;
}

/* 一件商品一行：名称撑开，单价和金额靠右 */
.item-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px dashed #f0f0f0;
  font-size: 13px;
}

.item-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.item-name {
  flex: 1;
  min-width: 0;
  color: #333;
}

.item-price {
  flex: none;
  color: #999;
}

.item-subtotal {
  flex: none;
  width: 84px;
  text-align: right;
  font-weight: 600;
  color: #333;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.amount {
  font-size: 20px;
  font-weight: 700;
  color: #e1251b;
}

.back-btn {
  display: inline-block;
  margin-top: 4px;
  padding: 8px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #fff;
  color: #666;
  font-size: 13px;
  text-decoration: none;
}

.back-btn:hover {
  color: #00a870;
  border-color: #00a870;
}

.detail-empty {
  padding: 40px 0;
  text-align: center;
  font-size: 14px;
  color: #999;
}

.detail-empty p {
  margin: 0 0 4px;
}
</style>