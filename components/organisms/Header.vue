<script setup lang="ts">
defineProps<{ cartCount: number }>()
const emit = defineEmits<{ 'toggle-cart': [] }>()
</script>

<template>
  <header class="site-header">
    <a class="brand-lockup" href="/" aria-label="精品商店首頁">
      <span class="brand-mark"><Icon name="spark" :size="22" /></span>
      <span class="brand-name">精品商店</span>
    </a>
    <button class="cart-trigger" type="button" aria-label="開啟購物車" @click="emit('toggle-cart')">
      <Icon name="cart" :size="19" />
      <span>購物車</span>
      <Badge :value="cartCount" />
    </button>
  </header>
</template>
