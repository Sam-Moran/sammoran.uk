import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import functional from 'eslint-plugin-functional';
import preferArrow from 'eslint-plugin-prefer-arrow-functions';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist/', '.astro/']),
  js.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  astro.configs.recommended,
  {
    languageOptions: { globals: globals.node },
    plugins: { functional, 'prefer-arrow-functions': preferArrow },
    rules: {
      'functional/no-let': 'error',
      'functional/no-loop-statements': 'error',
      'prefer-arrow-functions/prefer-arrow-functions': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'no-param-reassign': ['error', { props: true }],
    },
  },
  {
    // Mutation checks need type information, so they apply to TypeScript only.
    files: ['**/*.ts'],
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      'functional/immutable-data': 'error',
    },
  },
);
