<template>
  <div class="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl shadow-slate-950/40 transition-transform duration-300 hover:-translate-y-2">
    <div class="relative">
      <img :src="movie?.posterUrl || placeholderUrl" class="h-[500px] w-full object-cover object-center" alt="Movie poster" />
      <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-4 text-white">
        <h5 class="mb-2 truncate text-2xl font-bold">{{ upperTitle }}</h5>
        <small class="font-semibold text-slate-100">{{ movie?.year }} • Rating <span class="font-bold text-cyan-300">+{{ movie?.rating || 0 }}</span></small>
      </div>
      <span v-if="showUserMeta" class="absolute right-3 top-3 rounded-full bg-sky-400 px-3 py-1 text-sm font-bold text-slate-950 shadow-lg shadow-sky-950/20">
        {{ movie?.status }}
      </span>
    </div>

    <div class="flex h-full flex-col p-5 text-slate-100">
      <p class="mb-2 text-lg font-medium capitalize text-slate-100">{{ trimmedGenre }}</p>
      <small class="mb-5 text-sm text-slate-300">{{ shortGenre }} • {{ lowerGenre }} • {{ upperGenre }}</small>

      <div class="mt-auto flex gap-2">
        <router-link :to="detailsLink" class="flex-1 rounded-xl border border-sky-400 px-4 py-2 text-center text-sm font-semibold text-sky-300 transition hover:bg-sky-400 hover:text-slate-950">Details</router-link>

        <template v-if="authStore.isAdmin">
          <button @click="editItem" class="rounded-xl border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-950">Edit</button>
          <button @click="$emit('delete', movie.id)" class="rounded-xl border border-rose-400 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-400 hover:text-slate-950">Delete</button>
        </template>
        <template v-else-if="showUserMeta">
          <button @click="$emit('edit', movie)" class="rounded-xl border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-300 hover:text-slate-950">Edit</button>
          <button @click="$emit('delete', movie.id)" class="rounded-xl border border-rose-400 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-400 hover:text-slate-950">Delete</button>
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
import { useAuthStore } from '../services/useAuthStore'
import { useEditModal } from '../composables/useEditModal'
import { useItemsStore } from '../stores/useItemsStore'

// define evetns that this component can emit to its parent
defineEmits(['delete', 'add-to-list', 'edit'])

const props = defineProps({
  movie: Object,
  showUserMeta: {
    type: Boolean,
    default: false // when true, shows user-specific (my list page) metadata like status and edit/delete buttons for non-admin users
  }
})
const authStore = useAuthStore()
const itemsStore = useItemsStore()
const { open } = useEditModal()

// open the catalog edit modal for admin users
const editItem = () => open(props.movie)

const upperTitle = computed(() => (props.movie?.title || '').toUpperCase())
const trimmedGenre = computed(() => (props.movie?.genre || '').trim())
const upperGenre = computed(() => trimmedGenre.value.toUpperCase())
const lowerGenre = computed(() => trimmedGenre.value.toLowerCase())
const shortGenre = computed(() => trimmedGenre.value ? trimmedGenre.value.substring(0, 3).toUpperCase() : '')
// build the route to the details page
// if card is opeend from my lsit page add a query param
const detailsLink = computed(() => ({
  path: `/details/${props.movie.id}`,
  query: props.showUserMeta ? { from: 'mylist' } : {}
}))

// Check if the movie is already in the user's list (only for non-admin users and when showUserMeta is false)
const isAlreadyInMyList = computed(() => {
  if (!authStore.isLoggedIn || authStore.isAdmin || props.showUserMeta) return false

  // Check if there's an item in the user's list that matches the current movie's title and year.
  return itemsStore.userItems.some(item =>
    item.category === 'Movie' && item.title === props.movie?.title && item.year === props.movie?.year
  )
})

const placeholderUrl = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'
</script>

<style scoped>
</style>