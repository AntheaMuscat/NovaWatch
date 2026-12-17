<template>
  <div class="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 lg:px-8">
    <AddItemForm />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AddItemForm from '../components/AddItemForm.vue'
import { useAuthStore } from '../services/useAuthStore'

const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  if (!authStore.isAdmin) {
    router.push('/movies')
  }
})
</script>

<style scoped>
</style>