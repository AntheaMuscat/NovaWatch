<template>
  <LoadingShimmerHome v-if="isLoading" />

  <section v-else class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="overflow-hidden rounded-[2rem] border border-slate-800 bg-cover bg-center bg-no-repeat shadow-2xl shadow-slate-950/50" :style="bannerStyle">
      <div class="grid gap-8 bg-slate-950/70 px-6 py-10 backdrop-blur-sm lg:grid-cols-12 lg:px-10 lg:py-14">
        <div class="lg:col-span-7">
          <span class="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">Your watchlist, upgraded</span>
          <h1 class="mt-5 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">Keep track of every movie and show in one slick dashboard.</h1>
          <p class="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">NovaWatch helps you discover new titles, manage your personal list, and keep up with your favorite series without losing track of what’s next.</p>

          <div class="mt-8 flex flex-wrap gap-3">
            <router-link to="/movies" class="rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300">Browse Movies</router-link>
            <router-link to="/tvshows" class="rounded-xl border border-slate-600 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">Browse TV Shows</router-link>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Discover</p>
              <p class="mt-2 text-2xl font-bold text-white">Curated</p>
              <p class="mt-1 text-sm text-slate-300">Clean browsing with a cinematic look.</p>
            </div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Track</p>
              <p class="mt-2 text-2xl font-bold text-white">Smart</p>
              <p class="mt-1 text-sm text-slate-300">Keep your movies and shows organized.</p>
            </div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Next</p>
              <p class="mt-2 text-2xl font-bold text-white">Up to Date</p>
              <p class="mt-1 text-sm text-slate-300">See what’s coming next in your series.
              </p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-[1.75rem] border border-slate-800 bg-slate-950/60 p-5 shadow-xl shadow-slate-950/40">
            <div class="flex items-center justify-between gap-3">
              <div>
                <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Featured now</p>
                <h2 class="mt-1 text-2xl font-bold text-white">From the catalogue</h2>
              </div>
              <div class="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-200">Live</div>
            </div>

            <div class="mt-5 space-y-4">
              <div v-for="item in featuredItems" :key="item.id" class="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                <img :src="item.posterUrl || placeholderUrl" :alt="item.title" class="h-20 w-14 rounded-xl object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate font-semibold text-white">{{ item.title }}</p>
                  <p class="text-xs text-slate-400">{{ item.category }} • {{ item.year }} • +{{ item.rating || 0 }}</p>
                </div>
                <router-link :to="{ path: `/details/${item.id}` }" class="rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-300">Explore</router-link>
              </div>

              <p v-if="!featuredItems.length" class="rounded-2xl border border-dashed border-slate-700 px-4 py-6 text-sm text-slate-400">
                Loading featured titles...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-2">
      <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-bold text-white">Featured Movies</h3>
          <router-link to="/movies" class="text-sm font-semibold text-sky-300 transition hover:text-sky-200">See all</router-link>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <router-link
            v-for="movie in featuredMovies"
            :key="movie.id"
            :to="{ path: `/details/${movie.id}` }"
            class="group rounded-2xl border border-slate-800 bg-slate-950/60 p-2 transition hover:border-sky-400/50"
          >
            <div class="aspect-square overflow-hidden rounded-xl">
              <img :src="movie.posterUrl || placeholderUrl" :alt="movie.title" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
            </div>
            <p class="mt-2 truncate text-sm font-semibold text-white">{{ movie.title }}</p>
            <p class="text-xs text-slate-400">{{ movie.year }} • +{{ movie.rating || 0 }}</p>
          </router-link>
        </div>
      </div>

      <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
        <div class="flex items-center justify-between">
          <h3 class="text-xl font-bold text-white">Featured TV Shows</h3>
          <router-link to="/tvshows" class="text-sm font-semibold text-sky-300 transition hover:text-sky-200">See all</router-link>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <router-link
            v-for="show in featuredShows"
            :key="show.id"
            :to="{ path: `/details/${show.id}` }"
            class="group rounded-2xl border border-slate-800 bg-slate-950/60 p-2 transition hover:border-cyan-400/50"
          >
            <div class="aspect-square overflow-hidden rounded-xl">
              <img :src="show.posterUrl || placeholderUrl" :alt="show.title" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
            </div>
            <p class="mt-2 truncate text-sm font-semibold text-white">{{ show.title }}</p>
            <p class="text-xs text-slate-400">{{ show.year }} • +{{ show.rating || 0 }}</p>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useItemsStore } from '../stores/useItemsStore'
import LoadingShimmerHome from '../components/LoadingShimmerHome.vue'

const itemsStore = useItemsStore()
const isLoading = ref(true) // for shimmer effect

const placeholderUrl = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'

// get first 4 movies from catalogue to feature on homepage
const featuredMovies = computed(() =>
  itemsStore.items.filter(item => item.category === 'Movie').slice(0, 4)
)

// get first 4 shows from catalogue to feature on homepage
const featuredShows = computed(() =>
  itemsStore.items.filter(item => item.category === 'TV Show').slice(0, 4)
)

// combine featured movies and shows, limit to 3 total for homepage banner
const featuredItems = computed(() => [
  ...featuredMovies.value.slice(0, 1),
  ...featuredShows.value.slice(0, 2)
].slice(0, 3))

onMounted(async () => {
  // show shimmer effect on page load until items are fetched
  isLoading.value = true

  try {
    await itemsStore.fetchAllItems()
  } finally {
    isLoading.value = false
  }
})

onUnmounted(() => {
  itemsStore.stopItemsListener() // stop real-time listener
})

const bannerStyle = {
  backgroundImage: "linear-gradient(rgba(2, 6, 23, 0.35), rgba(2, 6, 23, 0.82)), url('https://m.media-amazon.com/images/I/811Xdr9JaGL._AC_UF894,1000_QL80_.jpg')"
}
</script>
