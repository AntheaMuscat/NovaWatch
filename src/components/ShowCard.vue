<template>
  <div class="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl shadow-slate-950/40 transition-transform duration-300 hover:-translate-y-2">
    <div class="relative">
      <img :src="show.posterUrl || placeholderUrl" class="h-[500px] w-full object-cover object-center" alt="TV Show poster" />
      <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-4 text-white">
        <h5 class="mb-2 truncate text-2xl font-bold">{{ upperTitle }}</h5>
        <small class="font-semibold text-slate-100">{{ show.year }} • Rating <span class="font-bold text-cyan-300">+{{ show.rating || 0 }}</span></small>
      </div>
      <span v-if="showUserMeta" class="absolute right-3 top-3 rounded-full bg-cyan-300 px-3 py-1 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/20">
        {{ show.status }}
      </span>
    </div>

    <div class="flex h-full flex-col p-5 text-slate-100">
      <p class="mb-2 text-lg font-medium capitalize text-slate-100">{{ trimmedGenre }}</p>
      <small class="mb-5 text-sm text-slate-300">{{ shortGenre }} • {{ lowerGenre }} • {{ upperGenre }}</small>

      <!-- Progress -->
      <div v-if="showUserMeta" class="mb-5">
        <div class="mb-1 flex items-center justify-between text-xs text-slate-400">
          <span>Progress</span>
          <span>{{ watched }} / {{ total }} episodes</span>
        </div>
        <div class="h-3 w-full overflow-hidden rounded-full bg-slate-700">
          <div class="h-full rounded-full bg-cyan-300" :style="{ width: progressPercent + '%' }"></div>
        </div>
      </div>

      <!-- Next Episode Countdown (Hobi style) -->
      <div v-if="showUserMeta && show.category === 'TV Show' && nextEpisodeText" class="mb-5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm font-bold text-cyan-100">
        <CheckCircleIcon v-if="show.isFinished" class="mr-1 inline-block h-4 w-4 align-[-2px] text-cyan-200" />
        <ClockIcon v-else class="mr-1 inline-block h-4 w-4 align-[-2px] text-cyan-200" />
        {{ nextEpisodeText }}
      </div>

      <!-- Buttons - Hobi style -->
      <div class="mt-auto flex gap-2">
        <router-link :to="detailsLink" class="flex-1 rounded-xl border border-cyan-300 px-4 py-2 text-center text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950">Details</router-link>

        <template v-if="authStore.isAdmin">
          <button @click="editItem" class="rounded-xl border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-950">Edit</button>
          <button @click="$emit('delete', show.id)" class="rounded-xl border border-rose-400 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-400 hover:text-slate-950">Delete</button>
        </template>
        <template v-else-if="showUserMeta">
          <button @click="$emit('edit', show)" class="rounded-xl border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-950">Edit</button>
          <button @click="$emit('delete', show.id)" class="rounded-xl border border-rose-400 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-400 hover:text-slate-950">Delete</button>
        </template>
        <button
          v-else
          :disabled="isAlreadyInMyList"
          @click="!isAlreadyInMyList && $emit('add-to-list')"
          class="flex-1 rounded-xl px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-80"
          :class="isAlreadyInMyList ? 'border border-slate-700 bg-slate-800 text-slate-300 shadow-inner shadow-slate-950/30' : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300 shadow-lg shadow-emerald-950/20'"
        >
          {{ isAlreadyInMyList ? 'Added' : '+ Add' }}
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { CheckCircleIcon, ClockIcon } from '@heroicons/vue/24/solid'
import { useAuthStore } from '../services/useAuthStore'
import { useEditModal } from '../composables/useEditModal'
import { useItemsStore } from '../stores/useItemsStore'

defineEmits(['delete', 'add-to-list', 'edit'])

const props = defineProps({
  show: Object,
  showUserMeta: {
    type: Boolean,
    default: false
  }
})
const authStore = useAuthStore()
const itemsStore = useItemsStore()
const { open } = useEditModal()

const editItem = () => open(props.show)

const upperTitle = computed(() => (props.show.title || '').toUpperCase())
const trimmedGenre = computed(() => (props.show.genre || '').trim())
const upperGenre = computed(() => trimmedGenre.value.toUpperCase())
const lowerGenre = computed(() => trimmedGenre.value.toLowerCase())
const shortGenre = computed(() => trimmedGenre.value ? trimmedGenre.value.substring(0, 3).toUpperCase() : '')

const watched = computed(() => props.show.watchedEpisodes || 0)
const total = computed(() => props.show.totalEpisodes || 1)
const progressPercent = computed(() => {
  if (props.showUserMeta && props.show.status === 'Completed') return 100
  return Math.min(100, Math.round((watched.value / total.value) * 100))
})

const detailsLink = computed(() => ({
  path: `/details/${props.show.id}`,
  query: props.showUserMeta ? { from: 'mylist' } : {}
}))

const isAlreadyInMyList = computed(() => {
  if (!authStore.isLoggedIn || authStore.isAdmin || props.showUserMeta) return false

  return itemsStore.userItems.some(item =>
    item.category === 'TV Show' && item.title === props.show?.title && item.year === props.show?.year
  )
})

// Next episode date text logic
const nextEpisodeText = computed(() => {
  if (props.show.isFinished) return 'Finished airing'

  const raw = props.show.nextEpisodeDate
  if (!raw) return ''

  const date = new Date(`${raw}T00:00:00`)
  if (Number.isNaN(date.getTime())) return ''

  return `Next date: ${date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })}`
})

const placeholderUrl = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'
</script>

<style scoped>
</style>