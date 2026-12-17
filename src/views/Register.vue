<template>
  <div class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
    <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
      <h2 class="mb-6 text-center text-3xl font-bold text-white">Register</h2>

      <form @submit.prevent="submitRegister" novalidate class="space-y-5">
              <!-- Email -->
              <div>
                <label class="mb-2 block text-sm font-semibold" :class="(v$.email.$error || authError) ? 'text-rose-300' : 'text-slate-200'">Email <span class="text-rose-300">*</span></label>
                  <input v-model.trim="email" @blur="v$.email.$touch()" type="email" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
                       :class="{ 'is-invalid': v$.email.$error || authError }" />
                <div v-if="v$.email.$error" class="mt-2 text-sm text-rose-300">
                  {{ v$.email.$errors[0].$message }}
                </div>
              </div>

              <!-- Password -->
              <div>
                <label class="mb-2 block text-sm font-semibold" :class="(v$.password.$error || authError) ? 'text-rose-300' : 'text-slate-200'">Password <span class="text-rose-300">*</span></label>
                  <input v-model="password" @blur="v$.password.$touch()" type="password" class="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
                       :class="{ 'is-invalid': v$.password.$error || authError }" />
                <div v-if="v$.password.$error" class="mt-2 text-sm text-rose-300">
                  {{ v$.password.$errors[0].$message }}
                </div>
              </div>

              <!-- Profile Image -->
              <div>
                <label class="mb-2 block text-sm font-semibold" :class="imageError ? 'text-rose-300' : 'text-slate-200'">Profile Picture <span class="text-rose-300">*</span></label>
                <input type="file" accept="image/*" @change="handleImageSelect" class="block w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-200 file:mr-4 file:rounded-lg file:border-0 file:bg-sky-400 file:px-4 file:py-2 file:font-semibold file:text-slate-950 hover:file:bg-sky-300" :class="{ 'is-invalid': imageError }" />
                <div v-if="imageError" class="mt-2 text-sm text-rose-300">{{ imageError }}</div>
                <div v-if="previewUrl" class="mt-4 flex justify-center">
                  <img :src="previewUrl" alt="Preview" class="max-h-52 rounded-2xl border border-slate-700 shadow-lg shadow-slate-950/30" />
                </div>
              </div>

              <div v-if="authError" class="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-300">
                {{ authError }}
              </div>

              <button type="submit" class="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60" :disabled="v$.$invalid || isSubmitting || !previewUrl">
                {{ isSubmitting ? 'Registering...' : 'Register' }}
              </button>
      </form>

      <p class="mt-5 text-center text-sm text-slate-300">
              Already have an account? 
        <router-link class="font-semibold text-sky-300 hover:text-sky-200" to="/login">Login here</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import useVuelidate from '@vuelidate/core'
import { required, email as emailValidator, minLength } from '@vuelidate/validators'
import { useAuthStore } from '../services/useAuthStore'
import { useUiStore } from '../stores/useUiStore'

const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUiStore()

const email = ref('')
const password = ref('')
const selectedFile = ref(null)
const previewUrl = ref('')
const isSubmitting = ref(false)
const imageError = ref('')
const authError = ref('')

// Validation rules for the registration form
const rules = {
  email: { required, email: emailValidator },
  password: { required, minLength: minLength(6) }
}

const v$ = useVuelidate(rules, { email, password })

const handleImageSelect = (e) => {
  selectedFile.value = e.target.files[0] // store the selected file
  imageError.value = ''
  if (selectedFile.value) {
    // Generate a preview URL using FileReader
    const reader = new FileReader()
    reader.onload = (ev) => {
      previewUrl.value = ev.target.result  //  base64 string
    }
    // conver the fiel to base 64 string
    reader.readAsDataURL(selectedFile.value)
  } else {
    previewUrl.value = ''
  }
}

const submitRegister = async () => {
  authError.value = ''
  await v$.value.$validate()
  if (v$.value.$error) return
  if (!previewUrl.value) {
    imageError.value = 'Profile image is required'
    return
  }

  isSubmitting.value = true
  try {
    // Create Firebase Auth account and log in the user
    await authStore.register(email.value, password.value)

    // Save profile image (base64) to Firestore under the user's profile
    await authStore.saveProfileImage(previewUrl.value)

    uiStore.success('Registration successful! You are now logged in.')
    router.push('/movies')
  } catch (err) {
    authError.value = 'Registration failed. Please check your details and try again.'
    uiStore.error('Error: ' + err.message)
  } finally {
    isSubmitting.value = false
  }
}
</script>