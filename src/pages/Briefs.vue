<template>
  <div>
    <h3 class="h-futuristic">Briefs</h3>
    <div class="card-glass mt-3">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <strong>Your briefs</strong>
          <div class="small text-muted">Manage generated and manual briefs.</div>
        </div>
        <button class="btn btn-accent">New Brief</button>
      </div>

      <div class="mt-3">
        <div v-for="b in briefs" :key="b.id" class="card-glass mb-2">
          <div class="d-flex justify-content-between">
            <div>
              <strong>{{b.title}}</strong>
              <div class="text-muted small">{{b.date}}</div>
            </div>
            <div>
              <button class="btn btn-sm btn-link">Open</button>
              <button class="btn btn-sm btn-outline-light">Share</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const briefs = [
  { id:1, title:'Brief — State vs. Khan', date:'2025-09-01' },
  { id:2, title:'Brief — Ali vs Transport', date:'2024-11-09' }
]
</script>
