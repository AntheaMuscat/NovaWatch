<template>
  <div class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
    <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
      <h2 class="mb-6 text-center text-3xl font-bold text-white">Login</h2>

      <form @submit.prevent="submitLogin" novalidate class="space-y-5">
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

              <div v-if="authError" class="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-300">
                {{ authError }}
              </div>

              <button type="submit" class="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60" :disabled="v$.$invalid || isSubmitting">
                {{ isSubmitting ? 'Logging in...' : 'Login' }}
              </button>
      </form>

      <p class="mt-5 text-center text-sm text-slate-300">
              Don't have an account?
        <router-link class="font-semibold text-sky-300 hover:text-sky-200" to="/register">Register here</router-link>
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
const isSubmitting = ref(false)
const authError = ref('')

// Validation rules for the login form
const rules = {
  email: { required, email: emailValidator },
  password: { required, minLength: minLength(6) }
}

const v$ = useVuelidate(rules, { email, password })

// Handle form submission for login
const submitLogin = async () => {
  // Clear previous error messages
  authError.value = ''
  await v$.value.$validate()
  if (v$.value.$error) return

  isSubmitting.value = true
  try {
    // Log in the user using the auth store that uses Firebase Authentication
    await authStore.login(email.value, password.value)
    uiStore.success('Login successful!') // show success message
    router.push('/movies')
  } catch (err) {
    authError.value = 'Invalid credentials. Please check your email and password.'
    uiStore.error('Error: ' + err.message)
  } finally {
    isSubmitting.value = false
  }
}
</script>