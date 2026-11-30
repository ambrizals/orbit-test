<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ products: Product[] }>()
const emit = defineEmits<{ 'add-to-cart': [productId: number] }>()
</script>

<template>
  <div class="product-grid">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add-to-cart="emit('add-to-cart', $event)"
    />
  </div>
</template>
