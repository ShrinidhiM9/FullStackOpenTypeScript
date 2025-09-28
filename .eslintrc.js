module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier'
  ],
  rules: {
    // adjust rules to match course guidance
    '@typescript-eslint/no-explicit-any': 'warn',           // warn so you can disable per-line
    '@typescript-eslint/no-unsafe-member-access': 'off',    // allow some dynamic access for this exercise
    '@typescript-eslint/no-unsafe-assignment': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-module-boundary-types': 'off' // optional
  }
};
