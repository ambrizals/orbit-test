<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  src?: string
  alt: string
  label?: string
}>(), { src: '', label: '商品圖片' })

const hasError = ref(false)
const fallback = computed(() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420"><rect width="600" height="420" rx="28" fill="#eef2e9"/><circle cx="300" cy="175" r="66" fill="#fff"/><text x="300" y="195" text-anchor="middle" font-size="54" fill="#47775b">✦</text><text x="300" y="315" text-anchor="middle" font-family="sans-serif" font-size="26" fill="#35443a">${props.label}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
})

watch(() => props.src, () => { hasError.value = false })
</script>

<template>
  <img
    class="product-art"
    :src="hasError || !src ? fallback : src"
    :alt="alt"
    loading="lazy"
    @error="hasError = true"
  >
</template>
