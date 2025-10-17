<template>
  <aside class="sidebar">
    <nav class="nav flex-column">
      <!-- Secondary pages in sidebar -->
      <router-link class="nav-link" to="/upload">Upload</router-link>
      <router-link class="nav-link" to="/annotations">Annotations</router-link>
      <router-link class="nav-link" to="/profile">Profile</router-link>
      <router-link class="nav-link" to="/admin">Admin</router-link>
      <router-link class="nav-link" to="/settings">Settings</router-link>
      <router-link class="nav-link" to="/notifications">Notifications</router-link>
      <router-link class="nav-link" to="/help">Help Center</router-link>
      <router-link class="nav-link" to="/about">About</router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 250px;
  height: 100%;
  padding: 1.5rem 1rem;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.08));
  border-right: 1px solid rgba(255,255,255,0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.nav-link {
  color: #cfd9e9;
  text-decoration: none;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  margin-bottom: 0.4rem;
  transition: all 0.25s ease;
}

.nav-link.router-link-active,
.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  transform: translateX(4px);
}

.sidebar-footer {
  text-align: center;
  font-size: 0.8rem;
  color: #888;
  margin-top: 1rem;
}
</style>
