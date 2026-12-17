<template>
  <nav class="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/90 backdrop-blur-xl">
    <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
      <button
        v-if="showBack"
        @click="goBack"
        class="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300"
      >← Back</button>

      <router-link class="text-xl font-extrabold tracking-tight text-white transition hover:text-sky-300" to="/">
        Nova<span class="text-sky-400">Watch</span>
      </router-link>

      <button
        class="ml-auto inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-100 transition hover:border-sky-400 hover:text-sky-300 lg:hidden"
        type="button"
        @click="toggleCollapse"
        :aria-expanded="isMobileMenuOpen"
        aria-label="Toggle menu"
      >
        <span v-if="!isMobileMenuOpen" class="flex flex-col items-center justify-center">
          <span class="block h-0.5 w-5 bg-current"></span>
          <span class="mt-1 block h-0.5 w-5 bg-current"></span>
          <span class="mt-1 block h-0.5 w-5 bg-current"></span>
        </span>
        <span v-else class="text-lg leading-none">✕</span>
      </button>

      <div
        :class="isMobileMenuOpen ? 'block' : 'hidden'"
        class="w-full rounded-3xl border border-slate-800 bg-slate-900/95 p-4 shadow-2xl shadow-slate-950/40 lg:mt-0 lg:flex lg:w-auto lg:flex-1 lg:items-center lg:justify-end lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
      >
        <ul class="flex flex-col gap-3 lg:ml-auto lg:flex-row lg:items-center lg:gap-4">
          <li>
            <router-link @click="closeMobileMenu" :class="navLinkClass('/movies')" to="/movies">Discover Movies</router-link>
          </li>
          <li>
            <router-link @click="closeMobileMenu" :class="navLinkClass('/tvshows')" to="/tvshows">Discover TV Shows</router-link>
          </li>
          <li v-if="authStore.isLoggedIn && !authStore.isAdmin">
            <router-link @click="closeMobileMenu" :class="navLinkClass('/mylist')" to="/mylist">My List</router-link>
          </li>

          <template v-if="authStore.isLoggedIn">
            <li class="flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-2">
              <img :src="authStore.user?.profileImage" alt="Profile" class="h-7 w-7 rounded-full object-cover ring-1 ring-slate-200/40" />
              <span class="max-w-44 truncate text-sm text-sky-100" :title="authStore.user?.email">{{ authStore.user?.email }}</span>
              <span v-if="authStore.isAdmin" class="rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-slate-900">ADMIN</span>
            </li>

            <li v-if="authStore.isAdmin">
              <router-link @click="closeMobileMenu" :class="actionLinkClass('/add', 'bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300', 'border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-sm font-bold text-cyan-200')" to="/add">+ Add Item</router-link>
            </li>

            <li>
              <button @click="handleLogout" class="inline-flex items-center rounded-xl border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-rose-400 hover:text-rose-300">Logout</button>
            </li>
          </template>

          <template v-else>
            <li>
              <router-link @click="closeMobileMenu" :class="actionLinkClass('/login', 'border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-300', 'border border-sky-400/40 bg-sky-400/15 px-4 py-2 text-sm font-semibold text-sky-200')" to="/login">Login</router-link>
            </li>
            <li>
              <router-link @click="closeMobileMenu" :class="actionLinkClass('/register', 'bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-300', 'border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-sm font-bold text-emerald-200')" to="/register">Register</router-link>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../services/useAuthStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const isMobileMenuOpen = ref(false)

const showBack = computed(() => route.path !== '/')

// Css classes for nav links, with active state styling
const navLinkClass = (path) => {
  const active = route.path === path || route.path.startsWith(`${path}/`)
  return [
    'inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium transition',
    active
      ? 'bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/35 shadow-[0_0_0_1px_rgba(56,189,248,0.12)]'
      : 'text-slate-200 hover:text-sky-300 hover:bg-slate-800/60'
  ]
}

// Css classes for action links (like Add Item, Login, Register) with active state styling
const actionLinkClass = (path, inactiveClasses, activeClasses) => {
  const active = route.path === path || route.path.startsWith(`${path}/`)
  return [
    'inline-flex items-center rounded-xl transition',
    active ? activeClasses : inactiveClasses
  ]
}

const toggleCollapse = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const goBack = () => {
  // if brower history exists, go back.
  if (window.history.length > 2) {
    router.back()
    return
  }

  // if user on details page an no history then go to movies page
  if (route.path.startsWith('/details/')) {
    router.push('/movies')
    return
  }
  // deafult to home page
  router.push('/')
}

// Close mobile menu on route change (e.g. when user clicks a link)
watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})

const handleLogout = async () => {
  await authStore.logout()
  isMobileMenuOpen.value = false
  router.push('/login') // Redirect to login after logout, router will automatically react because of onAuthStateChanged
}
</script>

