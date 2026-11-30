import type { CartEntry, Product } from '~/types/product'

export function useCart() {
  const products = useState<Product[]>('store-products', () => [])
  const items = useState<CartEntry[]>('store-cart', () => [])
  const isCheckingOut = ref(false)

  const itemCount = computed(() => items.value.reduce((count, item) => count + item.quantity, 0))
  const total = computed(() => items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0))

  function addToCart(productId: number) {
    const product = products.value.find((entry) => entry.id === productId)
    if (!product) return false

    const existingEntry = items.value.find((entry) => entry.product.id === productId)
    if (existingEntry) existingEntry.quantity += 1
    else items.value.push({ product, quantity: 1 })
    return true
  }

  function updateQuantity(productId: number, change: number) {
    const entry = items.value.find((item) => item.product.id === productId)
    if (!entry) return

    entry.quantity += change
    if (entry.quantity <= 0) removeFromCart(productId)
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter((entry) => entry.product.id !== productId)
  }

  async function checkout() {
    if (!items.value.length || isCheckingOut.value) return false
    isCheckingOut.value = true
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200))
      items.value = []
      return true
    } finally {
      isCheckingOut.value = false
    }
  }

  return { items, itemCount, total, isCheckingOut, addToCart, removeFromCart, updateQuantity, checkout }
}
