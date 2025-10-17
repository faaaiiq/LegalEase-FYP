<template>
  <div class="container-fluid">
    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-start gap-3">
      <div>
        <h3 class="h-futuristic">{{caseData.title}}</h3>
        <div class="text-muted small">Citation: <span class="mono">{{caseData.id}}</span> • Year {{caseData.year}}</div>
      </div>
      <div>
        <button class="btn btn-outline-light">Export PDF</button>
      </div>
    </div>

    <div class="mt-3 card-glass">
      <h6>Summary</h6>
      <p>{{caseData.summary}}</p>
    </div>

    <div class="mt-3 card-glass">
      <h6>Full Text</h6>
      <pre class="mono" style="white-space:pre-wrap">{{caseData.fulltext}}</pre>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const caseData = ref({ id: route.params.id || 'C-UNKNOWN', title:'Loading...', year:2022, summary:'', fulltext:'' })

onMounted(()=>{
  // Mock load
  caseData.value = {
    id: route.params.id || 'C-2025-001',
    title: route.params.id ? 'Loaded: '+route.params.id : 'State vs. Khan',
    year:2023,
    summary: 'Detailed factual matrix and judgment summary for the case.',
    fulltext: 'Full judgment text would be shown here. Replace with real PDF/pdf.js viewer when integrated.'
  }
})
</script>
