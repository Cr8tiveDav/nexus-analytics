import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('echarts') || id.includes('zrender')) {
              return 'echarts-vendor';
            }
            if (id.includes('vue') || id.includes('pinia')) {
              return 'vue-vendor';
            }
            return 'vendor';
          }
        }
      }
    }
  }
})
