export interface MetricData {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  history: number[];
}

export interface ChartDataPoint {
  timestamp: number;
  value: number;
  category?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error' | 'success';
  source: string;
  message: string;
  metadata?: Record<string, any>;
}

export interface DashboardState {
  metrics: Record<string, MetricData>;
  logs: ActivityLog[];
  isStreaming: boolean;
  refreshRate: number;
  timeRange: string;
}

export type TimeRange = '1m' | '5m' | '1h' | 'live';
