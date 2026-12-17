<template>
  <Teleport to="body">
    <div v-show="isOpen" class="fixed inset-0 z-[1400] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div class="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/50">
        <div class="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h5 class="text-lg font-bold text-white">Edit {{ form.category || 'Item' }}</h5>
          <button type="button" class="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">×</button>
        </div>

        <div class="max-h-[82vh] overflow-y-auto px-6 py-6">
          <div class="grid gap-8 lg:grid-cols-12">
            <div class="lg:col-span-7">
              <form @submit.prevent="saveChanges" class="space-y-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Category</label>
                    <select v-model="form.category" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                      <option value="Movie">Movie</option>
                      <option value="TV Show">TV Show</option>
                    </select>
                  </div>

                  <div class="sm:col-span-2">
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Title</label>
                    <input v-model="form.title" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" required>
                  </div>

                  <div class="sm:col-span-2">
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Poster URL</label>
                    <input v-model="form.posterUrl" type="url" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" required>
                  </div>

                  <div>
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Year</label>
                    <input v-model="form.year" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                  </div>

                  <div>
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Rating (+)</label>
                    <input v-model="form.rating" type="number" step="0.1" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                  </div>

                  <div class="sm:col-span-2">
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Genre</label>
                    <input v-model="form.genre" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                  </div>

                  <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Total Episodes</label>
                    <input v-model="form.totalEpisodes" type="number" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                  </div>

                  <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
                    <label class="mb-2 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-200">
                      <input v-model="form.isFinished" type="checkbox" class="h-4 w-4 rounded border-slate-600 bg-slate-800 text-cyan-400 focus:ring-cyan-400/40">
                      This show has finished airing
                    </label>
                  </div>

                  <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
                    <label class="mb-2 block text-sm font-semibold text-slate-200">Next Episode Date</label>
                    <input v-model="form.nextEpisodeDate" type="date" :disabled="form.isFinished" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition disabled:cursor-not-allowed disabled:opacity-60 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                    <p v-if="form.isFinished" class="mt-2 text-xs text-slate-400">Next episode date is disabled because this show is marked as finished.</p>
                  </div>
                </div>
              </form>
            </div>

            <div class="lg:col-span-5 flex flex-col items-center text-center">
              <label class="mb-3 block text-sm font-semibold text-slate-200">Poster Preview</label>
              <img
                :src="form.posterUrl || placeholderUrl"
                class="max-h-[380px] w-full rounded-2xl border-4 border-sky-400 object-cover shadow-lg shadow-sky-950/30"
                @error="handleImageError"
              >
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 border-t border-slate-800 px-6 py-4">
          <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">Cancel</button>
          <button class="rounded-xl bg-amber-300 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-200" @click="saveChanges">Save Changes</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useEditModal } from '../composables/useEditModal'
import { useItemsStore } from '../stores/useItemsStore'
import { useUiStore } from '../stores/useUiStore'

// create store instances and get modal controls from composable
const itemsStore = useItemsStore()
const uiStore = useUiStore()
const { isOpen, item, close } = useEditModal()

// stores copy of selected item
const form = ref({})
const placeholderUrl = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'

// Whenever the item changes (e.g., when a new item is selected for editing), 
// populate the form with the item's data.

watch(item, (newItem) => {
  if (newItem) form.value = { ...newItem, isFinished: !!newItem.isFinished }
}, { immediate: true })

// replace image with placeholder if it fails to load
const handleImageError = (e) => {
  e.target.src = placeholderUrl
}

// Save changes made in the form to the store
const saveChanges = async () => {
  if (!form.value.id) return
  const normalizedForm = {
    ...form.value,
    isFinished: form.value.category === 'TV Show' ? !!form.value.isFinished : false,
    nextEpisodeDate: form.value.category === 'TV Show' && !form.value.isFinished ? form.value.nextEpisodeDate : ''
  }

  await itemsStore.updateItem(form.value.id, normalizedForm)
  uiStore.success('Item updated successfully!')
  close()
}
</script>