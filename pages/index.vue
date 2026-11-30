<script setup lang="ts">
const {
  filteredProducts,
  searchQuery,
  isLoading,
  error,
  loadProducts,
} = useProducts()
const {
  items,
  itemCount,
  total,
  isCheckingOut,
  addToCart,
  removeFromCart,
  updateQuantity,
  checkout,
} = useCart()

const isCartOpen = ref(false)
const notice = ref('')
let noticeTimer: ReturnType<typeof setTimeout> | undefined

function showNotice(message: string) {
  notice.value = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => { notice.value = '' }, 2600)
}

function handleAddToCart(productId: number) {
  const added = addToCart(productId)
  if (!added) return
  const productName = items.value.find((item) => item.product.id === productId)?.product.name
  showNotice(`${productName ?? '商品'}已加入購物車`)
}

async function handleCheckout() {
  const successful = await checkout()
  if (!successful) return
  isCartOpen.value = false
  showNotice('結帳成功，感謝您的購買！')
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') isCartOpen.value = false
}

onMounted(() => {
  void loadProducts()
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  clearTimeout(noticeTimer)
})
</script>

<template>
  <ProductListing
    v-model:search-query="searchQuery"
    :products="filteredProducts"
    :cart-count="itemCount"
    :is-loading="isLoading"
    :error="error"
    @toggle-cart="isCartOpen = !isCartOpen"
    @add-to-cart="handleAddToCart"
  />

  <CartSidebar
    :open="isCartOpen"
    :items="items"
    :total="total"
    :is-checking-out="isCheckingOut"
    @close="isCartOpen = false"
    @update-quantity="updateQuantity"
    @remove="removeFromCart"
    @checkout="handleCheckout"
  />

  <div class="toast-region" aria-live="polite" aria-atomic="true">
    <Transition name="toast">
      <div v-if="notice" class="toast-message">
        <Icon name="check" :size="18" />
        {{ notice }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active { transition: opacity 180ms ease, transform 180ms ease; }
.toast-enter-from,
.toast-leave-to { opacity: 0; transform: translateY(8px); }
</style>
