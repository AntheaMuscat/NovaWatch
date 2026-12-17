<template>
  <div v-if="isOpen" class="fixed inset-0 z-[1400] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
    <div class="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/50">
      <div class="flex items-center justify-between border-b border-slate-800 px-6 py-4">
        <h5 class="text-lg font-bold text-white">Delete Item</h5>
        <button type="button" class="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">×</button>
      </div>
      <div class="space-y-3 px-6 py-6 text-center">
        <p class="text-base text-slate-200">Are you sure you want to delete</p>
        <p class="text-xl font-bold text-rose-300">"{{ itemTitle }}"</p>
        <p class="text-sm text-slate-400">This action cannot be undone.</p>
      </div>
      <div class="flex justify-end gap-3 border-t border-slate-800 px-6 py-4">
        <button type="button" class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">Cancel</button>
        <button type="button" class="rounded-xl bg-rose-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-rose-300" @click="confirmDelete">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// get item title as prop to display in the confirmation message
const props = defineProps({ itemTitle: String }) 
const emit = defineEmits(['confirm'])

const isOpen = ref(false)

// Methods to control the visibility of the modal
const open = () => { isOpen.value = true }
const close = () => { isOpen.value = false }

// Called when user presses delete
const confirmDelete = () => {
  // Emit confirm event to parent component to trigger deletion
  emit('confirm')
  close()
}

defineExpose({ open, close })
</script>