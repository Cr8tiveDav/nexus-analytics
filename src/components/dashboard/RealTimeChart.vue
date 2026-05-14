<script setup lang="ts">
import { computed } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart, BarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LegendComponent
} from 'echarts/components';
import VChart from 'vue-echarts';

// Register ECharts modules
use([
  CanvasRenderer,
  LineChart,
  BarChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LegendComponent
]);

interface Props {
  title: string;
  data: number[];
  labels?: string[];
  type?: 'line' | 'bar' | 'area';
  color?: string;
  height?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'line',
  color: '#0ea5e9',
  height: '300px'
});

const option = computed(() => ({
  backgroundColor: 'transparent',
  grid: {
    top: 40,
    right: 20,
    bottom: 40,
    left: 40,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#1a1d29',
    borderColor: 'rgba(255,255,255,0.1)',
    textStyle: { color: '#f8fafc' },
    axisPointer: {
      type: 'cross',
      label: { backgroundColor: '#12141c' }
    }
  },
  xAxis: {
    type: 'category',
    data: props.labels || props.data.map((_, i) => i),
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
    axisLabel: { color: '#64748b', fontSize: 10 }
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    axisLine: { show: false },
    axisLabel: { color: '#64748b' }
  },
  series: [
    {
      data: props.data,
      type: props.type === 'area' ? 'line' : props.type,
      smooth: true,
      symbol: 'none',
      itemStyle: { color: props.color },
      lineStyle: { width: 3, color: props.color },
      areaStyle: props.type === 'area' ? {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: props.color + '66' },
            { offset: 1, color: props.color + '00' }
          ]
        }
      } : undefined,
      animation: false // Disable animation for live data for better performance
    }
  ]
}));
</script>

<template>
  <div class="chart-container glass-panel">
    <div class="chart-header">
      <h3 class="chart-title">{{ title }}</h3>
      <div class="chart-actions">
        <slot name="actions"></slot>
      </div>
    </div>
    <div class="chart-body" :style="{ height: height }">
      <v-chart class="chart" :option="option" autoresize />
    </div>
  </div>
</template>

<style scoped>
.chart-container {
  padding: 1.5rem;
  width: 100%;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.chart-title {
  font-size: 1rem;
  color: var(--text-primary);
  font-weight: 600;
}

.chart-body {
  width: 100%;
}

.chart {
  width: 100%;
  height: 100%;
}
</style>
