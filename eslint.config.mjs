import expo from 'eslint-config-expo/flat.js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['**/node_modules', '**/dist', '**/.expo']),
  expo,
  prettier,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'max-lines': ['error', 150],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
]);
