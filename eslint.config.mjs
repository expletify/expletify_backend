import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  { languageOptions: { globals: globals.node } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    ignores: [
      'node_modules/*', // ignore all contents in and under `node_modules/` directory
      'dist/*', // ignore all contents in and under `dist/` directory
    ],
    rules: {
      semi: 'error',
      'no-unused-vars': 'error',
      '@typescript-eslint/no-var-requires': 0,
    },
  },
];
