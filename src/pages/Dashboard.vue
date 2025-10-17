<template>
  <div class="container-fluid">
    <h3 class="h-futuristic">Dashboard</h3>
    <div class="row g-3 mt-2">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card-glass">
          <h6>Active Projects</h6>
          <p class="mono">3</p>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card-glass">
          <h6>Pending Uploads</h6>
          <p class="mono">1</p>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card-glass">
          <h6>AI Credits</h6>
          <p class="mono">1,250</p>
        </div>
      </div>
    </div>

    <div class="mt-3 card-glass">
      <h6>Recent Cases</h6>
      <div class="row g-3">
        <div class="col-12 col-lg-6" v-for="c in cases" :key="c.id">
          <div class="card-glass mb-3">
            <strong>{{c.title}}</strong>
            <div class="text-muted small">{{c.summary}}</div>
            <div class="mt-2 d-flex justify-content-between">
              <small class="text-muted">{{c.year}}</small>
              <router-link :to="{name:'CaseDetail', params:{id:c.id}}">Open</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const cases = [
  { id:'C-2025-001', title:'State vs. Khan', summary:'Property dispute over coastal land.', year:2023 },
  { id:'C-2024-112', title:'Ali vs. Transport Authority', summary:'License denial & judicial review.', year:2021 }
]
</script>
