import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/styles/main.css'
import App from './App.vue'

// ECharts is imported and used inside components via vue-echarts
// and registered locally in the components to minimize bundle size

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
