<template>
  <div class="container-fluid">
    <h3 class="h-futuristic">Search Cases</h3>
    <div class="card-glass mt-3">
      <form @submit.prevent="doSearch" class="d-flex flex-column flex-sm-row gap-2">
        <input v-model="q" class="form-control" placeholder="Search cases, judges, citations..." />
        <button class="btn btn-accent">Search</button>
      </form>

      <div class="mt-3">
        <div v-if="loading" class="text-center py-4">Loading...</div>
        <div v-else>
          <div v-if="results.length===0" class="text-muted">No results yet — try 'landmark property' or 'judicial review'</div>
          <div v-for="r in results" :key="r.id" class="card-glass mb-2">
            <div class="d-flex flex-column flex-sm-row justify-content-between gap-2">
              <div>
                <strong>{{r.title}}</strong>
                <div class="text-muted small">{{r.summary}}</div>
              </div>
              <div class="text-end">
                <div class="small text-muted">Year {{r.year}}</div>
                <router-link :to="{name:'CaseDetail', params:{id:r.id}}" class='btn btn-sm btn-link'>Open</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { searchCases } from '../services/api'

const q = ref('')
const results = ref([])
const loading = ref(false)

async function doSearch(){
  loading.value = true
  results.value = await searchCases(q.value)
  loading.value = false
}
</script>
