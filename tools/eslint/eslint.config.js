// ESLint-config voor Tuinwijzer. Wordt vanuit de repo-root gedraaid met `npm run lint:eslint`
// (eslint -c tools/eslint/eslint.config.js), dus paden hieronder zijn relatief aan de root.
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'node_modules', 'tools/eslint/node_modules', '.netlify']),
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    rules: {
      // Advies van de React Compiler; de bestaande effects (reset bij nieuwe zoekvraag/plaats) zijn bewust zo.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
  {
    files: ['vite.config.ts', 'netlify/**/*.{ts,mts}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['tools/eslint/**/*.js'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
]);
