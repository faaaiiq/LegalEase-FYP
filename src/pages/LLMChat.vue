<template>
  <div class="container-fluid py-3">
    <!-- Header with Back -->
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h3 class="h-futuristic mb-0">AI Chat (LLM)</h3>
      <button class="btn btn-outline-secondary btn-sm" @click="$router.push({ name: 'Home' })">
        ← Back to Home
      </button>
    </div>

    <div class="card-glass mt-3">
      <div class="chat-window p-3" style="max-height: 70vh; overflow-y: auto;" ref="msgsEl">
        <!-- Chat Messages -->
        <div
          v-for="(m, idx) in messages"
          :key="idx"
          :class="['msg', m.role === 'user' ? 'text-end' : 'text-start']"
          class="mb-2"
        >
          <div
            :class="[
              'd-inline-block',
              'p-2',
              'rounded-3',
              m.role === 'user'
                ? 'bg-primary text-white'
                : 'bg-light text-dark border'
            ]"
            v-html="m.content"
          ></div>
        </div>
      </div>

      <!-- Input Form -->
      <form
        @submit.prevent="send"
        class="d-flex flex-column flex-sm-row gap-2 border-top p-3"
      >
        <input
          v-model="input"
          class="form-control"
          placeholder="Ask the AI: summarize, cite, or explain..."
        />
        <button class="btn btn-accent">Send</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted, nextTick } from 'vue'

const route = useRoute()
const input = ref('')
const messages = ref([
  {
    role: 'bot',
    content:
      '👋 Hello — I am your legal research assistant. Ask me to summarize a case or find related precedents.'
  }
])
const msgsEl = ref(null)

function scrollBottom() {
  nextTick(() => {
    if (msgsEl.value) msgsEl.value.scrollTop = msgsEl.value.scrollHeight
  })
}

onMounted(() => {
  scrollBottom()
  // If an action like "Summarize Case" or "Find Precedent" was passed
  const action = route.query.action
  if (action) {
    messages.value.push({
      role: 'bot',
      content: `<strong>Selected task:</strong> ${action}`
    })
    scrollBottom()
  }

  // If a case name was passed from brief analysis
  const caseName = route.query.case
  if (caseName) {
    messages.value.push({
      role: 'bot',
      content: `<em>Analyzing case:</em> <strong>${caseName}</strong>`
    })
    scrollBottom()
  }
})

async function send() {
  if (!input.value.trim()) return
  messages.value.push({ role: 'user', content: input.value })
  const prompt = input.value
  input.value = ''
  messages.value.push({ role: 'bot', content: 'Thinking...' })
  scrollBottom()

  // Mock AI reply
  setTimeout(() => {
    const idx = messages.value.findIndex((m) => m.content === 'Thinking...')
    if (idx >= 0) messages.value.splice(idx, 1)
    messages.value.push({
      role: 'bot',
      content: `<strong>AI:</strong> For your query "<em>${prompt}</em>":<br>The court held that the precedent applies under Section 21.<br><em>Suggested citation:</em> 2024 SCC 101.`
    })
    scrollBottom()
  }, 900)
}
</script>

<style scoped>
.chat-window::-webkit-scrollbar {
  width: 6px;
}
.chat-window::-webkit-scrollbar-thumb {
  background: rgba(150, 150, 150, 0.4);
  border-radius: 4px;
}
.h-futuristic {
  font-weight: 600;
  color: #00d4ff;
}
</style>
