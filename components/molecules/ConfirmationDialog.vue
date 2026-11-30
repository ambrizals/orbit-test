<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  open: boolean
  title: string
  message: string
  confirmLabel: string
  destructive?: boolean
}>(), { destructive: false })

const emit = defineEmits<{
  cancel: []
  confirm: []
}>()

const panel = ref<HTMLElement | null>(null)
let previousFocus: HTMLElement | null = null

watch(() => props.open, async (isOpen) => {
  if (isOpen) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button:not(:disabled)')?.focus()
    return
  }

  await nextTick()
  if (previousFocus?.isConnected && !previousFocus.hasAttribute('disabled')) {
    previousFocus.focus()
  } else {
    document.querySelector<HTMLElement>('[data-confirmation-focus-fallback]')?.focus()
  }
  previousFocus = null
})

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    emit('cancel')
    return
  }

  if (event.key !== 'Tab') return
  const focusable = Array.from(
    panel.value?.querySelectorAll<HTMLElement>('button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])') ?? [],
  )
  const first = focusable[0]
  const last = focusable.at(-1)
  if (!first || !last) return

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="confirmation">
      <div v-if="open" class="confirmation-backdrop" @click.self="emit('cancel')">
        <section
          ref="panel"
          class="confirmation-dialog"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirmation-title"
          aria-describedby="confirmation-message"
          tabindex="-1"
          @keydown="handleKeydown"
        >
          <h2 id="confirmation-title">{{ title }}</h2>
          <p id="confirmation-message">{{ message }}</p>
          <div class="confirmation-actions">
            <Button variant="secondary" @click="emit('cancel')">取消</Button>
            <Button :variant="destructive ? 'danger' : 'primary'" @click="emit('confirm')">
              {{ confirmLabel }}
            </Button>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.confirmation-backdrop {
  position: fixed;
  z-index: 30;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgb(22 28 23 / 48%);
  backdrop-filter: blur(3px);
}

.confirmation-dialog {
  width: min(100%, 420px);
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: white;
  box-shadow: 0 24px 80px rgb(0 0 0 / 22%);
}

.confirmation-dialog h2 {
  margin: 0;
  font-size: 1.3rem;
}

.confirmation-dialog p {
  margin: 12px 0 24px;
  color: var(--color-muted);
  line-height: 1.65;
}

.confirmation-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.confirmation-enter-active,
.confirmation-leave-active { transition: opacity 160ms ease; }
.confirmation-enter-from,
.confirmation-leave-to { opacity: 0; }

@media (max-width: 480px) {
  .confirmation-dialog { padding: 23px; }
}
</style>
