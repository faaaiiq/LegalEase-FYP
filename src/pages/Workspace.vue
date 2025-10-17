<template>
  <div>
    <h3 class="h-futuristic">Workspace</h3>
    <div class="card-glass mt-3">
      <p class="small text-muted">Collaborative area: briefs, comments, and tasks.</p>
      <div class="d-flex gap-2">
        <textarea class="form-control" placeholder="Draft notes..." v-model="text"></textarea>
        <div style="width:240px">
          <button class="btn btn-accent w-100 mb-2">Save Draft</button>
          <button class="btn btn-outline-light w-100">Share</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const text = ref('')
</script>
