<script setup lang="ts">
defineProps<{ quantity: number; label: string }>()
const emit = defineEmits<{ change: [amount: number] }>()
</script>

<template>
  <div class="quantity-controls" :aria-label="label">
    <button class="quantity-control-button" type="button" :aria-label="`減少${label}數量`" @click="emit('change', -1)">
      <Icon name="minus" :size="14" />
    </button>
    <span class="quantity-value" aria-live="polite">{{ quantity }}</span>
    <button class="quantity-control-button" type="button" :aria-label="`增加${label}數量`" @click="emit('change', 1)">
      <Icon name="plus" :size="14" />
    </button>
  </div>
</template>
