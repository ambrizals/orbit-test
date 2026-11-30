<script setup lang="ts">
withDefaults(defineProps<{
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  variant?: 'title' | 'description' | 'eyebrow'
}>(), {
  as: 'p',
  variant: 'description',
})
</script>

<template>
  <component :is="as" :class="variant === 'title' ? 'section-title' : variant === 'eyebrow' ? 'eyebrow' : 'section-description'">
    <slot />
  </component>
</template>
