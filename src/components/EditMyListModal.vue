<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[1400] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div class="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/50">
        <div class="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h5 class="text-lg font-bold text-white">Edit My List</h5>
          <button type="button" class="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">×</button>
        </div>

        <div class="space-y-5 px-6 py-6 text-slate-100">
          <p class="text-sm text-slate-300">Editing <strong class="text-white">{{ currentItem?.title }}</strong> in your list.</p>

          <div class="space-y-4">
            <div>
              <label class="mb-2 block text-sm font-semibold text-slate-200">Status</label>
              <select v-model="status" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                <option value="Watching">Watching</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
                <option value="Dropped">Dropped</option>
                <option value="Plan to Watch">Plan to Watch</option>
              </select>
            </div>

            <div v-if="currentItem?.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Watched Episodes</label>
              <input v-model="watchedEpisodes" type="number" min="0" :disabled="status === 'Completed'" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition disabled:cursor-not-allowed disabled:opacity-60 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
            </div>

            <div v-if="currentItem?.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Total Episodes</label>
              <input :value="currentItem?.totalEpisodes || 'Not set'" type="text" readonly class="w-full cursor-not-allowed rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-300 outline-none opacity-80">
            </div>

            <div v-if="currentItem?.category === 'TV Show'" class="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
              <small>
                Next episode date (from catalogue):
                <strong class="text-slate-100">{{ currentItem?.isFinished ? 'Finished airing' : (currentItem?.nextEpisodeDate || 'Not set') }}</strong>
              </small>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 border-t border-slate-800 px-6 py-4">
          <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">Cancel</button>
          <button class="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-300" @click="saveChanges">Save Changes</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useItemsStore } from '../stores/useItemsStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const uiStore = useUiStore()

const props = defineProps({ item: Object })
const emit = defineEmits(['saved'])

const isOpen = ref(false)
const watchedEpisodes = ref(0)
const status = ref('Watching')
const currentItem = ref(null)

//open the modal and initialize form values based on the item to be edited
const open = (item) => {
  currentItem.value = item || props.item || null
  watchedEpisodes.value = Number(currentItem.value?.watchedEpisodes || 0)
  status.value = currentItem.value?.status || 'Watching'
  isOpen.value = true
}

const close = () => {
  isOpen.value = false
}

// save changes to the store and close the modal
const saveChanges = async () => {
  if (!currentItem.value?.id) return

  const isCompleted = status.value === 'Completed'
  const totalEpisodes = Number(currentItem.value.totalEpisodes || 0)

  // If the item is a TV Show and user marked it as Completed, set watchedEpisodes to totalEpisodes. #
  // Otherwise, use the user's input.
  const updatedData = {
    watchedEpisodes: currentItem.value.category === 'TV Show'
      ? (isCompleted ? totalEpisodes : Number(watchedEpisodes.value))
      : 0,
    status: status.value,
    updatedAt: new Date().toISOString()
  }

  //update the users saved item in Firestore through the Pinia store
  await itemsStore.updateUserItem(currentItem.value.id, updatedData)
  uiStore.success('My List item updated!')
  close()
  emit('saved')
}

defineExpose({ open })
</script>
