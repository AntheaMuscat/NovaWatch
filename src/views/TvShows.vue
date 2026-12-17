<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-white">Discover TV Shows</h2>
    <p class="mt-2 text-sm text-slate-300">Browse the full catalogue</p>

    <transition-group name="staggered-list" tag="div" class="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3" appear>
      <div v-for="(show, index) in paginatedShows" :key="show.id" :style="{ '--index': index }">
        <ShowCard 
          :show="show" 
          @add-to-list="addToMyList(show)"
          @delete="deleteItem(show.id)"
        />
      </div>
    </transition-group>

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
import ShowCard from '../components/ShowCard.vue'
import AddToMyListModal from '../components/AddToMyListModal.vue'
import { useItemsStore } from '../stores/useItemsStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const uiStore = useUiStore()

const currentPage = ref(1)
const itemsPerPage = 6
const selectedItem = ref(null)
const addModal = ref(null)

// Filter only TV Shows
const shows = computed(() => 
  itemsStore.items.filter(item => item.category === 'TV Show')
)

const paginatedShows = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return shows.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(shows.value.length / itemsPerPage))

onMounted(() => itemsStore.fetchAllItems())
onUnmounted(() => itemsStore.stopItemsListener())

const addToMyList = (show) => {
  selectedItem.value = show
  addModal.value.open()
}

const deleteItem = async (id) => {
  if (!id) {
    uiStore.error('Cannot delete: ID is missing')
    return
  }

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

const refreshList = () => { selectedItem.value = null }

const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }
const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
const goToPage = (p) => { currentPage.value = p }
</script>

<style scoped>
.staggered-list-enter-active,
.staggered-list-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.staggered-list-enter-from,
.staggered-list-leave-to { opacity: 0; transform: translateY(50px) scale(0.9); }
.staggered-list-enter-active { transition-delay: calc(0.1s * var(--index)); }
</style>