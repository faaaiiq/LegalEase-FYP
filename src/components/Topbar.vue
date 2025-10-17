<template>
  <transition name="slide-fade">
    <nav class="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm fixed-top">
      <div class="container-fluid d-flex justify-content-between align-items-center topbar-container">
        
        <!-- Left Section -->
        <div class="d-flex align-items-center gap-3">
          <!-- Logo -->
          <router-link to="/" class="d-flex align-items-center">
            <img src="../assets/images/logolatestnobg.png" alt="LegalEase Logo" class="navbar-logo" />
          </router-link>
        </div>

        <!-- Right Section: Main Navigation + actions -->
        <div class="d-flex align-items-center gap-3">
          <!-- Main routes -->
          <div class="main-nav d-none d-md-flex align-items-center">
            <router-link class="toplink" to="/">Home</router-link>
            <router-link class="toplink" to="/dashboard">Dashboard</router-link>
            <router-link class="toplink" to="/search">Search</router-link>
            <router-link class="toplink" to="/briefs">Briefs</router-link>
            <router-link class="toplink" to="/knowledge">Knowledge</router-link>
            <router-link class="toplink" to="/workspace">Workspace</router-link>
            <router-link class="toplink" to="/llm-chat">AI Chat</router-link>
          </div>
          <!-- Sidebar Toggle Button -->
          <button @click="$emit('toggleSidebar')" class="sidebar-toggle-btn">
            ☰
          </button>

          <!-- Notifications -->
          <router-link
            to="/notifications"
            class="btn btn-sm btn-outline-light topbar-btn"
            title="Notifications"
          >
            🔔
          </router-link>

          <!-- Logout Icon -->
          <button
            class="btn btn-sm btn-outline-light topbar-btn"
            @click="logout"
            title="Logout"
          >
            <img
              src="data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='feather feather-log-out'%3e%3cpath d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'%3e%3c/path%3e%3cpolyline points='16 17 21 12 16 7'%3e%3c/polyline%3e%3cline x1='21' y1='12' x2='9' y2='12'%3e%3c/line%3e%3c/svg%3e"
              alt="Logout"
              class="logout-icon"
            />
          </button>
        </div>
      </div>
    </nav>
  </transition>
</template>

<script setup>
import { useAuthStore } from '../store'
const auth = useAuthStore()

function logout() {
  auth.logout()
  window.location.href = '/login'
}
</script>

<style scoped>
/* ====== Navbar Base (Light Theme) ====== */
.custom-navbar {
  background: linear-gradient(90deg, #232946 60%, #181f2a 100%);
  color: var(--text-main);
  box-shadow: 0 2px 8px rgba(35,41,70,0.18);
  height: 90px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  z-index: 1050;
  position: fixed;
  width: 100%;
}

/* Container spacing */
.topbar-container {
  padding: 1rem 2.25rem;
}

/* ====== Logo ====== */
.navbar-logo {
  height: 100px;
  width: auto;
  object-fit: contain;
  border-radius: 8px;
  transition: transform 0.3s ease, filter 0.3s ease;
  cursor: pointer;
}
.navbar-logo:hover {
  transform: scale(1.05);
  filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.5));
}

/* ====== Buttons (Notifications / Logout) ====== */
.topbar-btn {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.6);
  transition: all 0.3s ease;
  font-size: 1rem;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
}
.topbar-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: #ffffff;
  transform: translateY(-2px);
}

/* ====== Logout Icon ====== */
.logout-icon {
  height: 20px;
  width: 20px;
  vertical-align: middle;
  filter: invert(1);
  opacity: 0.9;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.logout-btn:hover .logout-icon {
  opacity: 1;
  transform: translateX(2px);
}

/* ====== Sidebar Toggle Button ====== */
.sidebar-toggle-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  margin-right: 1rem;
  cursor: pointer;
  transition: color 0.2s;
}
.sidebar-toggle-btn:hover {
  color: #ffd700;
}

/* Main nav links in header */
.main-nav {
  gap: 1rem;
  margin-right: 1rem;
}
.toplink {
  color: #f4f6fb;
  text-decoration: none;
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  transition: background 0.25s, color 0.25s, transform 0.2s;
}
.toplink.router-link-active,
.toplink:hover {
  background: rgba(255,255,255,0.12);
  color: #fff;
  transform: translateY(-1px);
}

/* ====== Responsive Behavior ====== */
@media (max-width: 992px) {
  .topbar-container {
    padding: 0.8rem 1rem;
  }
  .main-nav { display: none; }
}

/* ====== Transition Effects ====== */
.slide-fade-enter-active {
  transition: all 0.7s cubic-bezier(0.23, 1, 0.32, 1);
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(-40px);
}
.slide-fade-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>
