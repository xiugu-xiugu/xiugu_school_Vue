<template>
  <!-- 只有一个"首页"时不显示，所以用 length > 1 判断 -->
  <nav class="breadcrumb" v-if="breadcrumbs.length > 1">
    <template v-for="(item, index) in breadcrumbs" :key="index">
      <!-- 中间的分隔符，第一项前面不加 -->
      <span v-if="index > 0" class="separator">></span>

      <!-- 最后一项是当前页面，不可点击 -->
      <span v-if="index === breadcrumbs.length - 1" class="current">
        {{ item.name }}
      </span>

      <!-- 前面的项可点击，点了跳转 -->
      <router-link v-else :to="item.path" class="link">
        {{ item.name }}
      </router-link>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 路由一变就重算，不需要额外 watch
const breadcrumbs = computed(() => {
  const items = route.matched
    .filter((r) => r.meta.breadcrumbName)   // 只保留配了名字的那几层
    .map((r) => ({
      name: r.meta.breadcrumbName as string,
      path: r.path
    }))

  // matched 里不含首页记录，手动补到第一位
  if (items[0]?.name !== '首页') {
    items.unshift({ name: '首页', path: '/' })
  }

  return items
})
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding-bottom: 16px;
  font-size: 14px;
}

.breadcrumb .link {
  color: #4caf50;
  text-decoration: none;
}

.breadcrumb .link:hover {
  color: #45a049;
  text-decoration: underline;
}

.breadcrumb .separator {
  color: #cccccc;
}

.breadcrumb .current {
  color: #666666;
}
</style>