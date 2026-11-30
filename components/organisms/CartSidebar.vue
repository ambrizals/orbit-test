<script setup lang="ts">
import type { CartEntry } from '~/types/product'

defineProps<{
  open: boolean
  items: CartEntry[]
  total: number
  isCheckingOut: boolean
}>()
const emit = defineEmits<{
  close: []
  'update-quantity': [productId: number, change: number]
  remove: [productId: number]
  checkout: []
}>()
const currency = new Intl.NumberFormat('zh-TW')
const forwardQuantityChange = (productId: number, change: number) => emit('update-quantity', productId, change)
</script>

<template>
  <Teleport to="body">
    <Transition name="cart">
      <div v-if="open" class="cart-overlay" @click.self="emit('close')">
        <aside class="cart-sidebar" role="dialog" aria-modal="true" aria-labelledby="cart-title" @click.stop>
          <div class="cart-panel-heading">
            <div>
              <p class="eyebrow">Your selection</p>
              <h2 id="cart-title">購物車</h2>
            </div>
            <button class="icon-button" type="button" aria-label="關閉購物車" @click="emit('close')">
              <Icon name="close" />
            </button>
          </div>

          <div class="cart-items">
            <div v-if="items.length === 0" class="cart-empty">
              <Icon name="box" :size="36" />
              <p>購物車目前是空的</p>
              <span>挑選幾件喜歡的好物吧。</span>
            </div>
            <CartItem
              v-for="item in items"
              :key="item.product.id"
              :item="item"
              @update-quantity="forwardQuantityChange"
              @remove="emit('remove', $event)"
            />
          </div>

          <footer class="cart-footer">
            <div class="cart-total">
              <span>商品總計</span>
              <strong>NT$ {{ currency.format(total) }}</strong>
            </div>
            <Button block :disabled="!items.length || isCheckingOut" @click="emit('checkout')">
              <span v-if="isCheckingOut" class="loading-indicator" aria-hidden="true" />
              <template v-else>前往結帳</template>
            </Button>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-enter-active,
.cart-leave-active { transition: opacity 220ms ease; }
.cart-enter-active .cart-sidebar,
.cart-leave-active .cart-sidebar { transition: transform 220ms ease; }
.cart-enter-from,
.cart-leave-to { opacity: 0; }
.cart-enter-from .cart-sidebar,
.cart-leave-to .cart-sidebar { transform: translateX(28px); }
.loading-indicator { border-color: rgb(255 255 255 / 35%); border-top-color: white; }
</style>
