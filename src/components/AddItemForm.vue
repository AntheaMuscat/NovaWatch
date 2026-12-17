<template>
  <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
    <h4 class="mb-6 text-2xl font-bold text-white">Add New Item to Catalogue</h4>

    <div class="grid gap-8 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <form @submit.prevent="submitForm" class="space-y-4">
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-semibold text-slate-200">Category <span class="text-rose-300">*</span></label>
              <select v-model="form.category" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
                <option value="Movie">Movie</option>
                <option value="TV Show">TV Show</option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label class="mb-2 block text-sm font-semibold" :class="v$.title.$error ? 'text-rose-300' : 'text-slate-200'">Title <span class="text-rose-300">*</span></label>
              <input v-model.trim="form.title" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" :class="{ 'ring-2 ring-rose-400/40': v$.title.$error }">
              <div v-if="v$.title.$error" class="mt-2 text-sm text-rose-300">{{ v$.title.$errors[0].$message }}</div>
            </div>

            <div class="sm:col-span-2">
              <label class="mb-2 block text-sm font-semibold" :class="v$.posterUrl.$error ? 'text-rose-300' : 'text-slate-200'">Poster URL <span class="text-rose-300">*</span></label>
              <input v-model.trim="form.posterUrl" type="url" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" :class="{ 'ring-2 ring-rose-400/40': v$.posterUrl.$error }">
              <div v-if="v$.posterUrl.$error" class="mt-2 text-sm text-rose-300">{{ v$.posterUrl.$errors[0].$message }}</div>
            </div>

            <div>
              <label class="mb-2 block text-sm font-semibold" :class="v$.year.$error ? 'text-rose-300' : 'text-slate-200'">Year <span class="text-rose-300">*</span></label>
              <input v-model.trim="form.year" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" :class="{ 'ring-2 ring-rose-400/40': v$.year.$error }">
              <div v-if="v$.year.$error" class="mt-2 text-sm text-rose-300">{{ v$.year.$errors[0].$message }}</div>
            </div>

            <div>
              <label class="mb-2 block text-sm font-semibold" :class="v$.rating.$error ? 'text-rose-300' : 'text-slate-200'">Rating (+) <span class="text-rose-300">*</span></label>
              <input v-model="form.rating" type="number" step="0.1" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" :class="{ 'ring-2 ring-rose-400/40': v$.rating.$error }">
              <div v-if="v$.rating.$error" class="mt-2 text-sm text-rose-300">{{ v$.rating.$errors[0].$message }}</div>
            </div>

            <div class="sm:col-span-2">
              <label class="mb-2 block text-sm font-semibold" :class="v$.genre.$error ? 'text-rose-300' : 'text-slate-200'">Genre <span class="text-rose-300">*</span></label>
              <input v-model.trim="form.genre" type="text" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30" :class="{ 'ring-2 ring-rose-400/40': v$.genre.$error }">
              <div v-if="v$.genre.$error" class="mt-2 text-sm text-rose-300">{{ v$.genre.$errors[0].$message }}</div>
            </div>

            <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Total Episodes</label>
              <input v-model="form.totalEpisodes" type="number" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
            </div>

            <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
              <label class="mb-2 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-200">
                <input v-model="form.isFinished" type="checkbox" class="h-4 w-4 rounded border-slate-600 bg-slate-800 text-cyan-400 focus:ring-cyan-400/40">
                This show has finished airing
              </label>
            </div>

            <div class="sm:col-span-2" v-if="form.category === 'TV Show'">
              <label class="mb-2 block text-sm font-semibold text-slate-200">Next Episode Date</label>
              <input v-model="form.nextEpisodeDate" type="date" :disabled="form.isFinished" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition disabled:cursor-not-allowed disabled:opacity-60 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30">
              <p v-if="form.isFinished" class="mt-2 text-xs text-slate-400">Next episode date is disabled because this show is marked as finished.</p>
            </div>
          </div>

          <button type="submit" class="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60" :disabled="v$.$invalid || isSubmitting">
            {{ isSubmitting ? 'Adding Item...' : 'Add Item to Catalogue' }}
          </button>
        </form>
      </div>

      <div class="flex flex-col items-center justify-start text-center lg:col-span-5 lg:pt-2">
        <label class="mb-3 block text-sm font-semibold text-slate-200">Poster Preview</label>
        <img 
          :src="form.posterUrl || placeholderUrl" 
          class="max-h-[420px] w-full rounded-2xl border-4 border-sky-400 object-cover shadow-lg shadow-sky-950/30"
          @error="handleImageError"
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import useVuelidate from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { useItemsStore } from '../stores/useItemsStore'
import { useUiStore } from '../stores/useUiStore'

const itemsStore = useItemsStore()
const router = useRouter()
const uiStore = useUiStore()

// Reactive object storing form inputs.
const form = reactive({
  category: 'Movie',
  title: '',
  posterUrl: '',
  year: '',
  rating: 0,
  genre: '',
  totalEpisodes: null,
  nextEpisodeDate: '',
  isFinished: false
})

const placeholderUrl = 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'

//validation
const rules = {
  title: { required },
  posterUrl: { required },
  year: { required },
  rating: { required },
  genre: { required }
}

const v$ = useVuelidate(rules, form)

const isSubmitting = ref(false)

//if poster image fails to load, replace it with a placeholder image
const handleImageError = (e) => {
  e.target.src = placeholderUrl
}

const submitForm = async () => {
  await v$.value.$validate()
  if (v$.value.$error) return

  isSubmitting.value = true

  try {
    // Prepare form data
    // For TV Shows, if it's marked as finished, we set nextEpisodeDate to an empty string
    const normalizedForm = {
      ...form,
      isFinished: form.category === 'TV Show' ? !!form.isFinished : false,
      nextEpisodeDate: form.category === 'TV Show' && !form.isFinished ? form.nextEpisodeDate : ''
    }

    // Create final data object with timestamp
    const itemData = {
      ...normalizedForm,
      addedAt: new Date().toISOString()
    }

    await itemsStore.addItem(itemData)
    uiStore.success('Item added successfully to the catalogue!')

    // Reset form
    Object.assign(form, {
      title: '', posterUrl: '', year: '', rating: 0, genre: '',
      totalEpisodes: null, nextEpisodeDate: '', isFinished: false
    })

    router.push('/movies')
  } catch (err) {
    uiStore.error('Error: ' + err.message)
  } finally {
    isSubmitting.value = false
  }
}
</script>