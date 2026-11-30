<script setup lang="ts">
import { computed, ref } from 'vue'
import type { CartEntry } from '~/types/product'

const props = defineProps<{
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
type PendingAction = { type: 'checkout' } | { type: 'remove'; productId: number; productName: string }
const pendingAction = ref<PendingAction | null>(null)

const confirmationTitle = computed(() => pendingAction.value?.type === 'checkout' ? '確認結帳' : '移除商品')
const confirmationMessage = computed(() => {
  if (pendingAction.value?.type === 'checkout') {
    return `確定要結帳 NT$ ${currency.format(props.total)} 嗎？確認後購物車將會清空。`
  }
  if (pendingAction.value?.type === 'remove') {
    return `確定要將「${pendingAction.value.productName}」從購物車移除嗎？`
  }
  return ''
})

function requestRemove(productId: number) {
  const item = props.items.find((entry) => entry.product.id === productId)
  if (item) pendingAction.value = { type: 'remove', productId, productName: item.product.name }
}

function handleQuantityChange(productId: number, change: number) {
  const item = props.items.find((entry) => entry.product.id === productId)
  if (item && change < 0 && item.quantity + change <= 0) {
    requestRemove(productId)
    return
  }

  emit('update-quantity', productId, change)
}

function requestCheckout() {
  if (props.items.length && !props.isCheckingOut) pendingAction.value = { type: 'checkout' }
}

function confirmPendingAction() {
  const action = pendingAction.value
  pendingAction.value = null
  if (!action) return

  if (action.type === 'checkout') emit('checkout')
  else emit('remove', action.productId)
}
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
            <button class="icon-button" type="button" aria-label="關閉購物車" data-confirmation-focus-fallback tabindex="-1" @click="emit('close')">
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
              @update-quantity="handleQuantityChange"
              @remove="requestRemove"
            />
          </div>

          <footer class="cart-footer">
            <div class="cart-total">
              <span>商品總計</span>
              <strong>NT$ {{ currency.format(total) }}</strong>
            </div>
            <Button block :disabled="!items.length || isCheckingOut" @click="requestCheckout">
              <span v-if="isCheckingOut" class="loading-indicator" aria-hidden="true" />
              <template v-else>前往結帳</template>
            </Button>
          </footer>
        </aside>
      </div>
    </Transition>
    <ConfirmationDialog
      :open="pendingAction !== null"
      :title="confirmationTitle"
      :message="confirmationMessage"
      :confirm-label="pendingAction?.type === 'checkout' ? '確認結帳' : '確認移除'"
      :destructive="pendingAction?.type === 'remove'"
      @cancel="pendingAction = null"
      @confirm="confirmPendingAction"
    />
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
