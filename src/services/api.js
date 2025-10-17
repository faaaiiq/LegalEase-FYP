import axios from 'axios'
const base = import.meta.env.VITE_API_BASE_URL || ''
const api = axios.create({ baseURL: base })

export async function searchCases(q){ 
  // mocked response for frontend demo
  if(!q) return []
  return [
    { id: 'C-2025-001', title: 'State vs. Khan', summary: 'Landmark property dispute ruling...', year:2023 },
    { id: 'C-2024-112', title: 'Ali vs. Transport Authority', summary: 'Administrative law case about licenses...', year:2021 }
  ]
}

export default api
