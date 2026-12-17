<template>
  <!-- Use Teleport to mount the modal in <body> so it isn't clipped by parent containers and can layer above the full page reliably. -->
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[1400] grid place-items-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div class="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/50">
        <div class="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <h5 class="text-lg font-bold text-white">Add to My List</h5>
          <button type="button" class="rounded-full border border-slate-700 px-3 py-1 text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">×</button>
        </div>

        <div class="space-y-5 px-6 py-6 text-slate-100">
          <p class="text-sm text-slate-300">Adding <strong class="text-white">{{ item?.title }}</strong> to your list.</p>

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

            <div v-if="item?.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Watched Episodes</label>
              <input v-model="watchedEpisodes" type="number" min="0" :disabled="status === 'Completed'" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition disabled:cursor-not-allowed disabled:opacity-60 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
            </div>

            <div v-if="item?.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Total Episodes</label>
              <input :value="item?.totalEpisodes || 'Not set'" type="text" readonly class="w-full cursor-not-allowed rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-300 outline-none opacity-80">
            </div>

            <div v-if="item?.category === 'TV Show'" class="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
              <small>
                Next episode date (from catalogue):
                <strong class="text-slate-100">{{ item?.isFinished ? 'Finished airing' : (item?.nextEpisodeDate || 'Not set') }}</strong>
              </small>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3 border-t border-slate-800 px-6 py-4">
          <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300" @click="close">Cancel</button>
          <button class="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-300" @click="confirmAdd">Add to My List</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useItemsStore } from '../stores/useItemsStore'
import { useAuthStore } from '../services/useAuthStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const authStore = useAuthStore()
const uiStore = useUiStore()

const props = defineProps({ item: Object })
const emit = defineEmits(['added'])

const isOpen = ref(false)
const watchedEpisodes = ref(0)
const status = ref('Watching')

const open = () => {
  if (!authStore.user?.uid) {
    uiStore.error('Please login or register first.')
    return
  }

  watchedEpisodes.value = 0
  status.value = 'Watching'
  isOpen.value = true
}

const close = () => {
  isOpen.value = false
}

const confirmAdd = async () => {
  if (!props.item || !authStore.user?.uid) {
    uiStore.error('Please login or register first.')
    return
  }

  const isCompleted = status.value === 'Completed'
  const totalEpisodes = Number(props.item.totalEpisodes || 0)

  // If the item is a TV Show and user marked it as Completed, set watchedEpisodes to totalEpisodes. Otherwise, use the user's input.
  const dataToAdd = {
    ...props.item,
    watchedEpisodes: props.item.category === 'TV Show'
      ? (isCompleted ? totalEpisodes : Number(watchedEpisodes.value))
      : 0,
    status: status.value,
    addedAt: new Date().toISOString()
  }

  await itemsStore.addToMyList(dataToAdd, authStore.user.uid)
  uiStore.success(`${props.item.title} added to your list!`) // Show success message
  close()
  emit('added')
}

defineExpose({ open })
</script>