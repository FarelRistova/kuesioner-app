import { computed, ref } from 'vue'
import { supabase } from './supabase'

const loggedIn = ref(false)

function isAdmin(session) {
  return session?.user?.app_metadata?.role === 'admin'
}

const authReady = supabase
  ? supabase.auth.getSession().then(({ data, error }) => {
      if (error) throw error
      loggedIn.value = isAdmin(data.session)
    })
  : Promise.resolve()

if (supabase) {
  supabase.auth.onAuthStateChange((_event, session) => {
    loggedIn.value = isAdmin(session)
  })
}

export const isLoggedIn = computed(() => loggedIn.value)

export async function initializeAuth() {
  await authReady
}

export async function login(email, password) {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.')

  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error

  if (!isAdmin(data.session)) {
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) throw signOutError
    loggedIn.value = false
    return false
  }

  loggedIn.value = true
  return true
}

export async function logout() {
  if (supabase) {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }
  loggedIn.value = false
}
