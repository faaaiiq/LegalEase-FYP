import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Dashboard from '../pages/Dashboard.vue'
import Search from '../pages/Search.vue'
import CaseDetail from '../pages/CaseDetail.vue'
import Briefs from '../pages/Briefs.vue'
import KnowledgeGraph from '../pages/KnowledgeGraph.vue'
import Upload from '../pages/Upload.vue'
import Annotations from '../pages/Annotations.vue'
import Workspace from '../pages/Workspace.vue'
import LLMChat from '../pages/LLMChat.vue'
import Profile from '../pages/Profile.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Admin from '../pages/Admin.vue'
import Settings from '../pages/Settings.vue'
import Notifications from '../pages/Notifications.vue'
import Help from '../pages/Help.vue'
import About from '../pages/About.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/search', name: 'Search', component: Search },
  { path: '/case/:id', name: 'CaseDetail', component: CaseDetail, props:true },
  { path: '/briefs', name: 'Briefs', component: Briefs },
  { path: '/knowledge', name: 'KnowledgeGraph', component: KnowledgeGraph },
  { path: '/upload', name: 'Upload', component: Upload },
  { path: '/annotations', name: 'Annotations', component: Annotations },
  { path: '/workspace', name: 'Workspace', component: Workspace },
  { path: '/llm-chat', name: 'LLMChat', component: LLMChat },
  { path: '/profile', name: 'Profile', component: Profile },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/admin', name: 'Admin', component: Admin }
  ,{ path: '/settings', name: 'Settings', component: Settings }
  ,{ path: '/notifications', name: 'Notifications', component: Notifications }
  ,{ path: '/help', name: 'Help', component: Help }
  ,{ path: '/about', name: 'About', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
