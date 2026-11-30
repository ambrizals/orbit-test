import type { Product } from '~/types/product'

const makePlaceholder = (label: string, color: string) => {
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#f1f3e9"/></linearGradient></defs><rect width="600" height="420" rx="28" fill="url(#bg)"/><circle cx="300" cy="190" r="92" fill="#ffffff" fill-opacity=".58"/><text x="300" y="205" text-anchor="middle" font-size="72">✦</text><text x="300" y="340" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#35443a">${label}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(artwork)}`
}

const mockProducts: Product[] = [
  { id: 1, name: '無線藍牙耳機', price: 2999, category: '音訊生活', image: makePlaceholder('耳機', '#d8e6d8') },
  { id: 2, name: '智慧手錶', price: 8999, category: '穿戴科技', image: makePlaceholder('智慧手錶', '#e7dfd3') },
  { id: 3, name: '便攜式充電器', price: 1299, category: '行動配件', image: makePlaceholder('行動電源', '#e8d8d2') },
  { id: 4, name: '無線滑鼠', price: 899, category: '辦公周邊', image: makePlaceholder('無線滑鼠', '#d9e2e7') },
  { id: 5, name: '機械鍵盤', price: 3999, category: '辦公周邊', image: makePlaceholder('機械鍵盤', '#e2e1d4') },
  { id: 6, name: '網路攝影機', price: 2199, category: '影音設備', image: makePlaceholder('網路攝影機', '#d8e5df') },
  { id: 7, name: 'USB 隨身碟', price: 599, category: '行動配件', image: makePlaceholder('USB 隨身碟', '#e8ddd0') },
  { id: 8, name: '桌面擴音器', price: 1599, category: '音訊生活', image: makePlaceholder('桌面擴音器', '#dbe0ee') },
]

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
