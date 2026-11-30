<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  block?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>(), {
  variant: 'primary',
  block: false,
  type: 'button',
  disabled: false,
})
</script>

<template>
  <button
    class="button"
    :class="[`button--${variant}`, { 'button--block': block }]"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.button { font-family: inherit; }
</style>
