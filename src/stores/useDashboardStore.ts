import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';
import type { MetricData, ActivityLog, TimeRange } from '../types';
import { dataStreamService } from '../services/DataStreamService';

export const useDashboardStore = defineStore('dashboard', () => {
  const isStreaming = ref(false);
  const timeRange = ref<TimeRange>('live');
  const metrics = reactive<Record<string, MetricData>>({
    cpu: { id: 'cpu', name: 'CPU Usage', value: 0, unit: '%', change: 0, trend: 'stable', history: [] },
    memory: { id: 'memory', name: 'Memory Load', value: 0, unit: '%', change: 0, trend: 'stable', history: [] },
    network: { id: 'network', name: 'Network Traffic', value: 0, unit: 'Mbps', change: 0, trend: 'stable', history: [] },
    security_events: { id: 'security', name: 'Security Threats', value: 0, unit: '', change: 0, trend: 'stable', history: [] },
  });

  const logs = ref<ActivityLog[]>([]);
  const MAX_HISTORY = 100;
  const MAX_LOGS = 50;

  // Initialize with some dummy history
  Object.keys(metrics).forEach(key => {
    metrics[key].history = Array.from({ length: 40 }, () => 40 + Math.random() * 20);
  });

  function startStreaming() {
    if (isStreaming.value) return;
    isStreaming.value = true;
    
    dataStreamService.subscribe('metrics', (newMetrics) => {
      Object.keys(newMetrics).forEach(key => {
        if (metrics[key]) {
          const newValue = newMetrics[key].value;
          metrics[key].change = newValue - metrics[key].value;
          metrics[key].value = newValue;
          metrics[key].trend = newMetrics[key].trend;
          
          // Sliding window for history
          metrics[key].history.push(newValue);
          if (metrics[key].history.length > MAX_HISTORY) {
            metrics[key].history.shift();
          }
        }
      });
    });

    dataStreamService.subscribe('log', (log) => {
      logs.value.unshift(log);
      if (logs.value.length > MAX_LOGS) {
        logs.value.pop();
      }
    });

    dataStreamService.start(1000);
  }

  function stopStreaming() {
    isStreaming.value = false;
    dataStreamService.stop();
  }

  function toggleStreaming() {
    if (isStreaming.value) stopStreaming();
    else startStreaming();
  }

  function setTimeRange(range: TimeRange) {
    timeRange.value = range;
  }

  return {
    metrics,
    logs,
    isStreaming,
    timeRange,
    startStreaming,
    stopStreaming,
    toggleStreaming,
    setTimeRange,
  };
});
