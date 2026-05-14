<script setup lang="ts">
import { computed } from 'vue';
import { TrendingUp, TrendingDown, Minus } from 'lucide-vue-next';

interface Props {
  name: string;
  value: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon?: any;
}

const props = defineProps<Props>();

const formattedValue = computed(() => {
  if (props.unit === '%') return props.value.toFixed(1);
  if (props.value > 1000) return (props.value / 1000).toFixed(1) + 'k';
  return Math.floor(props.value).toString();
});

const statusColor = computed(() => {
  if (props.trend === 'up') return 'var(--success)';
  if (props.trend === 'down') return 'var(--error)';
  return 'var(--text-tertiary)';
});
</script>

<template>
  <div class="metric-card glass-panel transition-all">
    <div class="card-header">
      <div class="icon-wrapper" :style="{ backgroundColor: 'var(--bg-accent)' }">
        <component :is="icon" :size="18" :color="'var(--primary)'" />
      </div>
      <span class="trend-badge" :style="{ color: statusColor, backgroundColor: statusColor + '15' }">
        <TrendingUp v-if="trend === 'up'" :size="14" />
        <TrendingDown v-else-if="trend === 'down'" :size="14" />
        <Minus v-else :size="14" />
        {{ Math.abs(change).toFixed(1) }}{{ unit }}
      </span>
    </div>
    
    <div class="card-body">
      <h3 class="label">{{ name }}</h3>
      <div class="value-row">
        <span class="value">{{ formattedValue }}</span>
        <span class="unit">{{ unit }}</span>
      </div>
    </div>
    
    <div class="card-footer">
      <div class="mini-sparkline">
        <!-- Optional: Add a real mini sparkline here -->
        <div class="sparkline-bar" v-for="i in 12" :key="i" 
             :style="{ height: (20 + Math.random() * 80) + '%', opacity: i / 12 }"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.metric-card {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  position: relative;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.icon-wrapper {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.trend-badge {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 0.25rem;
}

.value-row {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.value {
  font-size: 1.75rem;
  font-weight: 700;
  font-family: var(--font-mono);
  color: var(--text-primary);
}

.unit {
  font-size: 0.875rem;
  color: var(--text-tertiary);
  font-weight: 500;
}

.mini-sparkline {
  height: 30px;
  display: flex;
  align-items: flex-end;
  gap: 2px;
  padding-top: 0.5rem;
}

.sparkline-bar {
  flex: 1;
  background: var(--primary);
  border-radius: 1px 1px 0 0;
  min-height: 2px;
}
</style>
