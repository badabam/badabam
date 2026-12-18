import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['docs/'] },
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.serviceworker },
    },
    rules: {
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: 'error',
      camelcase: 'error',
    },
  },
  {
    files: ['scripts/**', 'vite.config.js'],
    languageOptions: { globals: globals.node },
  },
]
