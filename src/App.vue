<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main class="mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 lg:px-8">
      <!-- Use a transition for route changes
       The key is set to route.fullPath to ensure the transition runs on every route change-->
      <router-view v-slot="{ Component, route }">
        <Transition name="page" mode="out-in" appear>
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </router-view>
    </main>
    <EditModal />
    <UiToastContainer />
    <UiConfirmDialog />
  </div>
</template>

<script setup>
import { watch } from 'vue'
import Navbar from './components/Navbar.vue'
import EditModal from './components/EditModal.vue'
import UiToastContainer from './components/UiToastContainer.vue'
import UiConfirmDialog from './components/UiConfirmDialog.vue'
import { useAuthStore } from './services/useAuthStore'
import { useItemsStore } from './stores/useItemsStore'

const authStore = useAuthStore()
const itemsStore = useItemsStore()

// Watch for changes in the authenticated user's UID and fetch their items if they are not an admin
watch(
  () => authStore.user?.uid,
  (uid) => {
    if (uid && !authStore.isAdmin) {
      itemsStore.fetchUserItems(uid)
    }
  },
  { immediate: true }
)
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.32s ease, transform 0.32s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.985);
}
</style>