# Nexus Real-Time Analytics Dashboard

Nexus is a high-performance, production-grade real-time data visualization platform built with **Vue 3** and **TypeScript**. It simulates a modern monitoring system for infrastructure metrics and cybersecurity events.

## 🚀 Key Features

- **Real-Time Data Streaming**: Mock streaming service simulating live telemetry (CPU, Memory, Network, Security).
- **Advanced Visualizations**: Interactive line, bar, and area charts powered by **Apache ECharts**.
- **Dynamic Metric Cards**: Real-time KPI tracking with trend indicators and sparklines.
- **Live Activity Feed**: Animated system log feed for tracking events and alerts.
- **Glassmorphic UI**: Premium dark-mode design with smooth transitions and responsive layout.
- **Performance Optimized**: Efficient state updates and sliding window data management.

## 🛠️ Architecture & Tech Stack

- **Framework**: Vue 3 (Composition API)
- **State Management**: Pinia (Centralized dashboard state)
- **Visualizations**: Apache ECharts via `vue-echarts`
- **Icons**: Lucide Vue Next
- **Styling**: Vanilla CSS (Modern Design System)
- **Language**: TypeScript (Strict typing for data models)

## ⚡ Performance Optimization Decisions

1. **Sliding Windows**: To prevent memory leaks and browser lag during continuous streaming, chart datasets are limited to a "sliding window" of the most recent 100 data points.
2. **Shallow Reactivity**: Heavy data objects (like chart options) are handled with minimal reactivity overhead where possible to ensure 60fps UI performance.
3. **Throttled Rendering**: Chart updates are managed by ECharts' internal optimization, and CSS transitions are used instead of heavy JS animations for UI elements.
4. **Cleanup Management**: All streaming subscriptions and intervals are strictly cleaned up in the `onUnmounted` hook to prevent memory leaks.

## 🛰️ Data Streaming Approach

The application uses a `DataStreamService` that implements an EventBus pattern. This simulates a WebSocket/SSE connection by emitting structured payloads at configurable frequencies. This decoupling allows the UI to remain agnostic of the data source.

## 🎨 Design Philosophy

Nexus uses a custom design system focused on:
- **Visual Hierarchy**: Clear distinction between primary metrics and secondary logs.
- **Status Communication**: Color-coded indicators for system health (Success/Warning/Error).
- **Interactive Polish**: Hover effects, pulse animations for live status, and smooth list transitions.

## 🏁 Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## ⚖️ Trade-offs Made

- **Mock Service vs Real Backend**: A mock service was chosen to ensure the demo is fully functional out-of-the-box without requiring a live WebSocket server, while still demonstrating real-time systems thinking.
- **CSS vs Tailwind**: Vanilla CSS was used to provide maximum flexibility and adhere to the "premium aesthetics" requirement without being constrained by utility-first defaults.
- **ECharts vs D3**: ECharts was selected for its superior out-of-the-box performance with large real-time datasets compared to lower-level libraries.
