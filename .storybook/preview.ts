import type { Preview } from '@storybook/vue3-vite'
import messages from '@intlify/unplugin-vue-i18n/messages'
import { setup } from '@storybook/vue3-vite'
import { initialize, mswLoader } from 'msw-storybook-addon'
import { createPinia, setActivePinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

import '../src/assets/main.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },

  loaders: [mswLoader],
}

initialize({ quiet: true, onUnhandledRequest: 'bypass' })

const pinia = createPinia()
setActivePinia(pinia)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // routes: [],
})

const i18n = createI18n({
  legacy: false,

  locale: navigator.language,
  fallbackLocale: 'fr-FR',

  messages,
})

setup((app) => {
  app.use(pinia)
  app.use(i18n)
  app.use(router)
})

export default preview
