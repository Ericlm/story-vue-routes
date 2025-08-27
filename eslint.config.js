import antfu from '@antfu/eslint-config'

import vueI18n from '@intlify/eslint-plugin-vue-i18n'
import tailwindcss from 'eslint-plugin-better-tailwindcss'
import jsdoc from 'eslint-plugin-jsdoc'
// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook'

export default antfu(
  {
    formatters: true,
    vue: true,
  },

  vueI18n.configs['flat/recommended'],

  jsdoc.configs['flat/stylistic-typescript'],

  {
    plugins: {
      'better-tailwindcss': tailwindcss,
    },

    rules: {
      ...tailwindcss.configs['recommended-error'].rules,
    },

    settings: {
      'better-tailwindcss': {
        entryPoint: 'src/assets/main.css',
      },
    },
  },

  storybook.configs['flat/recommended'],
)
