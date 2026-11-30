import type { Product } from '~/types/product'
import mockProductsData from '~/mocks/products.json'

const mockProducts: Product[] = mockProductsData

export function useProducts() {
  const products = useState<Product[]>('store-products', () => [])
  const isLoading = useState('store-products-loading', () => false)
  const error = useState<string | null>('store-products-error', () => null)
  const isLoaded = useState('store-products-loaded', () => false)
  const searchQuery = ref('')
  const debouncedQuery = ref('')
  const windowWidth = ref(0)
  let searchTimer: ReturnType<typeof setTimeout> | undefined
  let resizeTimer: ReturnType<typeof setTimeout> | undefined

  const filteredProducts = computed(() => {
    const query = debouncedQuery.value.trim().toLocaleLowerCase()
    if (!query) return products.value
    return products.value.filter((product) =>
      `${product.name} ${product.category}`.toLocaleLowerCase().includes(query),
    )
  })

  watch(searchQuery, (query) => {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => {
      debouncedQuery.value = query
    }, 220)
  })

  const updateWindowWidth = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      windowWidth.value = window.innerWidth
    }, 150)
  }

  onMounted(() => {
    windowWidth.value = window.innerWidth
    window.addEventListener('resize', updateWindowWidth, { passive: true })
  })

  onBeforeUnmount(() => {
    clearTimeout(searchTimer)
    clearTimeout(resizeTimer)
    if (import.meta.client) window.removeEventListener('resize', updateWindowWidth)
  })

  async function loadProducts() {
    if (isLoaded.value || isLoading.value) return
    isLoading.value = true
    error.value = null

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      products.value = mockProducts
      isLoaded.value = true
    } catch {
      error.value = '商品載入失敗，請稍後再試。'
    } finally {
      isLoading.value = false
    }
  }

  return {
    products,
    filteredProducts,
    searchQuery,
    isLoading,
    error,
    windowWidth,
    loadProducts,
  }
}
