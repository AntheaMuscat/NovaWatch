<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-white">Discover Movies</h2>
    <p class="mt-2 text-sm text-slate-300">Browse the full catalogue</p>

    <transition-group name="staggered-list" tag="div" class="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3" appear>
      <div v-for="(movie, index) in paginatedMovies" :key="movie.id" :style="{ '--index': index }">
        <MovieCard 
          :movie="movie" 
          @add-to-list="addToMyList(movie)"
          @delete="deleteItem(movie.id)"
        />
      </div>
    </transition-group>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="mt-8 flex justify-center">
      <nav class="inline-flex rounded-2xl border border-slate-800 bg-slate-900/80 p-2 shadow-lg shadow-slate-950/40">
        <ul class="flex items-center gap-2">
          <li>
            <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300 disabled:cursor-not-allowed disabled:opacity-50" :disabled="currentPage === 1" @click="prevPage">Previous</button>
          </li>
          <li v-for="p in totalPages" :key="p">
            <button class="rounded-xl px-4 py-2 text-sm font-semibold transition" :class="p === currentPage ? 'bg-sky-400 text-slate-950' : 'border border-slate-700 text-slate-100 hover:border-sky-400 hover:text-sky-300'" @click="goToPage(p)">{{ p }}</button>
          </li>
          <li>
            <button class="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300 disabled:cursor-not-allowed disabled:opacity-50" :disabled="currentPage === totalPages" @click="nextPage">Next</button>
          </li>
        </ul>
      </nav>
    </div>

    <AddToMyListModal ref="addModal" :item="selectedItem" @added="refreshList" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import MovieCard from '../components/MovieCard.vue'
import AddToMyListModal from '../components/AddToMyListModal.vue'
import { useItemsStore } from '../stores/useItemsStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const uiStore = useUiStore()

// Pagination state
const currentPage = ref(1)
const itemsPerPage = 6
const selectedItem = ref(null)
const addModal = ref(null)

// Filter only movies from the main cataolgue items store
const movies = computed(() => 
  itemsStore.items.filter(item => item.category === 'Movie')
)

// Get only the movies for the current page based on the pagination state
const paginatedMovies = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return movies.value.slice(start, start + itemsPerPage)
})

// calcualte the total number of pages needed
const totalPages = computed(() => Math.ceil(movies.value.length / itemsPerPage))

// Start real-time listener
onMounted(() => {
  itemsStore.fetchAllItems()
})

// Stop real-time listener
onUnmounted(() => {
  itemsStore.stopItemsListener()
})

// Open the add to my list modal with the selected movie
const addToMyList = (movie) => {
  selectedItem.value = movie
  addModal.value.open()
}

// Delete an item from the catalogue with confirmation
const deleteItem = async (id) => {
  if (!id) {
    uiStore.error('Cannot delete: ID is missing')
    return
  }

  // Show confirmation dialog before deleting
  const shouldDelete = await uiStore.confirm({
    title: 'Delete catalogue item',
    message: 'Delete this item permanently from the catalogue?',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    variant: 'danger'
  })

  if (shouldDelete) {
    try {
      await itemsStore.deleteItem(id)
      uiStore.success('Item deleted')
    } catch (err) {
      uiStore.error(err?.message || 'Failed to delete item')
    }
  }
}

// clear seelcted item after addint to my lsit
const refreshList = () => {
  selectedItem.value = null
}
// got to next page if available
const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }
// go to previous page if available
const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
// go to specific page
const goToPage = (p) => { currentPage.value = p }
</script>

<style scoped>
.staggered-list-enter-active,
.staggered-list-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.staggered-list-enter-from,
.staggered-list-leave-to { opacity: 0; transform: translateY(50px) scale(0.9); }
.staggered-list-enter-active { transition-delay: calc(0.1s * var(--index)); }
</style>