<template>
  <div>
    <h3 class="h-futuristic">Profile</h3>
    <div class="card-glass mt-3 d-flex gap-3">
      <div style="width:120px">
        <div class="logo" style="width:100px;height:100px;border-radius:12px;font-size:20px">LE</div>
      </div>
      <div class="flex-grow-1">
        <h5>{{user?.name || 'Guest'}}</h5>
        <div class="small text-muted mono">{{user?.email || 'Not signed in'}}</div>
        <div class="mt-2">
          <button class="btn btn-outline-light me-2" @click="logout">Logout</button>
          <button class="btn btn-accent">Edit</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../store'
const auth = useAuthStore()
const user = auth.user
function logout(){ auth.logout(); location.href = '/login' }
</script>
