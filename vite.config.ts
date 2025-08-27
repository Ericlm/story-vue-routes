/// <reference types="vitest/config" />
/// <reference types="vitest" />

import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import tailwindcss from '@tailwindcss/vite'
import Vue from '@vitejs/plugin-vue'
import VueRouter from 'unplugin-vue-router/vite'
import { defineConfig } from 'vite'
import { configDefaults, coverageConfigDefaults } from 'vitest/config'

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({

  plugins: [
    tailwindcss(),

    VueRouter({}),

    VueI18nPlugin({
      include: path.resolve(path.dirname(fileURLToPath(import.meta.url)), './src/locales/**'),
    }),

    Vue({
      template: {
        compilerOptions: {
          isCustomElement: tag => tag === 'emoji-picker',
        },
      },
    }),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src', import.meta.url)),
    },
  },

  optimizeDeps: {
    include: ['unplugin-vue-router/runtime'],
  },

  test: {
    coverage: {
      exclude: ['**/*.vue', ...coverageConfigDefaults.exclude],
      provider: 'v8',
    },

    exclude: [...configDefaults.exclude, 'e2e/**', 'public/**'],
    root: fileURLToPath(new URL('./', import.meta.url)),

    projects: [
      {
        extends: true,
        test: {
          setupFiles: ['src/tests/unit.setup.ts'],
          name: 'unit',
          include: ['**/*.spec.ts'],
        },
      },

      {
        extends: true,
        plugins: [
        // The plugin will run tests for the stories defined in your Storybook config
        // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],

        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            provider: 'playwright',
            // https://vitest.dev/guide/browser/playwright
            instances: [
              { browser: 'chromium' },
            ],
          },
          setupFiles: ['.storybook/vitest.setup.ts'],
        },
      },
    ],
  },

  server: {
    host: true,
  },
})
