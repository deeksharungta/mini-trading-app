import expo from 'eslint-config-expo/flat.js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

const WEB_FILES = ['apps/web/**/*.{ts,tsx,mjs}'];

export default defineConfig([
  globalIgnores(['**/node_modules', '**/dist', '**/.expo', '**/.next', '**/next-env.d.ts']),
  { ignores: WEB_FILES, extends: [expo] },
  {
    files: ['apps/mobile/**/*.{ts,tsx}'],
    settings: { 'import/resolver': { typescript: { project: 'apps/mobile/tsconfig.json' } } },
  },
  {
    files: WEB_FILES,
    extends: [nextVitals, nextTypescript],
    settings: { next: { rootDir: 'apps/web' } },
  },
  prettier,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'max-lines': ['error', 150],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
]);
