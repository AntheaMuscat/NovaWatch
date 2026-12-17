<template>
  <Teleport to="body">
    <transition name="confirm-fade">
      <div v-if="uiStore.confirmDialog.isOpen" class="fixed inset-0 z-[1900] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm" @click.self="uiStore.resolveDialog(false)">
        <div class="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl shadow-slate-950/50" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <h3 id="confirm-title" class="text-xl font-bold text-white">{{ uiStore.confirmDialog.title }}</h3>
          <p class="mt-2 text-sm text-slate-300">{{ uiStore.confirmDialog.message }}</p>

          <div class="mt-6 flex justify-end gap-3">
            <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="uiStore.resolveDialog(false)">
              {{ uiStore.confirmDialog.cancelText }}
            </button>
            <button
              class="rounded-xl px-4 py-2 text-sm font-bold transition"
              :class="uiStore.confirmDialog.variant === 'danger' ? 'bg-rose-400 text-slate-950 hover:bg-rose-300' : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'"
              @click="uiStore.resolveDialog(true)"
            >
              {{ uiStore.confirmDialog.confirmText }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { useUiStore } from '../stores/useUiStore'

const uiStore = useUiStore()
</script>

<style scoped>
.confirm-fade-enter-active,
.confirm-fade-leave-active {
  transition: opacity 0.2s ease;
}

.confirm-fade-enter-from,
.confirm-fade-leave-to {
  opacity: 0;
}
</style>
