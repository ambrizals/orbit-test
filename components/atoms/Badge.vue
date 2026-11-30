<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <span class="badge" :aria-label="`${value} 件商品`">{{ value > 99 ? '99+' : value }}</span>
</template>
