import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@fontsource/work-sans/400.css'
import '@fontsource/work-sans/500.css'
import '@fontsource/work-sans/600.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
