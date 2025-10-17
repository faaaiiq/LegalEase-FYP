<template>
  <div class="d-flex justify-content-center">
    <div style="max-width:520px">
      <div class="card-glass p-4">
        <h4>Create an account</h4>
        <form @submit.prevent="doRegister">
          <div class="mb-3"><input v-model="name" class="form-control" placeholder="Full name" /></div>
          <div class="mb-3"><input v-model="email" class="form-control" placeholder="Email" /></div>
          <div class="mb-3"><input v-model="pass" type="password" class="form-control" placeholder="Password" /></div>
          <button class="btn btn-accent w-100">Register</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../store'
const name = ref(''), email = ref(''), pass = ref('')
const auth = useAuthStore()
function doRegister(){
  if(email.value) { auth.login({ name: name.value || 'New User', email: email.value }); window.location.href='/dashboard' }
}
</script>
