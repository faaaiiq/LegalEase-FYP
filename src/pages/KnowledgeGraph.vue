<!-- filepath: legal-ease-frontend-full/src/pages/KnowledgeGraph.vue -->
<template>
   <h3 class="h-futuristic">Knowledge Graph</h3>
    <div class="card-glass mt-3" style="background:transparent; box-shadow:0 4px 24px rgba(35,41,70,0.10);">
      <p class="text-muted">Interactive visualization placeholder. Integrate vis-network / cytoscape / neo4j here.</p>
      <div style="height:420px; border-radius:10px; overflow:hidden; background:transparent; display:flex; align-items:center; justify-content:center">
      <div
        style="height:420px; border-radius:10px; overflow:hidden; background:transparent; display:flex; align-items:center; justify-content:center"
      >
        <svg :width="width" :height="height" style="display:block; margin:auto;">
          <line
            v-for="(edge, i) in edges"
            :key="'e'+i"
            :x1="nodes[edge[0]].x"
            :y1="nodes[edge[0]].y"
            :x2="nodes[edge[1]].x"
            :y2="nodes[edge[1]].y"
            stroke="#bfa76a"
            stroke-width="2"
            opacity="0.5"
          />
          <circle
            v-for="(node, i) in nodes"
            :key="'n'+i"
            :cx="node.x"
            :cy="node.y"
            r="18"
            fill="#232946"
            stroke="#bfa76a"
            stroke-width="3"
          />
          <text
            v-for="(node, i) in nodes"
            :key="'t'+i"
            :x="node.x"
            :y="node.y+6"
            text-anchor="middle"
            font-size="14"
            fill="#bfa76a"
            font-family="Inter, Roboto, Arial, sans-serif"
          >{{ String.fromCharCode(65 + i) }}</text>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const width = 380
const height = 380
const nodeCount = 6
const nodes = ref([])
const edges = ref([])

function randomPos(radius, w, h) {
  // Keep nodes within bounds
  return {
    x: Math.random() * (w - 2 * radius) + radius,
    y: Math.random() * (h - 2 * radius) + radius
  }
}

onMounted(() => {
  // Generate random nodes
  nodes.value = Array.from({ length: nodeCount }, () => randomPos(30, width, height))
  // Generate random edges
  edges.value = []
  for (let i = 0; i < nodeCount; i++) {
    let j = Math.floor(Math.random() * nodeCount)
    if (i !== j) edges.value.push([i, j])
  }
})
</script>
