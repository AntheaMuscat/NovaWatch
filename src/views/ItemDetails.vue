<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-slate-950/40">
      <div class="grid gap-0 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <img :src="item.posterUrl" :alt="item.title || 'Item image'" class="h-full w-full object-cover lg:min-h-[34rem]" />
        </div>
        <div class="lg:col-span-8 p-6 sm:p-8">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 class="text-3xl font-bold text-white">{{ item.title }}</h3>
              <p class="mt-2 text-sm text-slate-400">Detailed overview and watch information</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-200">{{ item.category || 'N/A' }}</span>
              <span class="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">Rating {{ ratingWithPlus }}</span>
            </div>
          </div>

          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-slate-700/70 bg-slate-950/30 p-4">
              <p class="text-xs uppercase tracking-wide text-slate-400">Year</p>
              <p class="mt-1 text-lg font-semibold text-slate-100">{{ item.year || 'N/A' }}</p>
            </div>
            <div class="rounded-2xl border border-slate-700/70 bg-slate-950/30 p-4">
              <p class="text-xs uppercase tracking-wide text-slate-400">Genre</p>
              <p class="mt-1 text-lg font-semibold text-slate-100">{{ trimmedGenre || 'N/A' }}</p>
              <p v-if="trimmedGenre" class="mt-1 text-xs text-slate-400">{{ lowerGenre }} · {{ shortGenre }}</p>
            </div>
          </div>

          <div class="mt-6 rounded-2xl border border-slate-700/70 bg-slate-950/30 p-5">
            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt class="text-slate-400">Category</dt>
                <dd class="mt-1 font-medium text-slate-100">{{ item.category || 'N/A' }}</dd>
              </div>
              <div>
                <dt class="text-slate-400">Rating</dt>
                <dd class="mt-1 font-medium text-sky-300">{{ ratingWithPlus }}</dd>
              </div>

              <div v-if="showUserMeta">
                <dt class="text-slate-400">Status</dt>
                <dd class="mt-1 font-medium text-slate-100">{{ item.status || 'N/A' }}</dd>
              </div>

              <div v-if="showUserMeta && item.category === 'TV Show'">
                <dt class="text-slate-400">Progress</dt>
                <dd class="mt-1 font-medium text-slate-100">
                  {{ item.watchedEpisodes }} / {{ item.totalEpisodes }} episodes
                  <span class="text-slate-400">({{ progressPercent }}%)</span>
                </dd>
              </div>

              <div v-if="item.category === 'TV Show'" class="sm:col-span-2">
                <dt class="text-slate-400">Next Episode</dt>
                <dd class="mt-1 font-medium text-slate-100">{{ nextEpisodeText }}</dd>
              </div>
            </dl>
          </div>

          <div v-if="!showUserMeta && !authStore.isAdmin" class="mt-6 flex flex-wrap items-center gap-3">
            <button
              v-if="authStore.isLoggedIn"
              :disabled="isAlreadyInMyList"
              @click="openAddModal"
              class="inline-flex items-center rounded-xl px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-80"
              :class="isAlreadyInMyList ? 'border border-slate-700 bg-slate-800 text-slate-300 shadow-inner shadow-slate-950/30' : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300 shadow-lg shadow-emerald-950/20'"
            >
              {{ isAlreadyInMyList ? 'Added' : '+ Add' }}
            </button>
            <p v-else class="text-sm text-slate-400">Log in to add this title to your list.</p>
          </div>
        </div>
      </div>
    </div>

    <AddToMyListModal ref="addModal" :item="item" @added="refreshListState" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { database } from '../services/firebase'
import { doc, getDoc } from 'firebase/firestore'
import { useAuthStore } from '../services/useAuthStore'
import { useItemsStore } from '../stores/useItemsStore'
import AddToMyListModal from '../components/AddToMyListModal.vue'

const route = useRoute() // get current route
const item = ref({}) // store item details
// check if this details page was opend frok my list page 
const showUserMeta = computed(() => route.query.from === 'mylist')
const authStore = useAuthStore()
const itemsStore = useItemsStore()
const addModal = ref(null)

// check if already added to user list
const isAlreadyInMyList = computed(() => {
  if (!authStore.isLoggedIn || authStore.isAdmin || showUserMeta.value) return false

  return itemsStore.userItems.some(userItem =>
    userItem.category === item.value.category &&
    userItem.title === item.value.title &&
    userItem.year === item.value.year
  )
})

// open the add to my list modal
const openAddModal = () => {
  if (isAlreadyInMyList.value) return
  addModal.value?.open()
}

// Called after an item is added to the lsit
const refreshListState = () => {
  // The shared userItems real-time listener updates the button state automatically
}

onMounted(async () => {
  //if opeend from my lsit page read from userItems 
  // otherwise read from main cataolgue
  const collectionName = showUserMeta.value ? 'userItems' : 'items'
  // get item details from Firestore using the id from the route params
  const snap = await getDoc(doc(database, collectionName, String(route.params.id)))
  // store the document data and include the Firestore document ID
  item.value = snap.exists() ? { id: snap.id, ...snap.data() } : {}
}) 

const progressPercent = computed(() => { // calculate watched episodes percentage
  const w = item.value.watchedEpisodes || 0
  const t = item.value.totalEpisodes || 1 // avoid division by zero
  return Math.round((w / t) * 100)
})

const trimmedGenre = computed(() => (item.value.genre || '').trim()) // remove extra spaces
const lowerGenre = computed(() => (trimmedGenre.value || '').toLowerCase()) // lowercase genre
const shortGenre = computed(() => (lowerGenre.value || '').substring(0, 3)) // first 3 letters

const ratingWithPlus = computed(() => { // format rating with plus sign
  const rating = item.value.rating
  return rating != null && rating !== '' ? `+${rating}` : '+0'
})

const nextEpisodeText = computed(() => {
  if (item.value.isFinished) return 'Finished airing'

  const raw = item.value.nextEpisodeDate
  if (!raw) return 'Date not set'

  // get today's date at midnight
  const today = new Date()
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const target = new Date(`${raw}T00:00:00`)
  const msPerDay = 1000 * 60 * 60 * 24
  // calculate difference in days between now and target date
  const diffDays = Math.ceil((target - now) / msPerDay)

  if (diffDays > 1) return `${diffDays} days remaining`
  if (diffDays === 1) return '1 day remaining'
  if (diffDays === 0) return 'Airs today'
  return `Aired ${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? '' : 's'} ago`
})
</script>

<style scoped>
</style>
