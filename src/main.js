import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import './assets/_todo.scss'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

app.mount('#app')
