<script setup lang="ts">
import type { ActivityLog } from '../../types';
import { Info, AlertTriangle, XCircle, CheckCircle } from 'lucide-vue-next';

interface Props {
  logs: ActivityLog[];
}

defineProps<Props>();

const getIcon = (type: ActivityLog['type']) => {
  switch (type) {
    case 'error': return XCircle;
    case 'warning': return AlertTriangle;
    case 'success': return CheckCircle;
    default: return Info;
  }
};

const getStatusColor = (type: ActivityLog['type']) => {
  switch (type) {
    case 'error': return 'var(--error)';
    case 'warning': return 'var(--warning)';
    case 'success': return 'var(--success)';
    default: return 'var(--info)';
  }
};
</script>

<template>
  <div class="activity-feed glass-panel">
    <div class="feed-header">
      <h3 class="feed-title">System Activity</h3>
      <span class="live-indicator">
        <span class="dot"></span>
        LIVE
      </span>
    </div>
    
    <div class="feed-content">
      <div v-if="logs.length === 0" class="empty-state">
        Waiting for incoming data...
      </div>
      
      <TransitionGroup name="list" tag="div" class="log-list">
        <div v-for="log in logs" :key="log.id" class="log-item">
          <div class="log-icon" :style="{ color: getStatusColor(log.type) }">
            <component :is="getIcon(log.type)" :size="16" />
          </div>
          <div class="log-info">
            <div class="log-meta">
              <span class="log-source">{{ log.source }}</span>
              <span class="log-time">{{ log.timestamp }}</span>
            </div>
            <p class="log-message">{{ log.message }}</p>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.activity-feed {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 500px;
}

.feed-header {
  padding: 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.feed-title {
  font-size: 1rem;
  font-weight: 600;
}

.live-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--success);
  letter-spacing: 0.05em;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--success);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--success);
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.5); opacity: 0.5; }
  100% { transform: scale(1); opacity: 1; }
}

.feed-content {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
}

.log-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.log-item {
  display: flex;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid transparent;
  transition: all 0.2s;
}

.log-item:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: var(--border-subtle);
}

.log-icon {
  flex-shrink: 0;
  padding-top: 2px;
}

.log-info {
  flex: 1;
  min-width: 0;
}

.log-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.25rem;
}

.log-source {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
}

.log-time {
  font-size: 0.7rem;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
}

.log-message {
  font-size: 0.875rem;
  color: var(--text-primary);
  word-break: break-word;
}

.empty-state {
  padding: 2rem;
  text-align: center;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

/* List Transitions */
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}
.list-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
