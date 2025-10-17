import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  function login(userObj) {
    user.value = userObj
    localStorage.setItem('user', JSON.stringify(userObj))
  }
  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }
  return { user, login, logout }
})
