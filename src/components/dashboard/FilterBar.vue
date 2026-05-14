<script setup lang="ts">
import { useDashboardStore } from '../../stores/useDashboardStore';
import { Clock } from 'lucide-vue-next';
import type { TimeRange } from '../../types';

const store = useDashboardStore();

const filters: { label: string; value: TimeRange }[] = [
  { label: 'Real-time', value: 'live' },
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '1h', value: '1h' },
];
</script>

<template>
  <div class="filter-bar glass-panel">
    <div class="filter-group">
      <div class="filter-label">
        <Clock :size="16" />
        <span>Time Range</span>
      </div>
      <div class="filter-options">
        <button 
          v-for="filter in filters" 
          :key="filter.value"
          class="filter-btn transition-all"
          :class="{ active: store.timeRange === filter.value }"
          @click="store.setTimeRange(filter.value)"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>
    
    <div class="v-divider"></div>
    
    <div class="filter-group">
      <span class="filter-label">Quick Actions</span>
      <div class="filter-options">
        <button class="action-btn">Export CSV</button>
        <button class="action-btn">Share View</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-md);
  margin-bottom: 1rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.filter-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.filter-options {
  display: flex;
  gap: 0.5rem;
}

.filter-btn {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  background: var(--bg-accent);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.filter-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.filter-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
  box-shadow: 0 0 12px var(--primary-glow);
}

.action-btn {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  background: transparent;
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: 0.8rem;
  cursor: pointer;
}

.action-btn:hover {
  border-color: var(--text-tertiary);
}

.v-divider {
  width: 1px;
  height: 20px;
  background: var(--border-subtle);
}

@media (max-width: 768px) {
  .filter-bar {
    flex-wrap: wrap;
    gap: 1rem;
  }
  .v-divider { display: none; }
}
</style>
