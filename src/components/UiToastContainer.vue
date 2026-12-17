<template>
  <Teleport to="body">
    <div class="fixed right-4 top-4 z-[2000] w-[min(420px,calc(100vw-2rem))]" aria-live="polite" aria-atomic="true">
      <transition-group name="toast-stack" tag="div">
        <div
          v-for="toast in uiStore.toasts"
          :key="toast.id"
          class="mb-3 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold text-slate-50 shadow-2xl backdrop-blur-md"
          :class="toastClass(toast.type)"
        >
          <span>{{ toast.message }}</span>
          <button class="text-lg leading-none text-inherit opacity-80 transition hover:opacity-100" @click="uiStore.removeToast(toast.id)">×</button>
        </div>
      </transition-group>
    </div>
  </Teleport>
</template>

<script setup>
import { useUiStore } from '../stores/useUiStore'

const uiStore = useUiStore()

const toastClass = (type) => {
  if (type === 'error') {
    return 'border-rose-500/40 bg-rose-500/15 text-rose-100'
  }

  if (type === 'success') {
    return 'border-emerald-400/35 bg-emerald-400/15 text-emerald-100'
  }

  return 'border-sky-400/30 bg-sky-400/10 text-sky-100'
}
</script>

<style scoped>
.toast-stack-enter-active,
.toast-stack-leave-active {
  transition: all 0.26s ease;
}

.toast-stack-enter-from,
.toast-stack-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}
</style>
