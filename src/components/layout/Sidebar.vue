<script setup lang="ts">
import { LayoutDashboard, Shield, Activity, Settings, LogOut, Zap, Database } from 'lucide-vue-next';

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: Activity, label: 'Network', active: false },
  { icon: Shield, label: 'Security', active: false },
  { icon: Database, label: 'Infrastructure', active: false },
  { icon: Settings, label: 'Settings', active: false },
];
</script>

<template>
  <aside class="sidebar glass-panel">
    <div class="logo-area">
      <div class="logo-icon">
        <Zap :size="20" fill="var(--primary)" color="var(--primary)" />
      </div>
      <span class="logo-text">NEXUS</span>
    </div>
    
    <nav class="sidebar-nav">
      <div v-for="item in menuItems" :key="item.label" 
           class="nav-item transition-all" :class="{ active: item.active }">
        <component :is="item.icon" :size="20" />
        <span>{{ item.label }}</span>
      </div>
    </nav>
    
    <div class="sidebar-footer">
      <div class="user-profile">
        <div class="avatar">JD</div>
        <div class="user-info">
          <span class="name">John Doe</span>
          <span class="role">Admin</span>
        </div>
      </div>
      <button class="logout-btn flex-center">
        <LogOut :size="18" />
      </button>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 240px;
  height: calc(100vh - 2rem);
  margin: 1rem;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  position: sticky;
  top: 1rem;
}

.logo-area {
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: var(--primary-glow);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--text-primary);
}

.sidebar-nav {
  flex: 1;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  font-weight: 500;
}

.nav-item:hover {
  background: var(--bg-accent);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--primary-glow);
  color: var(--primary);
  border-left: 3px solid var(--primary);
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 32px;
  height: 32px;
  background: var(--secondary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.name {
  font-size: 0.875rem;
  font-weight: 600;
}

.role {
  font-size: 0.7rem;
  color: var(--text-tertiary);
}

.logout-btn {
  color: var(--text-tertiary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.logout-btn:hover {
  color: var(--error);
}

@media (max-width: 1024px) {
  .sidebar {
    display: none;
  }
}
</style>
