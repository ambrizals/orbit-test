<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ product: Product }>()
const emit = defineEmits<{ 'add-to-cart': [productId: number] }>()
const currency = new Intl.NumberFormat('zh-TW')
</script>

<template>
  <article class="product-card">
    <Image :src="product.image" :alt="product.name" :label="product.name" />
    <p class="product-category">{{ product.category }}</p>
    <h3 class="product-name">{{ product.name }}</h3>
    <div class="product-card__bottom">
      <span class="product-price">NT$ {{ currency.format(product.price) }}</span>
      <Button variant="secondary" @click="emit('add-to-cart', product.id)">
        <Icon name="plus" :size="16" />加入購物車
      </Button>
    </div>
  </article>
</template>
