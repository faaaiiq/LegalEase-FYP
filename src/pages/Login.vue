<template>
  <div class="d-flex justify-content-center">
    <div style="max-width:420px; width:100%">
      <div class="card-glass p-4">
        <h4>Sign in</h4>
        <form @submit.prevent="doLogin">
          <div class="mb-3"><input v-model="email" class="form-control" placeholder="Email" /></div>
          <div class="mb-3"><input v-model="pass" type="password" class="form-control" placeholder="Password" /></div>
          <button class="btn btn-accent w-100">Sign in</button>
        </form>
        <div class="mt-3 small text-muted">Demo credentials: <span class="mono">demo@legal.test / demo123</span></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../store'
const email = ref('')
const pass = ref('')
const auth = useAuthStore()

function doLogin(){
  // mock login
  if(email.value && pass.value){
    auth.login({ name: 'Demo User', email: email.value })
    window.location.href = '/dashboard'
  }
}
</script>
