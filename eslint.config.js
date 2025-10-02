import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import boundaries from 'eslint-plugin-boundaries'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'app',      pattern: 'app/*' },
        { type: 'pages',    pattern: 'pages/*' },
        { type: 'widgets',  pattern: 'widgets/*' },
        { type: 'features', pattern: 'features/*' },
        { type: 'entities', pattern: 'entities/*' },
        { type: 'shared',   pattern: 'shared/*' },
      ],
    },
    rules: {
      'boundaries/no-unknown': 'error',
      'boundaries/element-types': ['error', {
        default: 'disallow',
        message: 'Forbidden import across FSD layers',
        rules: [
          { from: 'app',     allow: ['pages', 'widgets', 'features', 'entities', 'shared', 'app'] },
          { from: 'pages',   allow: ['widgets', 'features', 'entities', 'shared', 'pages'] },
          { from: 'widgets', allow: ['features', 'entities', 'shared', 'widgets'] },
          { from: 'features',allow: ['entities', 'shared', 'features'] },
          { from: 'entities',allow: ['shared', 'entities'] },
          { from: 'shared',  allow: ['shared'] },
        ],
      }],
    },
  },
])