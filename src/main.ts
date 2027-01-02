import '@fontsource-variable/inter'
import '@fontsource-variable/inter/wght-italic.css'
import './assets/base.css'

import { createApp } from 'vue'
import router from './router.ts'
import App from './App.vue'

createApp(App).use(router).mount('#app')
