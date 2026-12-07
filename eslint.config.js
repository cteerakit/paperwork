import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'dist-native', 'dist-desktop', 'dist-extension', 'android', 'ios', 'src-tauri', '.cloudflare']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'react-refresh/only-export-components': 'off',
      // Links must keep the visitor's language prefix (/th/merge); see src/lib/routing.tsx.
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-router',
              importNames: ['Link', 'NavLink', 'useNavigate', 'Navigate'],
              message: 'Use Link and useNavigate from @/lib/routing, which keep the language prefix.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/lib/routing.tsx'],
    rules: { 'no-restricted-imports': 'off' },
  },
])
