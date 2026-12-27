import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: true,
  vue: true,
  ignores: ['.nuxt/**', '.output/**', 'node_modules/**', 'coverage/**', 'playwright-report/**', 'test-results/**'],
  rules: {
    'style/comma-dangle': 'off',
    'style/brace-style': 'off',
    'style/no-trailing-spaces': 'off',
    'style/no-multiple-empty-lines': 'off',
    'style/padded-blocks': 'off',
    'antfu/if-newline': 'off',
    'antfu/curly': 'off',
    'sort-imports': 'off',
    'jsonc/sort-keys': 'off',
    'test/prefer-lowercase-title': 'off',
    'yaml/quotes': 'off',
    'yaml/plain-scalar': 'off'
  }
})
