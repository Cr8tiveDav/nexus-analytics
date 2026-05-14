<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { Cpu, Zap, Activity, Shield } from 'lucide-vue-next';
import { useDashboardStore } from './stores/useDashboardStore';

// Components
import Sidebar from './components/layout/Sidebar.vue';
import Header from './components/layout/Header.vue';
import MetricCard from './components/dashboard/MetricCard.vue';
import RealTimeChart from './components/dashboard/RealTimeChart.vue';
import ActivityFeed from './components/dashboard/ActivityFeed.vue';
import FilterBar from './components/dashboard/FilterBar.vue';

const store = useDashboardStore();

onMounted(() => {
  store.startStreaming();
});

onUnmounted(() => {
  store.stopStreaming();
});

const getMetricIcon = (id: string) => {
  switch (id) {
    case 'cpu': return Cpu;
    case 'memory': return Activity;
    case 'network': return Zap;
    case 'security': return Shield;
    default: return Activity;
  }
};
</script>

<template>
  <div class="app-layout">
    <Sidebar />
    
    <main class="main-content">
      <Header />
      
      <div class="dashboard-body">
        <FilterBar />
        
        <!-- Top Row: Metrics -->
        <div class="grid-dashboard metrics-row">
          <MetricCard 
            v-for="metric in store.metrics" 
            :key="metric.id"
            v-bind="metric"
            :icon="getMetricIcon(metric.id)"
            class="span-3"
          />
        </div>
        
        <!-- Middle Row: Charts & Feed -->
        <div class="grid-dashboard content-row">
          <div class="span-8">
            <RealTimeChart 
              title="System Load Analysis" 
              :data="store.metrics.cpu.history"
              type="area"
              color="#0ea5e9"
              height="350px"
            />
            
            <div class="sub-grid">
              <RealTimeChart 
                title="Network Throughput" 
                :data="store.metrics.network.history"
                type="line"
                color="#2dd4bf"
                height="240px"
              />
              <RealTimeChart 
                title="Memory Allocation" 
                :data="store.metrics.memory.history"
                type="bar"
                color="#8b5cf6"
                height="240px"
              />
            </div>
          </div>
          
          <div class="span-4">
            <ActivityFeed :logs="store.logs" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style>
/* Reset and global layout styles moved to main.css, but local layout here */
.app-layout {
  display: flex;
  min-height: 100vh;
  background-color: var(--bg-primary);
}

.main-content {
  flex: 1;
  padding: 1rem 2rem 2rem 1rem;
  overflow-y: auto;
  max-height: 100vh;
}

.dashboard-body {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Grid Helper Classes */
.span-3 { grid-column: span 3; }
.span-4 { grid-column: span 4; }
.span-8 { grid-column: span 8; }
.span-12 { grid-column: span 12; }

.sub-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

@media (max-width: 1200px) {
  .span-3 { grid-column: span 6; }
  .span-8, .span-4 { grid-column: span 12; }
}

@media (max-width: 768px) {
  .span-3, .span-6 { grid-column: span 12; }
  .sub-grid { grid-template-columns: 1fr; }
  .main-content { padding: 1rem; }
}
</style>
