<template>
  <div class="userOrder">
    <h2 class="page-title">我的订单</h2>   <!-- 页面标题，和老师屏幕一致 -->

    <!-- ❌ 注释掉（占位文字；老师原码：<p>用户订单</p>） -->

    <!-- ✅ 新增：有订单就循环出卡片，没订单显示空态 -->
    <div v-if="orderStore.orders.length" class="order-list">
      <div class="order-card" v-for="order in orderStore.orders" :key="order.id">

        <!-- 左：订单号 + 彩色状态标签 -->
        <div class="order-left">
          <p class="order-id">{{ order.id }}</p>
          <span class="status-tag" :class="'status-' + order.status">{{ statusText(order.status) }}</span>
        </div>

        <!-- 中：灰色时间 + 红色金额 -->
        <div class="order-mid">
          <p class="order-date">{{ order.date }}</p>
          <p class="order-amount">¥{{ order.amount.toFixed(2) }}</p>
        </div>

        <!-- 右：绿色查看详情按钮 -->
        <button class="detail-btn" type="button" @click="handleDetail(order.id)">查看详情</button>
      </div>
    </div>

    <p v-else class="order-empty">暂无订单记录</p>
  </div>
</template>

<script setup lang="ts">
import { useOrderStore, type Order } from '../../stores/orders'   // 订单数据和订单类型都从这里取
import { useRouter } from 'vue-router'   // 新增：点按钮要跳页面

const orderStore = useOrderStore()

const router = useRouter()   // 新增

// 英文状态码 → 页面上的中文文字
const statusText = (status: Order['status']) => {
  const map: Record<Order['status'], string> = {
    pending: '待支付',
    processing: '待发货',
    shipped: '已发货',
    delivered: '已签收'
  }
  return map[status] || status
}

// 从弹提示改成跳到订单详情页
const handleDetail = (orderId: string) => {
  router.push(`/user/orders/${orderId}`)
}
</script>

<style scoped>
.userOrder {
  padding: 8px 4px 4px;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px;
}

/* 卡片竖向排列，卡与卡之间留缝 */
.order-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 一张卡：左中右三栏 */
.order-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
}

/* 左栏：订单号在上、标签在下 */
.order-left {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.order-id {
  margin: 0;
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
}

.status-pending    { background: #faad14; }   /* 待支付 · 黄 */
.status-processing { background: #1677ff; }   /* 待发货 · 蓝 */
.status-shipped    { background: #52c41a; }   /* 已发货 · 绿 */
.status-delivered  { background: #00a870; }   /* 已签收 · 绿 */

/* 中栏：占满剩余宽度，太长就省略 */
.order-mid {
  flex: 1;
  min-width: 0;
}

.order-date {
  margin: 0 0 6px;
  font-size: 13px;
  color: #999;
}

.order-amount {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #e1251b;
}

/* 右栏：绿色按钮 */
.detail-btn {
  flex: none;
  height: 32px;
  padding: 0 16px;
  border: none;
  border-radius: 6px;
  background: #00a870;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
}

.detail-btn:hover {
  background: #008f5f;
}

/* 空态文字 */
.order-empty {
  padding: 40px 0;
  text-align: center;
  font-size: 14px;
  color: #999;
  margin: 0;
}
</style>