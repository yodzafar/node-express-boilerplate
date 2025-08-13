import safeql from '@ts-safeql/eslint-plugin/config';
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.{js,cjs,mjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  safeql.configs.connections({
    // The URL of the database:
    databaseUrl:
      'postgres://postgres:eswun3ua@localhost:5432/example_db?sslmode=disable',
    overrides: {
      types: {
        jsonb: 'JsonValue',
        uuid: 'string',
        text: 'string',
      },
    },
    targets: [{ wrapper: 'client.query' }],
  }),
  {
    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
    },
  },
);
