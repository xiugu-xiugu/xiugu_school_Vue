<template>
  <div class="product-detail">
    <!-- 返回商品列表 -->
    <router-link to="/" class="back-link">← 返回商品列表</router-link>

    <!-- 商品存在时显示详情 -->
    <div v-if="product" class="detail-container">
      <div class="product-image">
        <img :src="product.image" :alt="product.name" />
      </div>

      <div class="product-info">
        <h1 class="product-name">{{ product.name }}</h1>

        <!-- 评分：5 个星星，前 rating 个点亮 -->
        <div class="product-rating">
          <div class="stars">
            <span
              v-for="i in 5"
              :key="i"
              class="star"
              :class="{ filled: i <= product.rating }"
            >★</span>
          </div>
          <span class="rating-text">({{ product.reviews }}条评价)</span>
        </div>

        <p class="product-description">{{ product.description }}</p>

        <!-- 销量和库存 -->
        <div class="product-meta">
          <div class="meta-item">
            <span class="label">销量:</span>
            <span class="value">{{ product.sales }}</span>
          </div>
          <div class="meta-item">
            <span class="label">库存:</span>
            <span class="value" :class="{ unavailable: !product.isAvailable }">
              {{ product.isAvailable ? `${product.stock}件` : '缺货' }}
            </span>
          </div>
        </div>

        <!-- 价格 -->
        <div class="price-section">
          <span class="price">¥{{ product.price.toFixed(2) }}</span>
        </div>

        <!-- 操作按钮 -->
        <div class="action-buttons">
          <button
            class="add-to-cart-btn"
            :disabled="!product.isAvailable"
            @click="addToCart"
          >
            {{ product.isAvailable ? '加入购物车' : '暂不可购买' }}
          </button>
          <button class="favorite-btn" @click="toggleFavorite">
            <span :class="{ favorited: isFavorite(product.id) }">❤</span>
            {{ isFavorite(product.id) ? '已收藏' : '收藏' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 商品不存在时的提示 -->
    <div v-else class="no-product">
      商品不存在
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

// 当前商品数据，挂在页面上后才有值
const product = ref<any>(null)

onMounted(() => {
  // 从 URL 拿 id，例如 /product/2 → '2'，再转成数字
  const productId = parseInt(route.params.id as string)
  // 用 id 去 store 里查这件商品，查不到就是 undefined
  product.value = productStore.productById(productId)
})

// 新增：同一条路由只换 id 时组件会被复用，onMounted 不会再执行
// 这里补一次查询，避免从 /product/2 跳到 /product/1 后页面还停在商品 2
onBeforeRouteUpdate((to) => {
  product.value = productStore.productById(parseInt(to.params.id as string))
})

// 加入购物车
const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value, 1)
  }
}

// 切换收藏
const toggleFavorite = () => {
  if (product.value) {
    favoritesStore.toggleFavorite(product.value)
  }
}

// 查询是否已收藏，供模板调用
const isFavorite = (productId: number) => {
  return favoritesStore.isFavorited(productId)
}
</script>

<style scoped>
.product-detail {
  max-width: 1280px;
  margin: 0 auto;
  padding: 20px 20px 40px;
  text-align: left;
}

.back-link {
  display: inline-block;
  margin-bottom: 20px;
  color: #4caf50;
  text-decoration: none;
  font-size: 15px;
}

.back-link:hover {
  color: #45a049;
}

.detail-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: #ffffff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-image img {
  width: 100%;
  display: block;
  border-radius: 8px;
}

.product-name {
  font-size: 24px;
  margin: 0 0 12px;
  color: #333;
}

.product-rating {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.stars {
  display: flex;
}

.star {
  color: #e0e0e0;
  font-size: 18px;
}

.star.filled {
  color: #ffc107;
}

.rating-text {
  font-size: 13px;
  color: #999;
  margin-left: 8px;
}

.product-description {
  color: #666;
  line-height: 1.8;
  font-size: 15px;
  margin-bottom: 20px;
}

.product-meta {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

.meta-item .label {
  color: #999;
}

.meta-item .value {
  margin-left: 6px;
  color: #333;
}

.meta-item .value.unavailable {
  color: #f44336;
}

.price-section {
  margin-bottom: 25px;
}

.price {
  font-size: 28px;
  font-weight: 700;
  color: #ff6b6b;
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.add-to-cart-btn {
  flex: 1;
  padding: 14px;
  background-color: #4caf50;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.add-to-cart-btn:hover:not(:disabled) {
  background-color: #45a049;
}

.add-to-cart-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.favorite-btn {
  padding: 14px 20px;
  background-color: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  color: #666;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}

.favorite-btn .favorited {
  color: #f44336;
}

.no-product {
  text-align: center;
  padding: 80px 20px;
  font-size: 18px;
  color: #999;
  background: #ffffff;
  border-radius: 8px;
}

/* 小屏：两栏改成一栏上下排 */
@media (max-width: 768px) {
  .detail-container {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
  }
}
</style>