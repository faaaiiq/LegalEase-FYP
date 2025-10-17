<template>
  <div class="container-fluid">
    <h3 class="h-futuristic">Upload Documents</h3>
    <div class="card-glass mt-3">
      <p class="small text-muted">Upload PDFs or Word files to add to the corpus.</p>

      <form @submit.prevent="doUpload">
        <div class="mb-3">
          <input type="file" @change="onFile" class="form-control" />
        </div>
        <div class="mb-3">
          <input v-model="title" class="form-control" placeholder="Document title" />
        </div>
        <button class="btn btn-accent w-100 w-sm-auto">Upload</button>
      </form>

      <div v-if="msg" class="mt-3">
        <div class="alert alert-success">{{msg}}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const file = ref(null)
const title = ref('')
const msg = ref('')
function onFile(e){ file.value = e.target.files[0] }
function doUpload(){
  // Mock upload
  if(!file.value) { msg.value = 'Please pick a file.'; return }
  msg.value = `Uploaded "${title.value||file.value.name}" (mock).`
  setTimeout(()=> msg.value='', 4000)
}
</script>
