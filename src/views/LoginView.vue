<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../auth'

const router = useRouter()
const route = useRoute()
const email = ref('')
const password = ref('')
const error = ref('')
const submitting = ref(false)

async function submit() {
  error.value = ''
  submitting.value = true
  try {
    if (!await login(email.value.trim(), password.value)) {
      error.value = 'Akun ini belum diberi akses admin.'
      return
    }
    router.replace(typeof route.query.redirect === 'string' ? route.query.redirect : '/')
  } catch (e) {
    error.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <form class="card login-card" @submit.prevent="submit">
      <h1>Masuk</h1>
      <p class="muted">Masuk untuk membuat, mengedit, dan melihat hasil kuesioner.</p>

      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <label class="field">
        <span class="label">Email</span>
        <input v-model="email" class="input" type="email" autocomplete="username" required autofocus />
      </label>
      <label class="field">
        <span class="label">Password</span>
        <input v-model="password" class="input" type="password" autocomplete="current-password" required />
      </label>
      <button class="btn btn-primary" :disabled="submitting">Masuk</button>
    </form>
  </div>
</template>