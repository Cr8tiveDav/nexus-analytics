import type { MetricData, ActivityLog } from '../types';

type Subscriber = (data: any) => void;

class DataStreamService {
  private subscribers: Map<string, Subscriber[]> = new Map();
  private intervalId: any = null;
  private isRunning: boolean = false;
  private frequency: number = 1000;

  constructor() {}

  public subscribe(event: string, callback: Subscriber) {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, []);
    }
    this.subscribers.get(event)?.push(callback);
    return () => this.unsubscribe(event, callback);
  }

  private unsubscribe(event: string, callback: Subscriber) {
    const subs = this.subscribers.get(event);
    if (subs) {
      this.subscribers.set(event, subs.filter(s => s !== callback));
    }
  }

  private emit(event: string, data: any) {
    this.subscribers.get(event)?.forEach(callback => callback(data));
  }

  public start(frequency: number = 1000) {
    if (this.isRunning) return;
    this.frequency = frequency;
    this.isRunning = true;
    this.loop();
  }

  public stop() {
    this.isRunning = false;
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }
  }

  private loop() {
    if (!this.isRunning) return;

    // Generate metrics
    try {
      const metrics: Record<string, Partial<MetricData>> = {
        cpu: { value: 40 + Math.random() * 30, trend: Math.random() > 0.5 ? 'up' : 'down' },
        memory: { value: 60 + Math.random() * 20, trend: Math.random() > 0.5 ? 'up' : 'down' },
        network: { value: 100 + Math.random() * 900, trend: Math.random() > 0.5 ? 'up' : 'down' },
        security_events: { value: Math.floor(Math.random() * 5), trend: 'stable' }
      };

      this.emit('metrics', metrics);

      // Occasionally generate logs
      if (Math.random() > 0.8) {
        const log: ActivityLog = {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toLocaleTimeString(),
          type: this.getRandomType(),
          source: ['Firewall', 'Auth-Service', 'Kernel', 'LoadBalancer'][Math.floor(Math.random() * 4)],
          message: this.getRandomMessage(),
        };
        this.emit('log', log);
      }
    } catch (err) {
      console.error('Data stream generation error:', err);
      this.emit('log', {
        id: 'stream-error',
        timestamp: new Date().toLocaleTimeString(),
        type: 'error',
        source: 'DataStreamService',
        message: 'Internal data stream error occurred. Attempting recovery...',
      });
    }

    this.intervalId = setTimeout(() => this.loop(), this.frequency);
  }

  private getRandomType(): ActivityLog['type'] {
    const r = Math.random();
    if (r > 0.9) return 'error';
    if (r > 0.7) return 'warning';
    if (r > 0.4) return 'success';
    return 'info';
  }

  private getRandomMessage(): string {
    const messages = [
      'Connection established from 192.168.1.45',
      'Unauthorized access attempt blocked',
      'CPU threshold exceeded 80%',
      'Service "auth-api" restarted successfully',
      'New deployment detected: v2.4.1',
      'Database query latency increased',
      'Memory cleanup task completed',
      'DDoS protection triggered for zone-B'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }
}

export const dataStreamService = new DataStreamService();
