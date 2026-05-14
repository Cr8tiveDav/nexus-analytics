<script setup lang="ts">
import { ref } from 'vue';
import { Search, Bell, Menu, Play, Pause, RefreshCcw } from 'lucide-vue-next';
import { useDashboardStore } from '../../stores/useDashboardStore';

const store = useDashboardStore();
const searchQuery = ref('');
</script>

<template>
  <header class="main-header glass-panel">
    <div class="header-left">
      <button class="mobile-menu-btn">
        <Menu :size="20" />
      </button>
      <div class="search-bar">
        <Search :size="18" class="search-icon" />
        <input type="text" v-model="searchQuery" placeholder="Search systems..." />
      </div>
    </div>
    
    <div class="header-right">
      <div class="streaming-controls">
        <div class="status-indicator" :class="{ 'is-active': store.isStreaming }">
          {{ store.isStreaming ? 'Streaming' : 'Paused' }}
        </div>
        <button @click="store.toggleStreaming" class="control-btn" :class="{ 'is-paused': !store.isStreaming }">
          <component :is="store.isStreaming ? Pause : Play" :size="16" />
        </button>
        <button class="control-btn">
          <RefreshCcw :size="16" />
        </button>
      </div>
      
      <div class="v-divider"></div>
      
      <button class="notification-btn">
        <Bell :size="20" />
        <span class="badge">3</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.main-header {
  height: 64px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  border-radius: var(--radius-md);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex: 1;
}

.mobile-menu-btn {
  display: none;
  background: transparent;
  border: none;
  color: var(--text-primary);
}

.search-bar {
  position: relative;
  max-width: 400px;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
}

.search-bar input {
  width: 100%;
  background: var(--bg-accent);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 0.6rem 1rem 0.6rem 2.5rem;
  color: var(--text-primary);
  font-size: 0.875rem;
  outline: none;
  transition: all 0.2s;
}

.search-bar input:focus {
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.streaming-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--bg-accent);
  padding: 4px;
  border-radius: 8px;
}

.status-indicator {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0 0.75rem;
  text-transform: uppercase;
  color: var(--text-tertiary);
}

.status-indicator.is-active {
  color: var(--success);
}

.control-btn {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: var(--primary);
  border-color: var(--primary);
}

.control-btn.is-paused {
  background: var(--warning);
  border-color: var(--warning);
}

.v-divider {
  width: 1px;
  height: 24px;
  background: var(--border-subtle);
}

.notification-btn {
  position: relative;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
}

.badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--error);
  color: white;
  font-size: 0.6rem;
  font-weight: 800;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .mobile-menu-btn {
    display: block;
  }
}

@media (max-width: 640px) {
  .search-bar {
    display: none;
  }
}
</style>
