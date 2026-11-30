<script setup lang="ts">
import type { CartEntry } from '~/types/product'

defineProps<{ item: CartEntry }>()
const emit = defineEmits<{
  'update-quantity': [productId: number, change: number]
  remove: [productId: number]
}>()
const currency = new Intl.NumberFormat('zh-TW')
</script>

<template>
  <article class="cart-line-item">
    <Image class="cart-line-item__image" :src="item.product.image" :alt="item.product.name" :label="item.product.name" />
    <div class="cart-line-item__details">
      <h3>{{ item.product.name }}</h3>
      <p class="cart-line-item__price">NT$ {{ currency.format(item.product.price) }}</p>
      <QuantityControls
        :quantity="item.quantity"
        :label="item.product.name"
        @change="emit('update-quantity', item.product.id, $event)"
      />
    </div>
    <button class="cart-line-item__remove" type="button" :aria-label="`移除${item.product.name}`" @click="emit('remove', item.product.id)">
      <Icon name="trash" :size="17" />
    </button>
  </article>
</template>
