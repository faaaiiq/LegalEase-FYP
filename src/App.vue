<template>
  <div id="app" class="app-root">
    <!-- Fixed Header -->
    <Topbar @toggle="mobileOpen = !mobileOpen" @toggleSidebar="toggleSidebar" />

    <div class="main-layout">
      <!-- Desktop Sidebar: Toggle visibility using the sidebarOpen state -->
      <transition name="slide-left">
        <Sidebar v-if="sidebarOpen" class="sidebar-fixed" />
      </transition>

      <!-- Scrollable Content Area -->
      <main class="content-area content-surface">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Mobile Sidebar Drawer (Optional if still needed) -->
    <transition name="slide-left">
      <aside v-if="mobileOpen" class="sidebar sidebar-drawer d-lg-none">
        <Sidebar />
      </aside>
    </transition>

    <div
      v-if="mobileOpen"
      class="drawer-backdrop d-lg-none"
      @click="mobileOpen = false"
    ></div>

    <!-- Fixed Footer -->
    <FooterBar class="footer-fixed" />
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Topbar from './components/Topbar.vue'
import FooterBar from './components/FooterBar.vue'
import { ref } from 'vue'

const mobileOpen = ref(false)
const sidebarOpen = ref(true) // For desktop

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<style>
/* Use global background and overlay from styles.css; avoid overriding here */
:global(html, body) {
  margin: 0;
  padding: 0;
  height: 100%;
  color: #f8f9fa;
  font-family: 'Inter', sans-serif;
  overflow: auto;
}

/* ===== ROOT CONTAINER ===== */
.app-root {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

/* ===== MAIN LAYOUT ===== */
.main-layout {
  display: flex;
  flex: 1;
  margin-top: 100px;
  /* Topbar height */
  gap: 0rem; /* Space between sidebar and content */
  overflow: visible;
}

/* ===== SIDEBAR FIXED ===== */
.sidebar-fixed {
  width: 250px; /* Standard sidebar width */
  height: 100vh; /* Full viewport height */
  padding: 1.5rem 1rem; /* Consistent padding */
  background: linear-gradient(180deg, #232946 80%, #121629 100%); /* Gradient background */
  border-right: 1px solid rgba(255, 255, 255, 0.08); /* Subtle border */
  box-shadow: 2px 0 16px rgba(35, 41, 70, 0.12); /* Soft shadow */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: 1;
  transition: box-shadow 0.4s ease, background 0.4s ease;
}

/* Remove space between navigation items */
.nav-link {
  color: #cfd9e9;
  text-decoration: none;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  /* Removed margin-bottom */
  margin: 0; /* No space between items */
  transition: all 0.25s ease;
}

.nav-link.router-link-active,
.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  transform: translateX(4px);
}
/* ===== CONTENT AREA ===== */
.content-area {
  flex: 1 1 0;
  /* Let the page (body) handle scrolling */
  overflow-y: visible;
  margin-bottom: 60px;
  height: auto;
  overflow-x: hidden;
  padding: 2rem;
  scroll-behavior: smooth;
  width: 100%;
}

.content-surface {
  background: linear-gradient(180deg, rgba(2, 8, 23, 0.55), rgba(3, 10, 24, 0.35));
  backdrop-filter: blur(6px);
}

/* Avoid overlap with fixed sidebar on desktop */
@media (min-width: 992px) {
  .content-area {
    padding-left: 70px;
  }
}

/* ===== FOOTER ===== */
.footer-fixed {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 60px;
  background: rgba(10, 15, 30, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #a0aec0;
  font-size: 0.9rem;
}

/* ===== TRANSITIONS ===== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.35s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.7s cubic-bezier(0.23, 1, 0.32, 1);
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
}

.slide-left-enter-active, .slide-left-leave-active {
  transition: all 0.7s cubic-bezier(0.23, 1, 0.32, 1);
}
.slide-left-enter-from, .slide-left-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}
.slide-left-enter-to, .slide-left-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>
