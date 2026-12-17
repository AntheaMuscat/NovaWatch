<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold text-white">My List</h2>
    <p class="mt-2 text-sm text-slate-300">Your personal watchlist with timeline, TV shows, and movies.</p>

    <div v-if="authStore.isAdmin" class="mt-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center shadow-xl shadow-slate-950/40">
      <h3 class="text-xl font-bold text-white">Admins do not have a My List</h3>
      <p class="mt-2 text-sm text-slate-300">My List is available only for regular users.</p>
    </div>

    <div v-else-if="myItems.length > 0" class="mt-6 space-y-10">
      <section class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
        <h3 class="text-xl font-bold text-white">Series Timeline</h3>
        <p class="mt-1 text-sm text-slate-400">Upcoming next episode dates for your ongoing series.</p>

        <div v-if="timelineShows.length" class="mt-5 space-y-3">
          <div
            v-for="show in timelineShows"
            :key="show.id"
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/40 px-4 py-3"
          >
            <div>
              <p class="font-semibold text-slate-100">{{ show.title }}</p>
              <p class="text-xs text-slate-400">{{ show.genre || 'Genre not set' }} • {{ show.year || 'N/A' }}</p>
            </div>
            <span class="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
              {{ getTimelineText(show) }}
            </span>
          </div>
        </div>
        <p v-else class="mt-5 text-sm text-slate-400">No TV shows in your list yet.</p>
      </section>

      <section>
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-white">My TV Shows</h3>
          <span class="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">{{ myShows.length }}</span>
        </div>

        <transition-group v-if="myShows.length" name="staggered-list" tag="div" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3" appear>
          <div v-for="item in myShows" :key="item.id">
            <ShowCard
              :show="item"
              :show-user-meta="true"
              @edit="openEditModal"
              @delete="removeFromMyList(item.id)"
            />
          </div>
        </transition-group>
        <p v-else class="text-sm text-slate-400">No TV shows added yet.</p>
      </section>

      <section>
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-white">My Movies</h3>
          <span class="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">{{ myMovies.length }}</span>
        </div>

        <transition-group v-if="myMovies.length" name="staggered-list" tag="div" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3" appear>
          <div v-for="item in myMovies" :key="item.id">
            <MovieCard
              :movie="item"
              :show-user-meta="true"
              @edit="openEditModal"
              @delete="removeFromMyList(item.id)"
            />
          </div>
        </transition-group>
        <p v-else class="text-sm text-slate-400">No movies added yet.</p>
      </section>
    </div>

    <p v-else class="mt-10 text-center text-sm text-slate-400">
      Your list is empty. Go to Discover and add some shows/movies!
    </p>

    <EditMyListModal ref="editModal" :item="selectedItem" @saved="refreshList" />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import MovieCard from '../components/MovieCard.vue'
import ShowCard from '../components/ShowCard.vue'
import EditMyListModal from '../components/EditMyListModal.vue'
import { useItemsStore } from '../stores/useItemsStore'
import { useAuthStore } from '../services/useAuthStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const authStore = useAuthStore()
const uiStore = useUiStore()
const selectedItem = ref(null)
const editModal = ref(null)

// Use the store's userItems (already filtered for current user)
const myItems = computed(() => itemsStore.userItems)
// Separate into shows and movies for display
const myShows = computed(() => myItems.value.filter(item => item.category === 'TV Show'))
const myMovies = computed(() => myItems.value.filter(item => item.category !== 'TV Show'))

// calcualate how many days away a date is from today
const getDaysDiff = (rawDate) => {
  if (!rawDate) return null
  const today = new Date()
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const target = new Date(`${rawDate}T00:00:00`)
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.ceil((target - now) / msPerDay)
}

// create timeline for ongoing Tv shows
const timelineShows = computed(() => {
  return myShows.value
    .filter(show => !show.isFinished)
    // sort by nearest next episode date
    .sort((a, b) => {

      const aDiff = getDaysDiff(a.nextEpisodeDate)
      const bDiff = getDaysDiff(b.nextEpisodeDate)

      // If both dates are invalid or missing, sort alphabetically by title
      if (aDiff === null && bDiff === null) return (a.title || '').localeCompare(b.title || '')
      if (aDiff === null) return 1
      if (bDiff === null) return -1
      return aDiff - bDiff
    })
})

const getTimelineText = (show) => {
  if (!show.nextEpisodeDate) return 'Date not set'

  const date = new Date(`${show.nextEpisodeDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return 'Date not set'

  // return readable date format
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const openEditModal = (item) => {
  selectedItem.value = item
  editModal.value?.open(item)
}

// clear seelcted item after addint to my lsit
const refreshList = () => {
  selectedItem.value = null
}

// load current user's list items from Firestore using the Pinia store's action. This sets up a real-time listener that keeps the list updated
async function loadUserItems () {
  if (!authStore.user?.uid) {
    return
  }

  await itemsStore.fetchUserItems(authStore.user.uid)
}

// stop real-time listener
onUnmounted(() => {
  itemsStore.stopUserItemsListener()
})

onMounted(() => {
  loadUserItems()
})

// watch for authentication changes
// Ensures correct list loads
watch(
  () => authStore.user?.uid,
  () => loadUserItems(),
  { immediate: true }
)

// remove item from user's list with confirmation
const removeFromMyList = async (id) => {
  const shouldRemove = await uiStore.confirm({
    title: 'Remove from My List',
    message: 'Remove this item from your personal list?',
    confirmText: 'Remove',
    cancelText: 'Cancel',
    variant: 'danger'
  })

  if (shouldRemove) {
    try {
      await itemsStore.removeFromMyList(id)
      uiStore.success('Item removed from your list')
    } catch (err) {
      uiStore.error(err?.message || 'Failed to remove item')
    }
  }
}
</script>

<style scoped>
.staggered-list-enter-active,
.staggered-list-leave-active { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.staggered-list-enter-from,
.staggered-list-leave-to { opacity: 0; transform: translateY(50px) scale(0.9); }

.skeleton {
  position: relative;
  overflow: hidden;
  background: linear-gradient(90deg, rgba(71, 85, 105, 0.32) 25%, rgba(148, 163, 184, 0.18) 50%, rgba(71, 85, 105, 0.32) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.35s infinite linear;
}

.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent);
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }

  100% {
    background-position: 200% 0;
  }
}
</style>