<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  products: Product[]
  cartCount: number
  isLoading: boolean
  error: string | null
}>()
const searchQuery = defineModel<string>('searchQuery', { required: true })
const emit = defineEmits<{
  'toggle-cart': []
  'add-to-cart': [productId: number]
}>()
</script>

<template>
  <div class="page-shell">
    <Header :cart-count="cartCount" @toggle-cart="emit('toggle-cart')" />
    <main class="store-main">
      <section aria-label="商品列表">
        <div class="listing-intro">
          <label class="search-box">
            <Icon name="search" :size="19" />
            <span class="sr-only">搜尋商品</span>
            <input v-model="searchQuery" type="search" placeholder="搜尋商品或分類" autocomplete="off">
          </label>
        </div>

        <div v-if="isLoading" class="listing-state" role="status" aria-live="polite">
          <span class="loading-indicator" aria-hidden="true" />
          <p>正在為你準備精選商品…</p>
        </div>
        <div v-else-if="error" class="listing-state" role="alert">
          <Icon name="box" :size="30" />
          <p>{{ error }}</p>
        </div>
        <div v-else-if="products.length === 0" class="listing-state">
          <Icon name="search" :size="30" />
          <p>找不到符合條件的商品，試試其他關鍵字。</p>
        </div>
        <ProductGrid v-else :products="products" @add-to-cart="emit('add-to-cart', $event)" />
      </section>
    </main>
  </div>
</template>

<style scoped>
.search-box {
  margin-left: auto;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}
</style>
