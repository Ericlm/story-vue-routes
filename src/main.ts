import messages from '@intlify/unplugin-vue-i18n/messages'

import axios from 'axios'

import { createPinia } from 'pinia'
import { createApp } from 'vue'

import { createI18n } from 'vue-i18n'
import index from './pages/index.vue'

import router from './router'
import './assets/main.css'

axios.defaults.paramsSerializer = { indexes: null }

axios.defaults.baseURL = import.meta.env.VITE_API_ROOT

axios.interceptors.request.use((config) => {
  config.url += '/'
  return config
})

const i18n = createI18n({
  legacy: false,

  locale: 'fr-FR',
  fallbackLocale: 'fr-FR',

  messages,
})

const app = createApp(index)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
